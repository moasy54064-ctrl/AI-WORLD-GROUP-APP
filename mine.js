(function(){
var f=document.getElementById('request');
if(!f)return;
var b=document.createElement('button');
b.type='button';
b.textContent='طلباتي';
var l=document.createElement('div');
f.parentNode.insertBefore(b,f.nextSibling);
f.parentNode.insertBefore(l,b.nextSibling);
b.onclick=async function(){
try{
var r=await fetch('/api/requests/mine',{headers:{Authorization:'Bearer '+token}});
var j=await r.json();
if(!r.ok)throw Error(j.error);
l.textContent='';
if(!j.length){l.textContent='لا توجد طلبات';return;}
j.forEach(function(x){var p=document.createElement('p');p.textContent=x.service+' - '+x.status;l.appendChild(p);});
}catch(e){l.textContent=e.message;}
};
})();
