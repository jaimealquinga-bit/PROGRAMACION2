//PROGRAMACION WEB PARA CIENCIA DE DATOS
//DADO DOS NUMEROS, DETERMINAR CUAL ES EL MAYOR Y CUAL ES EL MENOR
const readline = require('readline'); //readline permite leer datos en consola Node,js
const rl = readline.createInterface({ //crea interfaz
    input: process.stdin,
    output: process.stdout
});
  rl.question("Ingrese el primer número: ", function(numero1) {//solicita 1er numero
    rl.question("Ingrese el segundo número: ", function(numero2) { //solicita 2do numero
        numero1 = parseInt(numero1);//convierte a numeros enteros
        numero2 = parseInt(numero2);//convierte a numeros enteros
        
        if (isNaN(numero1) || isNaN(numero2)) { //verifica que si algun valor no es numero valido
            console.log("Ingrese algun numero válido.");

         } else {
            if (numero1 > numero2) {
                console.log("El numero mayor es:" + numero1);// permite ingresar un numero
                console.log("El número menor es:" + numero2);

            } else if (numero2 > numero1){
                console.log("El número mayor es:" + numero2);// se muestra el numero mayor
                console.log("El número menor es:" + numero1);// se muestra el numero menor

            } else {
                console.log("Los dos numeros ingresados son iguales:" + numero1);//se muestra el valor si son iguales
            }
        }
        rl.close();//este codigo permite finalizar el programa
    });
});