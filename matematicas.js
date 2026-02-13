console.log("Hola, este es el sistema matematico inicial");


let opcion = prompt("Ingrese 1 para sumar \n Ingrese 2 para multiplicar");
if (opcion == 1) {
    let numero1 = parseFloat(prompt("Ingrese el primer numero"));
    let numero2 = parseFloat(prompt("Ingrese el segundo numero"));
    let resultado = numero1 + numero2;
    let respuesta = alert("El resultado de la suma es: " + resultado);    
}
else if (opcion == 2) {
    let numero1 = parseFloat(prompt("Ingrese el primer numero"));
    let numero2 = parseFloat(prompt("Ingrese el segundo numero"));
    let resultado = numero1 * numero2;
    let respuesta = alert("El resultado de la multiplicacion es: " + resultado);    

    
}   



