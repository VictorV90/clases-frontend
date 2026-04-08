
//función saludar usuario 
function saludar() {

    let nombre = document.getElementById("nombre").value;

    if (nombre === ""){
        document.getElementById("mensaje").innerText = "Hola profesor";
    }else{
        document.getElementById("mensaje").innerText = "Hola " +" "+ nombre;
        console.log(nombre)
    } 

}

//función cambiar color caja 
function cambiarColor(){
    
    let caja = document.getElementById("caja");
    caja.style.backgroundColor = "red";
}


//función mostrar hora actual
function mostrarHora(){
    
    let ahora = new Date();
    document.getElementById("hora").innerText = ahora.toLocaleTimeString();
}


//función ocultar caja
function ocultarCaja(){
    document.getElementById("caja").style.display = "none";
}


//función mostrar caja
function mostrarCaja(){
    document.getElementById("caja").style.display = "block";
}

//función color aleatorio
function colorAleatorio(){
    let colores = ["red", "green", "black", "blue", "yellow", "purple"]
    let numero = Math.floor(Math.random() * colores.length)

    document.getElementById("caja").style.backgroundColor = colores[numero];

}


// Imprimir por consola. FLAG

//let edad = 18;
//if (edad >= 18){
//    console.log("Puede ingresar");
//}else{
//   console.log("No puede ingresar")
//}


let numero = 10;

if (numero == 10){
    console.log ("entre al ==");
}

if (numero === 10){
    console.log ("entre al ===");
}

