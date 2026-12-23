// imporatcion de modulos

import { add, PI, name, Circle } from "./16-export-modules.js";

import defaultImport from "./16-export-modules.js";

// funciones

console.log(add(20, 10))

// propiedades

console.log(PI)
console.log(name)

//clases

let circle = new Circle(10)
console.log(circle.radius)
console.log(circle.area().toFixed(2))
console.log(circle.perimeter().toFixed(2))

// importacion por defecto

console.log(substract(20, 10))

// let myClass = new resta()
// myClass.func()

// proyecto modular

// import { MyImport } from "./directory/file.js"
