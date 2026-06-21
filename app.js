/* ===== PhoenixShop — data + interactions ===== */

const dealProducts = [
  { icon:"🎧", badge:"-35%", title:"Premium Wireless Noise-Cancelling Headphones with Hi-Res Audio", rating:"4.8", reviews:"2,341", now:"$164.99", was:"$254.99", off:"35% off", ship:"Free Shipping", sold:"1,204 sold" },
  { icon:"⌚", badge:"-42%", title:"Smart Watch Pro Series - Health Monitoring & GPS Tracking", rating:"4.7", reviews:"1,876", now:"$292.49", was:"$504.99", off:"42% off", ship:"Free Shipping", sold:"986 sold" },
  { icon:"💻", badge:"-28%", title:"Gaming Laptop RTX 4070 - 16GB RAM, 1TB SSD, 165Hz Display", rating:"4.9", reviews:"742", now:"$1,229.99", was:"$1,699.99", off:"28% off", ship:"Free Shipping", sold:"412 sold" },
  { icon:"📷", badge:"-22%", title:"Professional Camera Lens 24-70mm f/2.8 - Full Frame", rating:"4.9", reviews:"533", now:"$779.99", was:"$999.99", off:"22% off", ship:"Free Shipping", sold:"318 sold" },
  { icon:"🚁", badge:"-31%", title:"4K Drone with GPS & Obstacle Avoidance - 46min Flight Time", rating:"4.6", reviews:"1,247", now:"$619.99", was:"$899.99", off:"31% off", ship:"Free Shipping", sold:"674 sold" },
  { icon:"🔊", badge:"-40%", title:"Portable Bluetooth Speaker 360° Sound - Waterproof IP67", rating:"4.8", reviews:"3,012", now:"$99.99", was:"$166.99", off:"40% off", ship:"Free Shipping", sold:"2,540 sold" },
  { icon:"📱", badge:"-18%", title:"Tablet Pro 12.9\" - M2 Chip, 256GB, Liquid Retina XDR Display", rating:"4.9", reviews:"1,108", now:"$863.99", was:"$1,049.99", off:"18% off", ship:"Free Shipping", sold:"529 sold" },
  { icon:"⌨️", badge:"-37%", title:"Mechanical Gaming Keyboard RGB - Cherry MX Switches, Hot-Swap", rating:"4.7", reviews:"2,654", now:"$119.99", was:"$189.99", off:"37% off", ship:"Free Shipping", sold:"1,830 sold" },
];

const categories = [
  { icon:"💻", name:"Electronics", count:"7,801 items" },
  { icon:"👗", name:"Fashion", count:"888 items" },
  { icon:"🏍️", name:"Motors", count:"540 items" },
  { icon:"🏡", name:"Home & Garden", count:"381 items" },
  { icon:"🎨", name:"Collectibles", count:"262 items" },
  { icon:"🏈", name:"Sports & Outdoors", count:"249 items" },
  { icon:"💄", name:"Health & Beauty", count:"1,547 items" },
  { icon:"🏭", name:"Industrial", count:"1,008 items" },
  { icon:"🏷️", name:"Deals", count:"1,990 items" },
];

