// T11
/* let numero = Number(prompt('numero:'));
switch (true) {
    case (numero % 2 == 0, numero % 3 == 0, numero % 5 == 0, numero % 7 == 0):
        console.log('El ' + numero + ' es divisible por 2, 3, 5 y 7');
        break;
    case (numero % 2 == 0, numero % 5 == 0):
        console.log('El ' + numero + ' es divisible por 2 y por 5');
        break;
    default:
        console.log('El ' + numero + ' no es divisible por 2, 3, 5 ni 7');
} */

let numero = Number(prompt('numero:'));
let divisores = [];

if (numero % 2 == 0) {
    divisores.push(2);
}
if (numero % 3 == 0) {
    divisores.push(3);
}
if (numero % 5 == 0) {
    divisores.push(5);
}
if (numero % 7 == 0) {
    divisores.push(7);
}

if (divisores.length > 0) {
    console.log('El ' + numero + ' es divisible por: ' + divisores.join(' y por '));
}else {
    console.log('El ' + numero + ' no es divisible por 2, 3, 5 ni 7');
}