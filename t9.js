// T9
let palabra = prompt("ingrese una palabra:");
let vocal = "";

for (let i = 0; i < palabra.length; i++){
let letra = palabra.charAt(i);
if (letra === 'a' || letra === 'e' || letra === 'i' || letra === 'o' || letra === 'u')
    vocal += letra;
document.write(vocal);
}