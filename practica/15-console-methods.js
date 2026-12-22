// consola

// log

console.log("¡Hola, JavaScript!")

// error

console.error("Este es un mensaje de error.")
console.error("Error al conectarse a la base de datos: ", new Error(" Conexión fallida."))

// warn

console.warn("Este es un mensaje de advertencia.")

// info

console.info("Este es un mensaje de información adicional")

// table

let data = [
    ["Gadiel", 22],
    ["Sara", 20]
]

console.table(data)

data = [
    {name : "Gadiel", age : 22},
    {name : "Sara", age : 20}
]

console.table(data)

// group

console.group("Usuario:")
console.log("Nombre: Gadiel")
console.log("Edad: 22")
console.groupEnd()

// time

console.time("Tiempo de ejecución 1")

for (let i = 0; i < 10000; i++){

}

console.time("Tiempo de ejecución 2")

for (let i = 0; i < 10000; i++){

}

console.timeEnd("Tiempo de ejecución 1")

for (let i = 0; i < 10000; i++){

}

console.timeEnd("Tiempo de ejecución 2")

// assert 

let age = 17
console.assert(age >= 18, "El usuario debe ser mayor de edad")

// count 

console.count("Click")
console.count("Click")
console.count("Click")
console.countReset("Click")
console.count("Click")

// trace

function funcA() {
    funcB()
}

function funcB(){
    console.trace("Seguimiento de la ejecución")
}

funcA()

// clear

console.clear()