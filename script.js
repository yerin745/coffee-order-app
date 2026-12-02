const defaultMenus = [
  {id:1,name:"아메리카노",desc:"깔끔하고 깊은 풍미의 에스프레소",price:3000,emoji:"☕",stock:20},
  {id:2,name:"카페라떼",desc:"부드러운 우유와 에스프레소의 조화",price:3800,emoji:"🥛",stock:20},
  {id:3,name:"바닐라라떼",desc:"달콤한 바닐라 향이 가득한 커피",price:4300,emoji:"🧋",stock:15},
  {id:4,name:"카푸치노",desc:"풍성한 우유 거품을 올린 커피",price:4000,emoji:"☕",stock:15},
  {id:5,name:"카라멜마끼아또",desc:"카라멜의 달콤함을 더한 커피",price:4500,emoji:"🍮",stock:12},
  {id:6,name:"콜드브루",desc:"차갑게 오랜 시간 추출한 커피",price:4000,emoji:"🧊",stock:15}
];
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let menus = read("coffeeMenus", defaultMenus);
let orders = read("coffeeOrders", []);
let cart = {};
const won = n => n.toLocaleString("ko-KR")+"원";
const save = () => { localStorage.setItem("coffeeMenus",JSON.stringify(menus)); localStorage.setItem("coffeeOrders",JSON.stringify(orders)); };
const toast = msg => { const el=document.querySelector("#toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2200); };
function renderMenu(){
  document.querySelector("#menuGrid").innerHTML=menus.map(m=>`<article class="menu-card"><div class="coffee-art">${m.emoji}</div><h3>${m.name}</h3><p>${m.desc}</p><div class="menu-bottom"><span class="price">${won(m.price)}</span><button class="small-btn" data-add="${m.id}" ${m.stock<=0?"disabled":""}>${m.stock<=0?"품절":"담기 +"}</button></div></article>`).join("");
}
function renderCart(){
  const entries=Object.entries(cart).filter(([,q])=>q>0);
  document.querySelector("#cartCount").textContent=entries.reduce((s,[,q])=>s+q,0)+"개";
  document.querySelector("#cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const m=menus.find(x=>x.id===Number(id));return `<div class="cart-line"><div><strong>${m.name}</strong><small>${won(m.price)} · ${won(m.price*q)}</small></div><div class="qty"><button data-minus="${id}">−</button><b>${q}</b><button data-plus="${id}">+</button></div></div>`}).join(""):'<p class="empty">아직 담긴 메뉴가 없어요.</p>';
  document.querySelector("#cartTotal").textContent=won(entries.reduce((s,[id,q])=>s+menus.find(m=>m.id===Number(id)).price*q,0));
}
function renderOrders(){
  const root=document.querySelector("#ordersList");
  root.innerHTML=orders.length?orders.slice().reverse().map(o=>`<article class="order-card"><div class="order-top"><div><strong>${o.name}님의 주문</strong><div class="order-meta">${o.time} · ${o.type}</div></div><select class="status-select" data-status="${o.id}">${["주문 접수","제조 중","제조 완료"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></div><div class="order-products">${o.items.map(i=>`${i.name} ${i.quantity}개`).join("<br>")}</div><div class="order-total">${won(o.total)}</div></article>`).join(""):'<p class="empty">아직 접수된 주문이 없어요.</p>';
  document.querySelector("#stockList").innerHTML=menus.map(m=>`<label class="stock-item"><span>${m.emoji} ${m.name}</span><input type="number" min="0" value="${m.stock}" data-stock="${m.id}" aria-label="${m.name} 재고"></label>`).join("");
}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"); if(add){const id=add.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();return;}
  const plus=e.target.closest("[data-plus]");if(plus){const id=plus.dataset.plus;cart[id]=(cart[id]||0)+1;renderCart();return;}
  const minus=e.target.closest("[data-minus]");if(minus){const id=minus.dataset.minus;cart[id]=Math.max(0,(cart[id]||0)-1);renderCart();return;}
  const nav=e.target.closest("[data-view]");if(nav){document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b===nav));document.querySelector("#customerView").classList.toggle("hidden",nav.dataset.view!=="customer");document.querySelector("#adminView").classList.toggle("hidden",nav.dataset.view!=="admin");if(nav.dataset.view==="admin")renderOrders();return;}
  if(e.target.id==="submitOrder"){
    const name=document.querySelector("#customerName").value.trim();const items=Object.entries(cart).filter(([,q])=>q>0);
    if(!name){toast("주문자 이름을 입력해 주세요.");return;}if(!items.length){toast("장바구니에 메뉴를 담아 주세요.");return;}
    for(const [id,q] of items){const m=menus.find(x=>x.id===Number(id));if(q>m.stock){toast(`${m.name} 재고가 부족해요.`);return;}}
    const detail=items.map(([id,q])=>{const m=menus.find(x=>x.id===Number(id));m.stock-=q;return {name:m.name,quantity:q,price:m.price};});
    orders.push({id:Date.now(),name,type:document.querySelector("#orderType").value,items:detail,total:detail.reduce((s,i)=>s+i.price*i.quantity,0),status:"주문 접수",time:new Date().toLocaleString("ko-KR")});
    cart={};save();renderMenu();renderCart();toast("주문이 접수되었습니다! 관리자 페이지에서 확인해 주세요.");return;
  }
  if(e.target.id==="clearOrders"){if(confirm("모든 주문 내역을 삭제할까요?")){orders=[];save();renderOrders();}return;}
});
document.addEventListener("change",e=>{
  if(e.target.dataset.status){const order=orders.find(o=>o.id===Number(e.target.dataset.status));if(order){order.status=e.target.value;save();toast("주문 상태를 변경했어요.");}}
  if(e.target.dataset.stock){const menu=menus.find(m=>m.id===Number(e.target.dataset.stock));if(menu){menu.stock=Math.max(0,Number(e.target.value)||0);save();renderMenu();toast("재고를 저장했어요.");}}
});
renderMenu();renderCart();renderOrders();
