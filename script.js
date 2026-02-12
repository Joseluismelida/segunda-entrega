6// const fila = ["Ana", "Juan", "Pedro"];
// fila.push("Lucia");
// fila.unshift("Roberto");
// fila.shift();
// fila.pop();

// console.log(fila)

// let colores=["rojo","verde", "azul", "amarillo"];
// console.log(colores[1]);
// colores.pop();
// colores.push("naranja");

// console.log(colores)

// let alumnos = ["Carlos", "Maria", "Pedro", "Ana", "Roberto", "Lucia"];
// console.log(alumnos.indexOf("Ana"))

// let losPrimerosTres= alumnos.slice(0,3);

// console.log(losPrimerosTres.includes("Juan"))


// let puntajes = [10, 50, 8, 120, 30];

// console.log(puntajes.sort())

// let letras = ["a", "b", "c", "d"];

// letras.reverse();
// console.log(letras)

// console.log(letras.join());

// class autos {
//     constructor(marca, modelo, anio) {
//         this.marca = marca;
//         this.modelo = modelo;
//         this.anio = anio;
//                                      }
//    detalles(){
//    console.log("este auto es marca" + this.marca + this.modelo + "y es del año" + this.anio);

//              }
// }
// const auto1=new autos("ranger","clasico", 2015);

// console.log(auto1);
// auto1.detalles()

//localStorage
// const persona={
//     nombre:"jose",
//     apellido:"melida",
//     edad:27,
// }


// localStorage.setItem("persona",JSON.stringify(persona))

// const devolver= JSON.parse(localStorage.getItem("persona"));
// console.log(devolver);


// const productos =[
//     {id:1, prenda:"remera", precio:2000},
//     {id:2, prenda:"gorra", precio:3000},
//     {id:3, prenda:"pantalon", precio:4000}
// ]

//reduce
// let preciosTotal=productos.reduce((cc,prod)=> cc + prod.precio,0);
// console.log(preciosTotal);

//map
// const arrayNuevo=productos.map((prod)=>{
//     return{
//         ...prod,
//         precio:prod.precio +2000
//     }
// }
// )

// console.log(arrayNuevo);
////////////////////////////////////dom/////////////////////////////////////////////////////
//getElementById

// let div = document.getElementById("div");

// console.log(div);
// console.log(div.innerHTML);
// console.log(div.innerText);


// const habitaciones = [
//     { id: 1, nombre: "Simple", precio: 10000 },
//     { id: 2, nombre: "Doble", precio: 15000 },
//     { id: 3, nombre: "Triple", precio: 25000 }
// ];

// // 1. Referencias al DOM
// const selectHab = document.getElementById("selectHabitacion");
// const btnReservar = document.getElementById("btnReservar");
// const resultado = document.getElementById("resultado");

// // 2. Función para cargar el select dinámicamente
// function cargarOpciones() {
//     habitaciones.forEach(hab => {
//         const option = document.createElement("option");
//         option.value = hab.id;
//         option.innerText = `${hab.nombre} ($${hab.precio})`;
//         selectHab.appendChild(option);
//     });
// }

// // 3. Función principal de lógica
// function realizarReserva() {
//     const nombre = document.getElementById("nombreCliente").value;
//     const edad = parseInt(document.getElementById("edadCliente").value);
//     const idHab = parseInt(selectHab.value);
//     const noches = parseInt(document.getElementById("cantidadNoches").value);

//     // Validaciones (Lo que antes eran alerts, ahora son mensajes en el HTML)
//     if (!nombre || isNaN(edad) || isNaN(idHab) || isNaN(noches)) {
//         resultado.innerText = "Por favor, completa todos los campos.";
//         return;
//     }

//     if (edad < 18) {
//         resultado.innerText = "Debes ser mayor de edad.";
//         return;
//     }

//     const habSeleccionada = habitaciones.find(h => h.id === idHab);
//     const total = habSeleccionada.precio * noches;

//     // Mostrar resultado en el DOM
//     resultado.innerText = `Gracias ${nombre}. Total: $${total}`;

//     // 4. Guardar en LocalStorage (Solo si todo salió bien)
//     const reserva = {
//         cliente: nombre,
//         habitacion: habSeleccionada.nombre,
//         total: total,
//         noches: noches
//     };
//     localStorage.setItem("ultimaReserva", JSON.stringify(reserva));
// }

// // Eventos
// document.addEventListener("DOMContentLoaded", cargarOpciones);
// btnReservar.addEventListener("click", realizarReserva);

let habitaciones =[];

const selectHab = document.getElementById("selectHabitacion");
const btnReservar = document.getElementById("btnReservar");
const resultado = document.getElementById("resultado");


function cargarOpciones() {
    fetch("data.json")
    .then(convertirAJson=>{
        return convertirAJson.json();
    })
    .then(data=>{
    habitaciones = data;

    habitaciones.forEach(hab => {
        const option = document.createElement("option");
        option.value = hab.id;
        option.innerText = `${hab.nombre} ($${hab.precio})`;
        selectHab.appendChild(option);
    });
})
.catch(error => {
        Swal.fire({
        icon: 'warning',
        title: 'Error de conexión',
        text: 'No pudimos cargar los precios de las habitaciones. Por favor, recarga la página.',
        confirmButtonText: 'Entendido'
    });
        });
        }


function realizarReserva() {
    const nombre = document.getElementById("nombreCliente").value;
    const edad = parseInt(document.getElementById("edadCliente").value);
    const idHab = parseInt(selectHab.value);
    const noches = parseInt(document.getElementById("cantidadNoches").value);


    if (!nombre || isNaN(edad) || isNaN(idHab) || isNaN(noches)) {
        Swal.fire({
    icon: 'warning',
    title: 'Campos incompletos',
    text: 'Por favor, completa todos los datos para continuar con la reserva.',
    confirmButtonColor: '#70d1e8'
    });return;
    
    }

    if (edad < 18) {
        Swal.fire({
    icon: 'info',
    title: 'Aviso importante',
    text: 'Lo sentimos, las reservas solo están permitidas para personas mayores de 18 años.',
});
        return;
    }

    if (noches <= 0) {
    Swal.fire({
        icon: 'warning',
        title: 'Cantidad inválida',
        text: 'Por favor, ingresa al menos 1 noche para su hospedaje.',
        confirmButtonColor: '#70d1e8'
    });
    return;
}

    const habSeleccionada = habitaciones.find(h => h.id === idHab);
    const total = habSeleccionada.precio * noches;


    Swal.fire({
    title: '¡Reserva Exitosa!',
    text: `Hola ${nombre}, reservaste una habitación ${habSeleccionada.nombre} por $${total}`,
    icon: 'success',
    confirmButtonText: 'Aceptar',
    background: '#fff',
    confirmButtonColor: '#70d1e8' 
    });


    const reserva = {
        cliente: nombre,
        habitacion: habSeleccionada.nombre,
        total: total,
        noches: noches
    };
    localStorage.setItem("ultimaReserva", JSON.stringify(reserva));
}


document.addEventListener("DOMContentLoaded", cargarOpciones);
btnReservar.addEventListener("click", realizarReserva);
