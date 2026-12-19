(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'shanlinxi',
      name: '杉林溪龍鳳峽高冷烏龍',
      spec: '150 g，春摘拾貳號',
      price: 1280
    },
    {
      id: 'dongding',
      name: '鹿谷凍頂老灶炭焙烏龍',
      spec: '150 g，冬焙肆拾捌',
      price: 1420
    },
    {
      id: 'oriental-beauty',
      name: '北埔峨眉東方美人',
      spec: '75 g，芒種零玖號',
      price: 1680
    },
    {
      id: 'sampler',
      name: '三山品茗組',
      spec: '30 g × 3 罐，含木盒與茶帖',
      price: 1350
    }
  ];

  const REGIONS = {
    shanlinxi: {
      county: '南投縣竹山鎮',
      title: '杉林溪龍鳳峽',
      elev: '1,680 m',
      desc: '位於竹山溪頭以上的高山峽谷，四周孟宗竹林與原始杉林環抱。午後濃霧自谷底湧升，日照短而溫潤，使茶芽蓄積豐厚果膠與胺基酸，造就清冽持久的山頭氣。',
      soil: '頁岩風化腐植黑土，排水通透',
      mist: '年均約 240 日以上',
      harvest: '四月下旬春摘、十月下旬冬摘',
      garden: '向陽谷單一茶區 1.8 公頃',
      teaId: 'shanlinxi',
      teaName: '杉林溪龍鳳峽高冷烏龍'
    },
    dongding: {
      county: '南投縣鹿谷鄉',
      title: '鹿谷凍頂山',
      elev: '750 m',
      desc: '背倚鳳凰山脈、臨近濁水溪支流水系，丘陵起伏與午後雷陣雨交織。此處茶菁厚實耐揉，最適合走傳統中發酵與龍眼木炭慢焙，火候穩重而回甘深長。',
      soil: '黃紅壤砂礫層，透氣保濕均衡',
      mist: '年均約 180 日，秋冬晨霧厚',
      harvest: '清明後春茶、霜降前冬茶與老焙',
      garden: '老茶廠周邊契作園 2.4 公頃',
      teaId: 'dongding',
      teaName: '鹿谷凍頂老灶炭焙烏龍'
    },
    'oriental-beauty': {
      county: '新竹縣北埔鄉、峨眉鄉',
      title: '北埔・峨眉丘陵',
      elev: '350 m',
      desc: '低海拔丘陵環抱溪谷，夏季濕潤悶熱，恰好成為小綠葉蟬棲息繁衍的天然環境。堅持草生栽培與不用農藥，嫩芽經著蜒後自然生出熟果與蜜糖般香氣。',
      soil: '丘陵礫質酸性紅黃土',
      mist: '夏初谷地潮氣重，晝夜溫差明顯',
      harvest: '每年芒種至夏至前後一次',
      garden: '峨眉湖畔無農藥茶園 1.2 公頃',
      teaId: 'oriental-beauty',
      teaName: '北埔峨眉東方美人'
    }
  };

  // 狀態
  const cart = {
    shanlinxi: 0,
    dongding: 0,
    'oriental-beauty': 0,
    sampler: 0
  };
  let lastTriggerEl = null;

  // 元素參照
  const mapPins = Array.from(document.querySelectorAll('.map-pin'));
  const regionTabs = Array.from(document.querySelectorAll('[data-region-tab]'));
  const dossierCounty = document.getElementById('dossier-county');
  const dossierTitle = document.getElementById('dossier-title');
  const dossierElev = document.getElementById('dossier-elev');
  const dossierDesc = document.getElementById('dossier-desc');
  const dossierSoil = document.getElementById('dossier-soil');
  const dossierMist = document.getElementById('dossier-mist');
  const dossierHarvest = document.getElementById('dossier-harvest');
  const dossierGarden = document.getElementById('dossier-garden');
  const dossierTeaName = document.getElementById('dossier-tea-name');
  const dossierOrderBtn = document.getElementById('dossier-order-btn');

  const drawer = document.getElementById('order-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  const navCartCount = document.getElementById('nav-cart-count');
  const orderItemsEl = document.getElementById('order-items');
  const summaryShipping = document.getElementById('summary-shipping');
  const summaryTotal = document.getElementById('summary-total');
  const orderForm = document.getElementById('order-form');
  const formError = document.getElementById('form-error');
  const formView = document.getElementById('drawer-form-view');
  const confirmView = document.getElementById('drawer-confirm-view');
  const confirmCopy = document.getElementById('confirm-copy');
  const confirmReceipt = document.getElementById('confirm-receipt');
  const confirmDoneBtn = document.getElementById('confirm-done-btn');

  // 切換產地風土圖
  function selectRegion(regionId) {
    const data = REGIONS[regionId];
    if (!data) return;

    mapPins.forEach((pin) => {
      const active = pin.dataset.region === regionId;
      pin.classList.toggle('is-active', active);
      pin.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    regionTabs.forEach((tab) => {
      const active = tab.dataset.regionTab === regionId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    dossierCounty.textContent = data.county;
    dossierTitle.textContent = data.title;
    dossierElev.textContent = data.elev;
    dossierDesc.textContent = data.desc;
    dossierSoil.textContent = data.soil;
    dossierMist.textContent = data.mist;
    dossierHarvest.textContent = data.harvest;
    dossierGarden.textContent = data.garden;
    dossierTeaName.textContent = data.teaName;
    dossierOrderBtn.setAttribute('data-add-tea', data.teaId);
  }

  mapPins.forEach((pin) => {
    pin.addEventListener('click', () => selectRegion(pin.dataset.region));
    pin.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectRegion(pin.dataset.region);
      }
    });
  });

  regionTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectRegion(tab.dataset.regionTab));
  });

  document.querySelectorAll('[data-focus-region]').forEach((link) => {
    link.addEventListener('click', () => {
      selectRegion(link.dataset.focusRegion);
    });
  });

  // 格式化金額
  function formatTWD(amount) {
    return `NT$ ${amount.toLocaleString('en-US')}`;
  }

  function getTotalCount() {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }

  function getSubtotal() {
    return PRODUCTS.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);
  }

  function renderCart() {
    const count = getTotalCount();
    navCartCount.textContent = String(count);
    navCartCount.hidden = count === 0;

    orderItemsEl.innerHTML = '';
    PRODUCTS.forEach((product) => {
      const qty = cart[product.id] || 0;
      const li = document.createElement('li');
      li.className = 'order-item';

      const info = document.createElement('div');
      const title = document.createElement('p');
      title.className = 'order-item-title';
      title.textContent = product.name;
      const sub = document.createElement('p');
      sub.className = 'order-item-sub';
      sub.textContent = `${product.spec}｜${formatTWD(product.price)}`;
      info.append(title, sub);

      const ctrl = document.createElement('div');
      ctrl.className = 'qty-control';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'qty-btn';
      minus.setAttribute('aria-label', `減少 ${product.name} 數量`);
      minus.textContent = '−';
      minus.addEventListener('click', () => {
        cart[product.id] = Math.max(0, (cart[product.id] || 0) - 1);
        renderCart();
      });

      const val = document.createElement('span');
      val.className = 'qty-val';
      val.textContent = String(qty);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'qty-btn';
      plus.setAttribute('aria-label', `增加 ${product.name} 數量`);
      plus.textContent = '+';
      plus.addEventListener('click', () => {
        cart[product.id] = Math.min(20, (cart[product.id] || 0) + 1);
        renderCart();
      });

      ctrl.append(minus, val, plus);
      li.append(info, ctrl);
      orderItemsEl.append(li);
    });

    const subtotal = getSubtotal();
    const shipping = subtotal === 0 || subtotal >= 1200 ? 0 : 120;
    summaryShipping.textContent = shipping === 0 ? '免運' : formatTWD(shipping);
    summaryTotal.textContent = formatTWD(subtotal + shipping);
  }

  function openDrawer(trigger) {
    lastTriggerEl = trigger || document.activeElement;
    formView.hidden = false;
    confirmView.hidden = true;
    formError.hidden = true;
    renderCart();
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeDrawer() {
    backdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-order]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn));
  });

  document.addEventListener('click', (event) => {
    const addBtn = event.target.closest('[data-add-tea]');
    if (!addBtn) return;
    const teaId = addBtn.getAttribute('data-add-tea');
    if (Object.prototype.hasOwnProperty.call(cart, teaId)) {
      cart[teaId] = Math.min(20, cart[teaId] + 1);
    }
    openDrawer(addBtn);
  });

  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  confirmDoneBtn.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
    }
  });

  // 送出訂購單（前端驗證與收據模擬）
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formError.hidden = true;

    const totalCount = getTotalCount();
    if (totalCount === 0) {
      formError.textContent = '請至少選擇一款茶品或品茗組，再送出訂購單。';
      formError.hidden = false;
      return;
    }

    const name = orderForm.elements.name.value.trim();
    const phone = orderForm.elements.phone.value.trim();
    const address = orderForm.elements.address.value.trim();
    const note = orderForm.elements.note.value.trim();

    if (!name || !phone || !address) {
      formError.textContent = '請填寫完整的收件人姓名、聯絡電話與寄送地址。';
      formError.hidden = false;
      return;
    }

    const subtotal = getSubtotal();
    const shipping = subtotal >= 1200 ? 0 : 120;
    const lines = PRODUCTS.filter((p) => cart[p.id] > 0).map(
      (p) => `${p.name} × ${cart[p.id]}（${formatTWD(p.price * cart[p.id])}）`
    );

    confirmCopy.textContent = `${name} 您好，我們已收到您的茶帖訂購明細，模擬編號為 SL-2026-0412。`;
    confirmReceipt.innerHTML = '';
    const rows = [
      ...lines,
      `運費：${shipping === 0 ? '免運' : formatTWD(shipping)}`,
      `總計金額：${formatTWD(subtotal + shipping)}`,
      `寄送資訊：${phone}，${address}`
    ];
    if (note) {
      rows.push(`備註：${note}`);
    }
    rows.forEach((text) => {
      const p = document.createElement('p');
      p.style.margin = '0';
      p.textContent = text;
      confirmReceipt.append(p);
    });

    formView.hidden = true;
    confirmView.hidden = false;

    // 重設數量與表單
    Object.keys(cart).forEach((k) => {
      cart[k] = 0;
    });
    orderForm.reset();
    renderCart();
  });

  renderCart();
})();
