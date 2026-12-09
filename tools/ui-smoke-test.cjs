const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

function trackCount(value) {
  let depth = 0, count = 0, token = false;
  for (const ch of value.trim()) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (/\s/.test(ch) && depth === 0) token = false;
    else if (!token) { count++; token = true; }
  }
  return count;
}

(async () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const styles = source.split("<style>").slice(1).map(block => block.split("</style>")[0]).join("\n");
  assert.ok(source.includes("function closeAppModal()"), "shared modal cleanup must exist");
  assert.ok(source.includes("function openRecordModal()"), "record modal lifecycle must exist");
  assert.ok(source.includes("modalToken!==window.__athpolModalToken"), "async record rendering must be cancellation-safe");
  assert.ok(source.includes('if(e.key==="Escape")closeAppModal()'), "Escape must dismiss the record dialog");
  assert.ok(source.includes("e.target===backdrop)closeAppModal()"), "backdrop click must dismiss the record dialog");

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const recordFixture = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + styles + '</style></head><body>' +
      '<div id="modalRoot" class="record-modal-root"><div class="modalback"><section class="modal" role="dialog">' +
      '<div class="modal-head"><h3>QR VAULT / RECORD</h3><button>ปิด</button></div>' +
      '<div class="detail-grid"><div class="qr-preview-wrap"><canvas class="qr-preview-large"></canvas></div><div class="qr-meta"><div class="result">https://example.com/a/very/long/path/that/should/wrap</div><div class="qr-actions"><button>ดาวน์โหลด</button><button>คัดลอก</button><button>ลบ</button></div></div></div>' +
      '</section></div></div>';
    await page.setContent(recordFixture);
    const record = await page.locator("#modalRoot .modal").evaluate(el => {
      const r = el.getBoundingClientRect(), g = getComputedStyle(el.querySelector(".detail-grid"));
      return { width:r.width, top:r.top, bottom:r.bottom, grid:g.gridTemplateColumns, overflow:el.scrollWidth>el.clientWidth };
    });
    assert.ok(record.width <= 760 && record.width > 500, "desktop record dialog width should be bounded");
    assert.ok(record.top > 0 && record.bottom < 900, "desktop record dialog should be centered and inside viewport");
    assert.equal(trackCount(record.grid), 2, "desktop record details should use two columns");
    assert.equal(record.overflow, false, "desktop record dialog must not overflow horizontally");

    await page.setViewportSize({ width: 390, height: 844 });
    const mobile = await page.locator("#modalRoot .modal").evaluate(el => {
      const r=el.getBoundingClientRect(), g=getComputedStyle(el.querySelector(".detail-grid"));
      return {width:r.width,left:r.left,right:r.right,grid:g.gridTemplateColumns,overflow:el.scrollWidth>el.clientWidth};
    });
    assert.ok(mobile.left >= 0 && mobile.right <= 390, "mobile record dialog must fit the viewport");
    assert.equal(trackCount(mobile.grid), 1, "mobile record details should stack in one column");
    assert.equal(mobile.overflow, false, "mobile record dialog must not overflow horizontally");

    const profileFixture = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + styles + '</style></head><body>' +
      '<div id="modalRoot" class="account-modal-root"><div class="modalback account-backdrop"><section class="modal account-modal-v2">' +
      '<div class="account-layout"><section class="account-section">Profile</section><aside class="account-danger">Danger</aside></div>' +
      '</section></div></div>';
    await page.setContent(profileFixture);
    await page.setViewportSize({width:1440,height:900});
    const profileDesktop=await page.locator(".account-layout").evaluate(el=>getComputedStyle(el).gridTemplateColumns);
    assert.equal(trackCount(profileDesktop),2,"desktop Profile Center must have two columns");
    await page.setViewportSize({width:390,height:844});
    const profileMobile=await page.locator(".account-layout").evaluate(el=>getComputedStyle(el).gridTemplateColumns);
    assert.equal(trackCount(profileMobile),1,"mobile Profile Center must use one column");
    console.log(JSON.stringify({ok:true,recordDesktop:record,recordMobile:mobile,profileDesktop,profileMobile}));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
