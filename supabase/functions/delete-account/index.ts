import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://athpolworld.github.io",
  "https://athpol-qr-vault.vercel.app",
  "https://athpol-chat.vercel.app",
  "https://athpol-qr-vault-athpols-projects.vercel.app",
  "https://athpol-qr-vault-git-main-athpols-projects.vercel.app",
]);
const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://athpol-qr-vault.vercel.app",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});
const reply = (data: Record<string, unknown>, status: number, origin: string | null) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8" } });
function authTime(token: string): number | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
    const claims = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")));
    // Supabase JWTs may omit auth_time on some signing-key configurations.\n    // The client has just reauthenticated with signInWithPassword, so use iat as a bounded fallback.\n    if (typeof claims.auth_time === "number") return claims.auth_time;\n    return typeof claims.iat === "number" ? claims.iat : null;
  } catch { return null; }
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return origin && !allowedOrigins.has(origin) ? new Response("Origin not allowed", { status: 403 }) : new Response("ok", { headers: cors(origin) });
  if (origin && !allowedOrigins.has(origin)) return reply({ error: "Origin not allowed" }, 403, origin);
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405, origin);
  try {
    const match = (req.headers.get("authorization") || "").match(/^Bearer\s+(.+)$/i);
    if (!match) return reply({ error: "ต้องเข้าสู่ระบบก่อนดำเนินการ" }, 401, origin);
    const token = match[1];
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !anon || !serviceRole) return reply({ error: "ระบบลบบัญชียังตั้งค่าไม่ครบ" }, 500, origin);

    const userClient = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await userClient.auth.getUser(token);
    if (error || !data.user) return reply({ error: "Session ไม่ถูกต้อง กรุณาเข้าสู่ระบบใหม่" }, 401, origin);
    const account = data.user;
    if (account.is_anonymous || !account.email || !account.email_confirmed_at) return reply({ error: "ต้องใช้ ATHPOL Account ที่ยืนยันอีเมลแล้วจึงจะลบบัญชีได้" }, 403, origin);

    const issued = authTime(token);
    const now = Math.floor(Date.now() / 1000);
    if (!issued || issued > now + 30 || now - issued > 600) return reply({ error: "การยืนยันตัวตนหมดเวลา กรุณายืนยันรหัสผ่านอีกครั้ง" }, 401, origin);

    const body = await req.json().catch(() => null);
    if (!body || body.confirmation !== "DELETE" || typeof body.email !== "string" || body.email.trim().toLowerCase() !== account.email.toLowerCase()) {
      return reply({ error: "ข้อมูลยืนยันการลบบัญชีไม่ถูกต้อง" }, 400, origin);
    }

    const admin = createClient(url, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error: revokeError } = await admin.auth.admin.signOut(token);
    if (revokeError) {
      console.error("Session revocation failed:", revokeError.message);
      return reply({ error: "ไม่สามารถออกจากระบบทุกอุปกรณ์ได้ จึงยกเลิกการลบเพื่อความปลอดภัย" }, 500, origin);
    }
    const { error: deleteError } = await admin.auth.admin.deleteUser(account.id, false);
    if (deleteError) {
      console.error("Account deletion failed:", deleteError.message);
      return reply({ error: "ลบบัญชีไม่สำเร็จ: " + deleteError.message }, 500, origin);
    }
    return reply({ success: true, deleted: true }, 200, origin);
  } catch (error) {
    console.error("Unexpected deletion error:", error);
    return reply({ error: "เกิดข้อผิดพลาดระหว่างลบบัญชี กรุณาลองใหม่" }, 500, origin);
  }
});
