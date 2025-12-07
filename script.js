
// simple static cart & interactions
const LS_CART = 'shopsery_cart_v1';
function readCart(){try{return JSON.parse(localStorage.getItem(LS_CART)||'[]')}catch(e){return []}}
function writeCart(c){localStorage.setItem(LS_CART, JSON.stringify(c)); updateCartCount();}
function addToCart(obj){let c=readCart(); c.push(obj); writeCart(c); alert('Added to cart: '+obj.title)}
function updateCartCount(){let c = readCart(); let el=document.getElementById('cart-count'); if(el) el.innerText = c.length;}
document.addEventListener('DOMContentLoaded', ()=>{ updateCartCount(); document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click', ()=>{ let payload=JSON.parse(b.getAttribute('data-add')); addToCart(payload)}));});
