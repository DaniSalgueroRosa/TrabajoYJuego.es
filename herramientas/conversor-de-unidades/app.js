(function(){
'use strict';
var MAGNITUDES =[
{id: 'longitud',n: 'Longitud',cfg:{
unidades:[
{id: "nm",n: "Nanómetro",s: "nm",f: 1e-09},
{id: "um",n: "Micrómetro",s: "µm",f: 1e-06},
{id: "mm",n: "Milímetro",s: "mm",f: 0.001},
{id: "cm",n: "Centímetro",s: "cm",f: 0.01},
{id: "m",n: "Metro",s: "m",f: 1},
{id: "km",n: "Kilómetro",s: "km",f: 1000},
{id: "in",n: "Pulgada",s: "in",f: 0.0254},
{id: "ft",n: "Pie",s: "ft",f: 0.3048},
{id: "yd",n: "Yarda",s: "yd",f: 0.9144},
{id: "mi",n: "Milla",s: "mi",f: 1609.344},
{id: "nmi",n: "Milla náutica",s: "nmi",f: 1852},
{id: "al",n: "Año luz",s: "al",f: 9460730472580800}
],
de: "km",a: "mi",valor: 1
}},
{id: 'peso',n: 'Peso y masa',cfg:{
unidades:[
{id: "mg",n: "Miligramo",s: "mg",f: 1e-06},
{id: "g",n: "Gramo",s: "g",f: 0.001},
{id: "kg",n: "Kilogramo",s: "kg",f: 1},
{id: "t",n: "Tonelada",s: "t",f: 1000},
{id: "ct",n: "Quilate",s: "ct",f: 0.0002},
{id: "oz",n: "Onza",s: "oz",f: 0.028349523125},
{id: "lb",n: "Libra",s: "lb",f: 0.45359237},
{id: "st",n: "Stone",s: "st",f: 6.35029318}
],
de: "kg",a: "lb",valor: 1
}},
{id: 'volumen',n: 'Volumen',cfg:{
unidades:[
{id: "ml",n: "Mililitro",s: "ml",f: 0.001},
{id: "cl",n: "Centilitro",s: "cl",f: 0.01},
{id: "dl",n: "Decilitro",s: "dl",f: 0.1},
{id: "l",n: "Litro",s: "l",f: 1},
{id: "m3",n: "Metro cúbico",s: "m³",f: 1000},
{id: "cm3",n: "Centímetro cúbico",s: "cm³",f: 0.001},
{id: "galus",n: "Galón (EE. UU.)",s: "gal US",f: 3.785411784},
{id: "ctous",n: "Cuarto de galón (EE. UU.)",s: "qt US",f: 0.946352946},
{id: "pintus",n: "Pinta (EE. UU.)",s: "pt US",f: 0.473176473},
{id: "tazaus",n: "Taza (EE. UU.)",s: "taza US",f: 0.2365882365},
{id: "flozus",n: "Onza líquida (EE. UU.)",s: "fl oz US",f: 0.0295735295625},
{id: "tbsp",n: "Cucharada (EE. UU.)",s: "cda",f: 0.01478676478125},
{id: "tsp",n: "Cucharadita (EE. UU.)",s: "cdta",f: 0.00492892159375},
{id: "galuk",n: "Galón (Reino Unido)",s: "gal UK",f: 4.54609},
{id: "pintuk",n: "Pinta (Reino Unido)",s: "pt UK",f: 0.56826125}
],
de: "l",a: "galus",valor: 1
}},
{id: 'superficie',n: 'Superficie',cfg:{
unidades:[
{id: "mm2",n: "Milímetro cuadrado",s: "mm²",f: 1e-06},
{id: "cm2",n: "Centímetro cuadrado",s: "cm²",f: 0.0001},
{id: "m2",n: "Metro cuadrado",s: "m²",f: 1},
{id: "ha",n: "Hectárea",s: "ha",f: 10000},
{id: "km2",n: "Kilómetro cuadrado",s: "km²",f: 1000000.0},
{id: "in2",n: "Pulgada cuadrada",s: "in²",f: 0.00064516},
{id: "ft2",n: "Pie cuadrado",s: "ft²",f: 0.09290304},
{id: "yd2",n: "Yarda cuadrada",s: "yd²",f: 0.83612736},
{id: "ac",n: "Acre",s: "ac",f: 4046.8564224},
{id: "mi2",n: "Milla cuadrada",s: "mi²",f: 2589988.110336}
],
de: "ha",a: "ac",valor: 1
}},
{id: 'temperatura',n: 'Temperatura',cfg:{
unidades:[
{id: 'c',n: 'Grado Celsius',s: '°C',a: function(x){return x;},de: function(b){return b;}},
{id: 'f',n: 'Grado Fahrenheit',s: '°F',a: function(x){return(x - 32)* 5 / 9;},de: function(b){return b * 9 / 5 + 32;}},
{id: 'k',n: 'Kelvin',s: 'K',a: function(x){return x - 273.15;},de: function(b){return b + 273.15;}},
{id: 'r',n: 'Grado Rankine',s: '°R',a: function(x){return x * 5 / 9 - 273.15;},de: function(b){return(b + 273.15)* 9 / 5;}}
],
de: "c",a: "f",valor: 20,
valida: function(b){return b >= -273.15 - 1e-9;},
mensajeInvalido: 'Esa temperatura es inferior al cero absoluto (−273,15 °C, 0 K), que no se puede alcanzar.'
}},
{id: 'tiempo',n: 'Tiempo',cfg:{
unidades:[
{id: "us",n: "Microsegundo",s: "µs",f: 1e-06},
{id: "ms",n: "Milisegundo",s: "ms",f: 0.001},
{id: "s",n: "Segundo",s: "s",f: 1},
{id: "min",n: "Minuto",s: "min",f: 60},
{id: "h",n: "Hora",s: "h",f: 3600},
{id: "d",n: "Día",s: "d",f: 86400},
{id: "sem",n: "Semana",s: "sem",f: 604800},
{id: "mes",n: "Mes (medio)",s: "mes",f: 2629800},
{id: "anio",n: "Año (365,25 días)",s: "año",f: 31557600},
{id: "dec",n: "Década",s: "déc.",f: 315576000},
{id: "sig",n: "Siglo",s: "siglo",f: 3155760000}
],
de: "h",a: "min",valor: 1
}},
{id: 'velocidad',n: 'Velocidad',cfg:{
unidades:[
{id: "ms",n: "Metro por segundo",s: "m/s",f: 1},
{id: "kmh",n: "Kilómetro por hora",s: "km/h",f: 0.2777777777777778},
{id: "mph",n: "Milla por hora",s: "mph",f: 0.44704},
{id: "kn",n: "Nudo",s: "kn",f: 0.5144444444444445},
{id: "fts",n: "Pie por segundo",s: "ft/s",f: 0.3048},
{id: "mach",n: "Mach (al nivel del mar, 15 °C)",s: "Mach",f: 340.29},
{id: "c",n: "Velocidad de la luz",s: "c",f: 299792458}
],
de: "kmh",a: "mph",valor: 100
}},
{id: 'presion',n: 'Presión',cfg:{
unidades:[
{id: "pa",n: "Pascal",s: "Pa",f: 1},
{id: "hpa",n: "Hectopascal",s: "hPa",f: 100},
{id: "kpa",n: "Kilopascal",s: "kPa",f: 1000},
{id: "mpa",n: "Megapascal",s: "MPa",f: 1000000.0},
{id: "bar",n: "Bar",s: "bar",f: 100000.0},
{id: "mbar",n: "Milibar",s: "mbar",f: 100},
{id: "atm",n: "Atmósfera estándar",s: "atm",f: 101325},
{id: "psi",n: "Libra por pulgada cuadrada",s: "psi",f: 6894.757293168361},
{id: "mmhg",n: "Milímetro de mercurio",s: "mmHg",f: 133.322387415},
{id: "torr",n: "Torr",s: "Torr",f: 133.32236842105263},
{id: "kgcm2",n: "Kilogramo-fuerza por cm²",s: "kgf/cm²",f: 98066.5}
],
de: "bar",a: "psi",valor: 1
}},
{id: 'energia',n: 'Energía',cfg:{
unidades:[
{id: "j",n: "Julio",s: "J",f: 1},
{id: "kj",n: "Kilojulio",s: "kJ",f: 1000},
{id: "cal",n: "Caloría",s: "cal",f: 4.184},
{id: "kcal",n: "Kilocaloría",s: "kcal",f: 4184},
{id: "wh",n: "Vatio hora",s: "Wh",f: 3600},
{id: "kwh",n: "Kilovatio hora",s: "kWh",f: 3600000.0},
{id: "btu",n: "BTU",s: "BTU",f: 1055.05585262},
{id: "ftlb",n: "Pie-libra fuerza",s: "ft·lbf",f: 1.3558179483314003},
{id: "ev",n: "Electronvoltio",s: "eV",f: 1.602176634e-19}
],
de: "kcal",a: "kj",valor: 1
}},
{id: 'datos',n: 'Almacenamiento digital',cfg:{
unidades:[
{id: "bit",n: "Bit",s: "bit",f: 0.125},
{id: "byte",n: "Byte",s: "B",f: 1},
{id: "kb",n: "Kilobyte",s: "kB",f: 1000.0},
{id: "mb",n: "Megabyte",s: "MB",f: 1000000.0},
{id: "gb",n: "Gigabyte",s: "GB",f: 1000000000.0},
{id: "tb",n: "Terabyte",s: "TB",f: 1000000000000.0},
{id: "pb",n: "Petabyte",s: "PB",f: 1000000000000000.0},
{id: "kib",n: "Kibibyte",s: "KiB",f: 1024},
{id: "mib",n: "Mebibyte",s: "MiB",f: 1048576},
{id: "gib",n: "Gibibyte",s: "GiB",f: 1073741824},
{id: "tib",n: "Tebibyte",s: "TiB",f: 1099511627776},
{id: "kbit",n: "Kilobit",s: "kbit",f: 125},
{id: "mbit",n: "Megabit",s: "Mbit",f: 125000},
{id: "gbit",n: "Gigabit",s: "Gbit",f: 125000000}
],
de: "gb",a: "mb",valor: 1
}}
];
TH.alCargar(function(raiz){
var h = TH.h;
var porId ={};MAGNITUDES.forEach(function(m){porId[m.id]= m;});
var pedida = new URLSearchParams(window.location.search).get('magnitud');
var actual = porId[pedida]? pedida : 'longitud';
var caja = h('div',{class: 'cu-conversor'});
var botones = MAGNITUDES.map(function(m){
return h('button',{type: 'button',class: 'chip cu-magnitud','aria-pressed': m.id === actual ? 'true' : 'false','data-magnitud': m.id,
onclick: function(){elegir(m.id,true);}},m.n);
});
raiz.appendChild(h('div',{class: 'cu-magnitudes',role: 'group','aria-label': 'Magnitud'},botones));
raiz.appendChild(caja);
function elegir(id,desdeBoton){
actual = id;
botones.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-magnitud')=== id ? 'true' : 'false');});
TH.conversor(caja,porId[id].cfg);
if(desdeBoton && window.history && window.history.replaceState)window.history.replaceState(null,'','?magnitud=' + id);
}
elegir(actual,false);
});
})();
