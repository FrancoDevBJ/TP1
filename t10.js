// T10

let numero = Number(prompt('numero:'));

switch (true) {
    case (numero % 2 == 0 ):
        console.log('El ' + numero + ' es divisible por 2');
        break;
    case (numero % 3 == 0 ):
        console.log('El ' + numero + ' es divisible por 3');
        break;
    case (numero % 5 == 0 ):
        console.log('El ' + numero + ' es divisible por 5');
        break;
    case (numero % 7 == 0 ):
        console.log('El ' + numero + ' es divisible por 7');
        break;
    default:
        console.log('El ' + numero + ' no es divisible por ninguno de los números');
}