const trendingProducts = [
  { icon:"📺", badge:"Trending", title:"Latest Smartphone 256GB - 5G Enabled, Triple Camera System, All-day Battery", rating:"4.7", reviews:"890", now:"$799.99", ship:"Free Shipping", cond:"Verified Item", offers:"24 watching" },
  { icon:"🎮", badge:"Hot", title:"Wireless Earbuds Pro Active Noise Cancellation - Spatial Audio Support", rating:"4.8", reviews:"1,432", now:"$199.99", ship:"Free Shipping", cond:"Verified Item", offers:"58 watching" },
  { icon:"🖥️", badge:"Best Seller", title:"27\" 4K Monitor IPS Panel USB-C HDR400 Professional Grade Display", rating:"4.9", reviews:"612", now:"$449.99", ship:"Free Shipping", cond:"Verified Item", offers:"31 watching" },
  { icon:"🎮", badge:"Trending", title:"Gaming Console Bundle with 2 Controllers + 3 Games Included - Brand New", rating:"4.8", reviews:"2,201", now:"$549.99", ship:"Free Shipping", cond:"Verified Item", offers:"112 watching" },
  { icon:"📱", badge:"Hot", title:"Android Tablet 11\" 256GB WiFi + Cellular - Like New Condition", rating:"4.6", reviews:"445", now:"$397.50", ship:"$5 Shipping", cond:"Open Box", offers:"19 watching" },
  { icon:"🏠", badge:"New", title:"Smart Home Speaker Voice Assistant Built-in Multi-Room Audio System", rating:"4.5", reviews:"1,098", now:"$129.99", ship:"Free Shipping", cond:"Verified Item", offers:"77 watching" },
  { icon:"📹", badge:"Best Seller", title:"Mirrorless Camera Body Only 45MP Full-Frame Sensor 8K Video Recording", rating:"4.9", reviews:"388", now:"$2,199.00", ship:"Free Shipping", cond:"Verified Item", offers:"42 watching" },
  { icon:"🎧", badge:"Trending", title:"Over-Ear Studio Headphones Reference Grade Open-Back Audiophile", rating:"4.8", reviews:"723", now:"$349.99", ship:"Free Shipping", cond:"New", offers:"26 watching" },
  { icon:"⌚", badge:"Hot", title:"Fitness Tracker Band Heart Rate SpO2 Sleep Monitoring 14-day Battery", rating:"4.6", reviews:"3,540", now:"$89.99", ship:"Free Shipping", cond:"New", offers:"203 watching" },
];

const sellers = [
  { avatar:"🛠️", name:"TechWorld Store", verified:true, cat:"Premier Electronics & Gadgets", items:"12.4K", followers:"89.2K", rating:"4.9", reviews:"45K" },
  { avatar:"💎", name:"Luxury Finds Boutique", verified:true, cat:"Designer Fashion & Accessories", items:"6.8K", followers:"54.1K", rating:"4.8", reviews:"28K" },
  { avatar:"🎮", name:"GameZone Official", verified:true, cat:"Gaming & Console Specialists", items:"9.1K", followers:"120K", rating:"5.0", reviews:"61K" },
  { avatar:"⚙️", name:"ProWorks Gear", verified:true, cat:"Industrial & Professional Equipment", items:"4.2K", followers:"31.7K", rating:"4.7", reviews:"15K" },
];

const features = [
  { icon:"🌍", title:"Massive Global Reach", text:"Access to 190M+ buyers worldwide. Global marketplace in 190+ countries. Mobile-optimized listings. Multi-language support available." },
  { icon:"💰", title:"Low Competitive Fees", text:"No listing fees for first 250 items/month. Competitive commission rates starting at 2%. Volume discounts for power sellers. Transparent pricing with no hidden fees." },
  { icon:"🛡️", title:"Seller Protection Program", text:"Advanced fraud protection. Payment protection guarantee. Dedicated dispute resolution. Seller performance analytics dashboard." },
  { icon:"🤖", title:"AI-Powered Tools", text:"Smart pricing suggestions based on market data. Bulk listing management power tools. Automated inventory tracking. Marketing optimization recommendations." },
  { icon:"✅", title:"Trusted Platform", text:"25+ years of marketplace excellence. Secure payment processing PCI compliant. 24/7 dedicated seller support. SSL-encrypted buyer-seller messaging." },
  { icon:"🎯", title:"Flexible Selling Options", text:"Auction-format & fixed-price listings. Best offer negotiation. Local pickup options. Scheduled listings & promotions." },
];

const $ = (s) => document.querySelector(s);

