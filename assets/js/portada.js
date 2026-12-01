(function(){
var listas = Array.prototype.slice.call(document.querySelectorAll('[data-destacados]'));
if(!listas.length)return;
var dia;
try{
var partes ={};
new Intl.DateTimeFormat('en-CA',{timeZone: 'Europe/Madrid',year: 'numeric',month: '2-digit',day: '2-digit'}).formatToParts(new Date())
.forEach(function(p){partes[p.type]= p.value;});
dia = Math.round(Date.UTC(+partes.year,+partes.month - 1,+partes.day)/ 86400000);
}catch(e){return;}
if(isNaN(dia))return;
var pendientes = listas.filter(function(l){return l.getAttribute('data-dia')!== String(dia);});
var url = pendientes.length ? pendientes[0].getAttribute('data-datos'): '';
if(!url)return;
function poner(li,x,raiz){
var a = li.querySelector('a');
if(!a)return;
a.setAttribute('href',raiz + x[1]);
var t = a.querySelector('.destacado-titulo'),d = a.querySelector('.destacado-texto'),c = a.querySelector('.destacado-categoria');
if(t)t.textContent = x[0];
if(d)d.textContent = x[3];
if(c)c.textContent = x[2];
}
fetch(url,{credentials: 'same-origin'}).then(function(r){
if(!r.ok)throw new Error('destacados');
return r.json();
}).then(function(datos){
pendientes.forEach(function(lista){
var seccion = datos.s[lista.getAttribute('data-destacados')];
if(!seccion)return;
var n = seccion.i.length,cuantos = Math.min(datos.c,n);
var inicio =(dia * datos.p + seccion.o)% n;
var lis = lista.children;
if(lis.length !== cuantos)return;
for(var k = 0;k < cuantos;k++)poner(lis[k],seccion.i[(inicio + k)% n],lista.getAttribute('data-raiz')|| '');
lista.setAttribute('data-dia',String(dia));
});
},function(){});
})();
