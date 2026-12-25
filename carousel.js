(function(){
var IDS=["programCards","programSoon","examGrid","crGrid","resGrid","rtGrid","lsGrid"];
function okFor(g){return g.id!=="lsGrid"||(g.children.length>0&&!g.querySelector(":scope>:not([data-lss])"));}
function cards(g){return Array.prototype.filter.call(g.children,function(c){return c.offsetParent!==null||c.getBoundingClientRect().width>0});}
function setup(g){
  if(g.getAttribute("data-car"))return;
  g.setAttribute("data-car","1");g.classList.add("ss-car");
  var w=document.createElement("div");w.className="ss-wrap";
  g.parentNode.insertBefore(w,g);w.appendChild(g);
  var d=document.createElement("div");d.className="ss-dots";w.appendChild(d);
  var L=document.createElement("button"),R=document.createElement("button");
  L.className="ss-arr l";R.className="ss-arr r";L.type=R.type="button";L.setAttribute("aria-label","আগের");R.setAttribute("aria-label","পরের");
  L.textContent="‹";R.textContent="›";w.appendChild(L);w.appendChild(R);
  function step(){var c=g.children[0];return c?c.getBoundingClientRect().width+14:300;}
  L.onclick=function(){g.scrollBy({left:-step(),behavior:"smooth"});};
  R.onclick=function(){g.scrollBy({left:step(),behavior:"smooth"});};
  function build(){
    var on=okFor(g);g.classList.toggle("ss-car",on);w.style.setProperty("--x","1");
    var cs=g.children,n=on?cs.length:0;
    g.classList.toggle("ss-one",n===1);
    L.style.display=R.style.display=on?"":"none";
    d.innerHTML="";d.style.display=n>1?"flex":"none";
    for(var i=0;i<n;i++){(function(i){var b=document.createElement("i");b.onclick=function(){var c=g.children[i];if(c)g.scrollTo({left:c.offsetLeft-(g.clientWidth-c.offsetWidth)/2,behavior:"smooth"});};d.appendChild(b);})(i);}
    upd();
  }
  function upd(){
    var cs=g.children,mid=g.scrollLeft+g.clientWidth/2,best=0,bd=1e9;
    for(var i=0;i<cs.length;i++){var c=cs[i],dd=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(dd<bd){bd=dd;best=i;}}
    for(var j=0;j<d.children.length;j++)d.children[j].className=j===best?"on":"";
    L.style.visibility=g.scrollLeft>8?"visible":"hidden";
    R.style.visibility=g.scrollLeft+g.clientWidth<g.scrollWidth-8?"visible":"hidden";
  }
  var t;g.addEventListener("scroll",function(){clearTimeout(t);t=setTimeout(upd,40);},{passive:true});
  new MutationObserver(function(){clearTimeout(g._ct);g._ct=setTimeout(build,60);}).observe(g,{childList:true,attributes:true,attributeFilter:["class"]});
  window.addEventListener("resize",upd);
  build();
}
function scan(){IDS.forEach(function(id){var g=document.getElementById(id);if(g)setup(g);});}
if(document.readyState!=="loading")scan();else document.addEventListener("DOMContentLoaded",scan);
setTimeout(scan,800);setTimeout(scan,2500);
})();