function dealCard(p){
  return `<article class="product">
    <div class="product__media"><span>${p.icon}</span>
      <span class="product__badge">${p.badge}</span>
      <span class="product__fav">🤍</span>
    </div>
    <div class="product__body">
      <h3 class="product__title">${p.title}</h3>
      <div class="product__rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div>
      <div class="product__price">
        <span class="product__now">${p.now}</span>
        <span class="product__was">${p.was}</span>
        <span class="product__off">${p.off}</span>
      </div>
      <div class="product__meta"><span class="product__ship">${p.ship}</span><span>${p.sold}</span></div>
      <button class="product__btn">Add to Cart</button>
    </div>
  </article>`;
}

function trendCard(p){
  return `<article class="product">
    <div class="product__media"><span>${p.icon}</span>
      <span class="product__badge product__badge--alt">${p.badge}</span>
      <span class="product__fav">🤍</span>
    </div>
    <div class="product__body">
      <h3 class="product__title">${p.title}</h3>
      <div class="product__rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div>
      <div class="product__price"><span class="product__now">${p.now}</span></div>
      <div class="product__meta"><span class="product__ship">${p.ship}</span><span>${p.cond}</span></div>
      <div class="product__meta"><span>👁 ${p.offers}</span></div>
      <button class="product__btn">Place Bid</button>
    </div>
  </article>`;
}

function catCard(c){
  return `<div class="cat">
    <div class="cat__icon">${c.icon}</div>
    <div class="cat__name">${c.name}</div>
    <div class="cat__count">${c.count}</div>
  </div>`;
}

function sellerCard(s){
  return `<article class="seller">
    <div class="seller__top">
      <div class="seller__avatar">${s.avatar}</div>
      <div>
        <div class="seller__name">${s.name} ${s.verified ? '<span class="seller__verified">✔ Verified</span>' : ''}</div>
        <div class="seller__cat">${s.cat}</div>
      </div>
    </div>
    <div class="seller__rating">★★★★★ <span>${s.rating} (${s.reviews} reviews)</span></div>
    <div class="seller__stats"><span><b>${s.items}</b> items</span><span><b>${s.followers}</b> followers</span></div>
    <button class="seller__btn">Follow Store</button>
  </article>`;
}

function featureCard(f){
  return `<div class="feature">
    <div class="feature__icon">${f.icon}</div>
    <h3>${f.title}</h3>
    <p>${f.text}</p>
  </div>`;
}

function render(){
  $("#dealsGrid").innerHTML    = dealProducts.map(dealCard).join("");
  $("#catsGrid").innerHTML     = categories.map(catCard).join("");
  $("#trendingGrid").innerHTML = trendingProducts.map(trendCard).join("");
  $("#sellersGrid").innerHTML  = sellers.map(sellerCard).join("");
  $("#featuresGrid").innerHTML = features.map(featureCard).join("");
}

/* favorite toggle + add-to-cart feedback (event delegation) */
function wireInteractions(){
  document.body.addEventListener("click", (e) => {
    const fav = e.target.closest(".product__fav");
    if(fav){ fav.textContent = fav.textContent.trim() === "🤍" ? "❤️" : "🤍"; return; }

    const add = e.target.closest(".product__btn, .seller__btn");
    if(add){
      const original = add.textContent;
      add.textContent = "✓ Added";
      add.style.background = "linear-gradient(90deg,#ff7a18,#ff9d3c)";
      add.style.color = "#1a1000";
      setTimeout(() => { add.textContent = original; add.style.background = ""; add.style.color = ""; }, 1100);
    }
  });
}

/* flash-sale countdown */
function startCountdown(){
  let total = 8 * 3600 + 22 * 60 + 31; // 08:22:31
  const pad = (n) => String(n).padStart(2, "0");
  const h = document.querySelector('.time[data-unit="h"]');
  const m = document.querySelector('.time[data-unit="m"]');
  const s = document.querySelector('.time[data-unit="s"]');
  setInterval(() => {
    if(total <= 0) total = 12 * 3600;
    total--;
    h.textContent = pad(Math.floor(total / 3600));
    m.textContent = pad(Math.floor((total % 3600) / 60));
    s.textContent = pad(total % 60);
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  render();
  wireInteractions();
  startCountdown();
});
