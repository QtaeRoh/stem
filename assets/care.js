(function(){
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 학년 탭 */
var tabs=$$('.ca-tabs button'),gs=$$('.ca-g');
tabs.forEach(function(b,i){b.addEventListener('click',function(){tabs.forEach(function(x,j){x.classList.toggle('on',j===i);x.setAttribute('aria-selected',j===i)});gs.forEach(function(g,j){g.classList.toggle('on',j===i)})})});
/* 비율 숫자 */
var nums=$$('[data-cn]');
function run(e){var n=parseFloat(e.getAttribute('data-cn'));if(RM){e.textContent=n.toFixed(1)+'%';return}var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200);e.textContent=(n*(1-Math.pow(1-p,3))).toFixed(1)+'%';if(p<1)requestAnimationFrame(f)})(t0)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target)}})},{threshold:.4});nums.forEach(function(e){io.observe(e)})}else nums.forEach(run);
})();
