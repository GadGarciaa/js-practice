// 1. Crea un función que utilice error correctamente.

function division(a, b) {
    if (b === 0){
        console.error("No se puede dividir entre 0, amigo. :)")
        return
    }
    return a / b
}

let myDiv = division(49, 0)
console.log(myDiv)

// 2. Crea una función que utilice warn correctamente.

function contraseñaDebil(password){
    if (password.length <= 5){
        console.warn("Contraseña debil, considera cambiarla")
    }
    return "Contraseña correcta"
}

let myPass = contraseñaDebil("123")
console.log(myPass)

// 3. Crea una función que utilice info correctamente.

function edad (age){
    if (age <= 18){
        console.warn("No tiene la edad suficiente para pasar")
    } else {
        console.info("Es bienvenido, cuenta con la edad suficiente")
    }
   
}

edad(15)
edad(22)

// 4. Utiliza table.

let cursoMoureDev = [
    {nombre: "Python desde 0", lecciones: 17, terminado: true},
    {nombre: "Python intermedio", lecciones: 11, terminado: true},
    {nombre: "JavaScript desde 0", lecciones: 17, terminado: false},
]

console.table(cursoMoureDev)
console.table(cursoMoureDev, ["nombre", "terminado"])

// 5. Utiliza group.

console.group("Jugadores Real Madrid")

console.group("Delanteros: ")
console.log("Mbappe")
console.log("Yan Diomande")
console.groupEnd()

console.group("Medios: ")
console.log("Bellingham")
console.log("Arda Guller")
console.groupEnd()

console.groupEnd()

// 6. Utiliza time.

console.time("Tiempo de ejecución")

for (let i = 0; i < 10; i ++){
    console.log("Holaaaa")
}

console.timeEnd("Tiempo de ejecución")

// 7. Valida con assert si un número es positivo.

function numeroPositivo(num1){
    console.assert(num1 >= 0, "Numero negativo. :(")
}

numeroPositivo(-10)

// 8. Utiliza count.

console.count("Hola")
console.count("Hola")
console.count("Hola")
console.count("Hola")
console.countReset("Hola")
console.count("Hola")

// 9. Utiliza trace.

function funcA (){
    funcB()
}
function funcB(){
    funcC()
}
function funcC(){
    console.trace("Seguimiento de la ejecución")
}

funcA()

// 10. Utiliza clear.

console.clear()