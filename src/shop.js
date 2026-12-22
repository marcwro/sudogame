// Premium: one non-consumable purchase, handled by Google Play or the App Store.
// The game has no server. The store on the device is the only source of truth,
// and S.premium is a local copy so that Premium also works offline.
// The product with this id must exist in Play Console and App Store Connect.
const PREMIUM_ID = 'premium';
const SHOP = { product: null, buying: false, run: 0 };
// Set by the @capgo/native-purchases plugin. In a web browser there is no plugin.
function store() { const c = window.Capacitor; return c && c.isNativePlatform && c.isNativePlatform() && c.Plugins ? c.Plugins.NativePurchases || null : null; }
// The test build simulates the purchase when the store has no product to sell.
function simulated() { return DEV && !SHOP.product; }
function setPremium(on) { if (S.premium === on) return; S.premium = on; save(); if (S.game) render(); drawShop(); }

function previewPrice() {
  const p = PRICES[LANG] || PRICES.def;
  return new Intl.NumberFormat(LANG, { style: 'currency', currency: p[0] }).format(p[1]);
}
function drawShop() {
  $('#premPrice').textContent = S.premium ? '✓' : SHOP.product ? SHOP.product.priceString : simulated() ? previewPrice() : '';
  $('#buyPremium').hidden = S.premium;
  $('#buyPremium').disabled = SHOP.buying || !(SHOP.product || simulated());
  $('#restoreBtn').hidden = S.premium || !store();
  $('#demoNote').hidden = !simulated();
}
function shopMsg(k) { $('#shopMsg').textContent = t(k); }

async function loadProduct() {
  const st = store();
  // Added after the current text, which can explain why the shop opened (for example, no coins).
  const off = () => { if (!DEV) $('#shopMsg').textContent += ' ' + t('storeOff'); };
  if (!st) { off(); return; }
  try {
    const r = await st.getProducts({ productIdentifiers: [PREMIUM_ID], productType: 'inapp' });
    SHOP.product = (r.products || []).find(p => p.identifier === PREMIUM_ID) || null;
  } catch (e) { SHOP.product = null; }
  if (!SHOP.product) off();
  drawShop();
}

// Android: purchaseState "1" = paid, anything else = pending. iOS lists only active purchases.
function isPaid(p) { return p.productIdentifier === PREMIUM_ID && !p.revocationDate && (p.purchaseState === undefined || String(p.purchaseState) === '1'); }

// Asks the store what this account owns. Turns Premium on after a purchase on another phone or a
// delayed payment, and off after a refund. When the store does not answer, nothing changes.
async function syncPremium() {
  const st = store(); if (!st || SHOP.buying) return S.premium;
  const run = ++SHOP.run;
  const r = await st.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
  if (run !== SHOP.run) return S.premium; // a purchase started in the meantime: this answer is old
  const own = (r.purchases || []).find(isPaid);
  // Google Play refunds a purchase that is not acknowledged within 3 days.
  if (own && own.isAcknowledged === false && own.purchaseToken) st.acknowledgePurchase({ purchaseToken: own.purchaseToken }).catch(() => {});
  if (own || !DEV) setPremium(!!own);
  return !!own;
}

async function buyPremium() {
  if (SHOP.buying || S.premium) return;
  if (simulated()) { setPremium(true); closeModals(); toast(t('premiumOn')); return; }
  const st = store(); if (!st || !SHOP.product) return;
  SHOP.buying = true; SHOP.run++; drawShop();
  let paid = false, asked = false;
  try {
    const p = await st.purchaseProduct({ productIdentifier: PREMIUM_ID, productType: 'inapp', quantity: 1 });
    paid = isPaid(p); asked = !paid;
  } catch (e) {
    // The plugin reports a pending payment and an already owned product as errors, too.
    try {
      const r = await st.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
      const mine = (r.purchases || []).filter(p => p.productIdentifier === PREMIUM_ID);
      paid = mine.some(isPaid); asked = !paid && mine.some(p => !p.revocationDate);
    } catch (e2) {}
    if (!paid && /pending/i.test(String(e && e.message))) asked = true;
  }
  SHOP.buying = false;
  if (paid) { setPremium(true); closeModals(); toast(t('premiumOn')); } else shopMsg(asked ? 'buyPending' : 'buyFail');
  drawShop();
}

async function restorePremium() {
  const st = store(); if (!st || SHOP.buying) return;
  try {
    await st.restorePurchases();
    if (await syncPremium()) { closeModals(); toast(t('premiumOn')); } else shopMsg('restoreNone');
  } catch (e) { shopMsg('storeOff'); }
}

function startShop() {
  drawShop();
  if (!store()) return;
  const check = () => syncPremium().catch(() => {});
  loadProduct(); check();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
}
