(function(){
var DATA = /*DATA*/;
var stage=document.getElementById("mmStage"), canvas=document.getElementById("mmCanvas"),
    svg=document.getElementById("mmSvg"), panel=document.getElementById("mm");
var nodes=[], GAPX=52, GAPY=11;

function build(d,parent,depth){
  var el=document.createElement("div");
  el.className="mmn "+(d.c||"");
  el.innerHTML="<span>"+d.t+"</span>"+(d.s?"<span class='sm'>"+d.s+"</span>":"");
  canvas.appendChild(el);
  var n={el:el,parent:parent,depth:depth,children:[],collapsed:false};
  nodes.push(n);
  if(parent) parent.children.push(n);
  (d.ch||[]).forEach(function(c){build(c,n,depth+1)});
  if(n.children.length){
    var b=document.createElement("span"); b.className="cnt"; b.textContent=n.children.length;
    el.appendChild(b); n.badge=b;
    el.addEventListener("click",function(e){e.stopPropagation();n.collapsed=!n.collapsed;layout();});
  }
  return n;
}
var root=build(DATA,null,0);

function visible(n){ var p=n.parent; while(p){ if(p.collapsed) return false; p=p.parent; } return true; }

function layout(){
  nodes.forEach(function(n){ n.el.style.display = visible(n) ? "block" : "none"; });
  var vis=nodes.filter(visible);
  var colW={};
  vis.forEach(function(n){ colW[n.depth]=Math.max(colW[n.depth]||0, n.el.offsetWidth); });
  var colX={}, acc=0, d=0;
  while(colW[d]!==undefined){ colX[d]=acc; acc+=colW[d]+GAPX; d++; }
  var cursor=0;
  (function place(n){
    var kids = n.collapsed ? [] : n.children;
    n.x = colX[n.depth]||0;
    if(!kids.length){ n.y=cursor; cursor += n.el.offsetHeight + GAPY; }
    else {
      kids.forEach(place);
      var f=kids[0], l=kids[kids.length-1];
      n.y = (f.y + f.el.offsetHeight/2 + l.y + l.el.offsetHeight/2)/2 - n.el.offsetHeight/2;
    }
    if(n.badge) n.badge.textContent = n.collapsed ? n.children.length : "−";
  })(root);
  var minY=Infinity; vis.forEach(function(n){ if(n.y<minY) minY=n.y; });
  vis.forEach(function(n){ n.el.style.left=n.x+"px"; n.el.style.top=(n.y-minY+10)+"px"; });
  var maxX=0,maxY=0;
  vis.forEach(function(n){ maxX=Math.max(maxX,n.x+n.el.offsetWidth); maxY=Math.max(maxY,n.y-minY+10+n.el.offsetHeight); });
  W=maxX+20; H=maxY+20;
  svg.setAttribute("width",W); svg.setAttribute("height",H);
  var paths="";
  vis.forEach(function(n){
    if(!n.parent) return;
    var p=n.parent, x1=p.x+p.el.offsetWidth, y1=p.y-minY+10+p.el.offsetHeight/2,
        x2=n.x, y2=n.y-minY+10+n.el.offsetHeight/2, mx=(x1+x2)/2;
    paths+="<path d='M"+x1+","+y1+" C"+mx+","+y1+" "+mx+","+y2+" "+x2+","+y2+
           "' fill='none' stroke='currentColor' stroke-width='1.4' opacity='.34'/>";
  });
  svg.innerHTML=paths;
  svg.style.color="var(--ink-3)";
}

var k=1, tx=0, ty=0, W=0, H=0;
function apply(){
  canvas.style.transform="translate("+tx+"px,"+ty+"px) scale("+k+")";
  svg.style.transform="translate("+tx+"px,"+ty+"px) scale("+k+")";
  svg.style.transformOrigin="0 0";
}
function fit(){
  var r=stage.getBoundingClientRect();
  k=Math.max(0.4, Math.min((r.width-30)/W,(r.height-30)/H,1.15));
  if(!isFinite(k)||k<=0) k=0.6;
  tx=(r.width-W*k)/2; ty=(r.height-H*k)/2; apply();
}
var dx=0,dy=0,down=false;
stage.addEventListener("mousedown",function(e){down=true;dx=e.clientX-tx;dy=e.clientY-ty;stage.classList.add("drag");});
window.addEventListener("mouseup",function(){down=false;stage.classList.remove("drag");});
window.addEventListener("mousemove",function(e){ if(!down) return; tx=e.clientX-dx; ty=e.clientY-dy; apply(); });
stage.addEventListener("wheel",function(e){
  if(!panel.classList.contains("full") && !e.ctrlKey && !e.metaKey) return;
  e.preventDefault();
  var f = e.deltaY<0 ? 1.12 : 1/1.12, nk=Math.min(2.6,Math.max(0.16,k*f));
  var r=stage.getBoundingClientRect(), mx=e.clientX-r.left, my=e.clientY-r.top;
  tx=mx-(mx-tx)*(nk/k); ty=my-(my-ty)*(nk/k); k=nk; apply();
},{passive:false});

function setAll(v,maxDepth){
  nodes.forEach(function(n){ if(n.children.length) n.collapsed = (maxDepth===undefined)? v : (n.depth>=maxDepth); });
  layout();
}
document.getElementById("mmFit").onclick=function(){layout();fit();};
document.getElementById("mmAll").onclick=function(){setAll(false);fit();};
document.getElementById("mmTwo").onclick=function(){setAll(true,2);fit();};
document.getElementById("mmIn").onclick=function(){k=Math.min(2.6,k*1.18);apply();};
document.getElementById("mmOut").onclick=function(){k=Math.max(0.16,k/1.18);apply();};
var bFull=document.getElementById("mmFull");
bFull.onclick=function(){
  var f=panel.classList.toggle("full");
  bFull.classList.toggle("on",f);
  bFull.textContent = f ? "Close" : "Full screen";
  document.getElementById("mmTip").textContent = f
    ? "Scroll to zoom · drag to pan · Esc or Close to return to the document."
    : "Scroll the page normally; hold Ctrl or ⌘ to zoom the map.";
  setTimeout(function(){layout();fit();},30);
};
window.addEventListener("keydown",function(e){ if(e.key==="Escape" && panel.classList.contains("full")) bFull.click(); });
var rt; window.addEventListener("resize",function(){ clearTimeout(rt); rt=setTimeout(function(){layout();fit();},120); });

setAll(true,1);
layout(); fit();
})();
