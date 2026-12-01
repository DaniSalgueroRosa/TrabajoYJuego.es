(function(){
var cajas = Array.prototype.slice.call(document.querySelectorAll('[data-buscador]'));
if(!cajas.length)return;
var MAXIMO = 8;
var indice = null,descarga = null;
function norm(t){
return String(t).toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\u0001/g,'ñ');
}
function cargar(url){
if(indice)return Promise.resolve(indice);
if(!descarga){
descarga = fetch(url,{credentials: 'same-origin'}).then(function(r){
if(!r.ok)throw new Error('indice');
return r.json();
}).then(function(j){
indice ={secciones: j.s,items: j.i.map(function(x){return{titulo: x[0],url: x[1],seccion: x[2],categoria: x[3],tn: norm(x[0]),k: x[4]};})};
return indice;
},function(e){descarga = null;throw e;});
}
return descarga;
}
function buscar(texto){
var q = norm(texto).trim().replace(/\s+/g,' ');
if(q.length < 1)return[];
var terminos = q.split(' ');
var out =[];
indice.items.forEach(function(it,n){
var puntos = 0;
for(var i = 0;i < terminos.length;i++){
var t = terminos[i];
if(it.k.indexOf(t)=== -1)return;
var p = it.tn.indexOf(t);
puntos += p === -1 ? 2 :(p === 0 || it.tn.charAt(p - 1)=== ' ')? 20 : 10;
}
if(it.tn === q)puntos += 120;else if(it.tn.indexOf(q)=== 0)puntos += 100;else if(it.tn.indexOf(q)!== -1)puntos += 60;
out.push({it: it,puntos: puntos,n: n});
});
out.sort(function(a,b){return b.puntos - a.puntos || a.it.titulo.length - b.it.titulo.length || a.n - b.n;});
return out.slice(0,MAXIMO).map(function(x){return x.it;});
}
cajas.forEach(function(caja){
var campo = caja.querySelector('[data-buscador-campo]');
var lista = caja.querySelector('[data-buscador-lista]');
var estado = caja.querySelector('[data-buscador-estado]');
var lupa = caja.querySelector('[data-buscador-lupa]');
var url = caja.getAttribute('data-indice');
var raiz = caja.getAttribute('data-raiz')|| '';
if(!campo || !lista || !url)return;
var actual = -1,resultados =[],pedido = 0;
function cerrarLista(){
lista.hidden = true;campo.setAttribute('aria-expanded','false');campo.removeAttribute('aria-activedescendant');actual = -1;
}
function marcar(n){
var ops = lista.children;
if(actual >= 0 && ops[actual]){ops[actual].setAttribute('aria-selected','false');}
actual = n;
if(n >= 0 && ops[n]){
ops[n].setAttribute('aria-selected','true');
campo.setAttribute('aria-activedescendant',ops[n].id);
if(ops[n].scrollIntoView)ops[n].scrollIntoView({block: 'nearest'});
}else{campo.removeAttribute('aria-activedescendant');}
}
function ir(it){window.location.href = raiz + it.url;}
function pintar(){
while(lista.firstChild)lista.removeChild(lista.firstChild);
var texto = campo.value.trim();
if(!texto){cerrarLista();estado.textContent = '';return;}
resultados = buscar(texto);
if(!resultados.length){
var vacio = document.createElement('li');
vacio.className = 'buscador-vacio';vacio.setAttribute('role','presentation');
vacio.textContent = 'No hay resultados para «' + texto + '». Prueba con otra palabra.';
lista.appendChild(vacio);
estado.textContent = 'No hay resultados.';
}else{
resultados.forEach(function(it,n){
var li = document.createElement('li');
li.className = 'buscador-opcion';li.id = lista.id + '-' + n;li.setAttribute('role','option');li.setAttribute('aria-selected','false');
var t = document.createElement('span');t.className = 'buscador-titulo';t.textContent = it.titulo;
var c = document.createElement('span');c.className = 'buscador-contexto';
c.textContent = indice.secciones[it.seccion]+(it.categoria ? ' · ' + it.categoria : '');
li.appendChild(t);li.appendChild(c);
li.addEventListener('mousedown',function(e){e.preventDefault();});
li.addEventListener('click',function(){ir(it);});
lista.appendChild(li);
});
estado.textContent = resultados.length === 1 ? '1 resultado. Usa las flechas y Intro para abrirlo.' : resultados.length + ' resultados. Usa las flechas y Intro para abrir uno.';
}
lista.hidden = false;campo.setAttribute('aria-expanded','true');actual = -1;
}
function escribir(){
var mio = ++pedido;
if(indice){pintar();return;}
if(!campo.value.trim()){cerrarLista();return;}
estado.textContent = 'Cargando el buscador…';
cargar(url).then(function(){if(mio === pedido)pintar();},function(){
if(mio !== pedido)return;
estado.textContent = 'No se ha podido cargar el buscador. Recarga la página.';
});
}
function abrirPanel(abrir){
if(!lupa)return;
if(abrir)caja.setAttribute('data-abierto','');else caja.removeAttribute('data-abierto');
lupa.setAttribute('aria-expanded',abrir ? 'true' : 'false');
if(abrir){campo.focus();}else{cerrarLista();lupa.focus();}
}
campo.disabled = false;
campo.addEventListener('focus',function(){cargar(url).catch(function(){});if(campo.value.trim())escribir();});
campo.addEventListener('input',escribir);
campo.addEventListener('keydown',function(e){
if(e.isComposing)return;
var abierta = !lista.hidden && resultados.length > 0;
if(e.key === 'ArrowDown'){if(abierta){e.preventDefault();marcar(actual + 1 >= resultados.length ? 0 : actual + 1);}else if(campo.value.trim()){escribir();}}
else if(e.key === 'ArrowUp'){if(abierta){e.preventDefault();marcar(actual <= 0 ? resultados.length - 1 : actual - 1);}}
else if(e.key === 'Enter'){if(abierta){e.preventDefault();ir(resultados[actual >= 0 ? actual : 0]);}else{e.preventDefault();}}
else if(e.key === 'Escape'){
if(!lista.hidden){e.preventDefault();cerrarLista();}
else if(lupa && caja.hasAttribute('data-abierto')){e.preventDefault();abrirPanel(false);}
}
});
caja.addEventListener('focusout',function(e){
if(e.relatedTarget && caja.contains(e.relatedTarget))return;
cerrarLista();
if(lupa && caja.hasAttribute('data-abierto')&& !campo.value.trim()){caja.removeAttribute('data-abierto');lupa.setAttribute('aria-expanded','false');}
});
var formulario = campo.form;
if(formulario)formulario.addEventListener('submit',function(e){e.preventDefault();});
if(lupa)lupa.addEventListener('click',function(){abrirPanel(!caja.hasAttribute('data-abierto'));});
});
})();
