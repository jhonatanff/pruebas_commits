//importraciones 

import { result } from "./modulo";




// variables de texto 
let libro: string = "El Quijote";
console.log(libro);

// variables de numero con array
let numero: number [] = [1, 2, 3, 4, 5];
console.log(numero);

//constantes 
const pi: number = 3.1416;;
console.log(pi);

let numero_uno: number = 10;
let numero_dos: number = 20;

console.log(numero_uno + numero_dos);

console.log(true && true); // verdadero
console.log(true && false); // falso 
console.log(false && true); // falso
console.log(false && false); // falso


//condicionales 
let autorizado = true 

if(autorizado){
    console.log("Acceso concedido");
}else{
    console.log("Acceso denegado");
}


//manejo del switch
type opciones = 'rojo' | 'verde' | 'azul'; 
const color: string = 'rojo';
switch(<opciones>color){
    case 'rojo':
        console.log('El color es rojo');
        break;
    case 'verde':
        console.log('El color es verde');
        break; 
    default: 
        console.log('Color no reconocido');
}


//funciones 

function sumar(primero: number, segundoo: number): number{
    return primero + segundoo;
}

let resultado = sumar(5, 10); // 15

// bucles 

let animales: string[] = ['perro', 'gato', 'conejo'];
for(let animal of animales){
    console.log(animal);
}

var entero: number = 1
let  emergencia: number = 5
while(entero <= emergencia){
    console.log(entero);
    entero++;
}

//programacion orientada a objetos 
interface Lang{
    nombre: string;
    año?: number;
    descripcion: Function;
}

let javascript: Lang = {
    nombre: 'Jhonatan',
    año: 1999,
    descripcion: function(){
        console.log(`${this.nombre} es un lenguaje de programación creado en el año ${this.año}`);
    } 
}
javascript.descripcion();


let moto: Lang = {
    nombre: 'Yamaha',
    descripcion: function(){
        console.log(`${this.nombre} es una marca de motocicletas`);
    }
}

moto.descripcion();

//CLASES

interface Lang {
    nombre: string;
    año?: number;
    descripcion: Function;
}

class Lenguaje implements Lang {
    nombre: string;
    año: number;
    constructor(nombre: string, año: number){
        this.nombre = nombre;
        this.año = año;
    }
    descripcion(){
        console.log(`${this.nombre} es un lenguaje de programación creado en el año ${this.año}`);
    }

}

let html = new Lenguaje('HTML', 1993);
html.descripcion();

let css = new Lenguaje('CSS', 1996);
css.descripcion();

let python = new Lenguaje('Python', 1991);
python.descripcion();