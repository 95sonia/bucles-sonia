// 1 - Suma del 1 al 100

let sumatorio = 0  //creo una variable igual a 0 para poder sumar el resto de numeros 

for (let i = 1; i <= 100; i++) {
    sumatorio += i;
}
console.log("La suma de los números es", sumatorio);


// 2 - Imprimir números pares del 1 al 50 (inclusive). Número par si resto de dividir por 2 es 0.

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// 3 - Tabla de multiplicar: Pide al usuario un número mediante prompt(). Imprime su tabla de multiplicar del 1 al 10.

let num = prompt("Escribe un número");

for (let i = 1; i <= 10; i++) {
    console.log(num, "x", i, "=", num * i);
}


// 4 - Cuenta regresiva. Imprime una cuenta regresiva desde 10 hasta 1. Cada número debe mostrarse en una línea diferente en la consola.

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


/* 5 - Factorial de un número. Pide al usuario un número mediante prompt() y calcula su factorial. n! = (n-1)*(n-2).....*1 
-----------------NO ME SALE-------------------
 */

let numero = prompt("Escribe un número para obtener su factorial");

for (let i = num - 1; i >= 1; i--) {
    let factorial = (numero *= i);
    console.log("El factorial de", numero, "es", factorial);
}







