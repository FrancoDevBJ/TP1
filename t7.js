// T7

let num1 = +prompt("Ingrese el primer número:");
let num2 = +prompt("Ingrese el segundo número:");
let num3 = +prompt("Ingrese el tercer número:");

if (num1 > num2 && num1 > num3) {
    document.write(`El ` + num1 + ` es el numero más grande.`);
} else if (num2 > num1 && num2 > num3) {
    document.write(`El ` + num2 + ` es el numero más grande.`);
} else {
    document.write(`El ` + num3 + ` es el numero más grande.`);
}


