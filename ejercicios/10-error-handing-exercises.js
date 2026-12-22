// 1. Captura una excepción utilizando try-catch.

let myObject

try {
    console.log(myObject.name)
} catch (error) {
    console.log("Se ha producido un error", error.message)
}

// 2. Captura una excepción utilizando try-catch y finally.

let myObject1

try {
    console.log(myObject1.name)
} catch (error) {
    console.log("Se ha producido un error", error.message)
} finally {
    console.log("Esto se ejecuta siempre")
}

// 3. Lanza una excepción genérica.

function dividirEntre0 (num1, num2){
    if (num2 === 0){
        throw new Error("No se puede dividir entre 0")
    }
    return num1 / num2
}

try {
    console.log(dividirEntre0(77, 3))
    console.log(dividirEntre0(77, 0))
} catch (error){
    console.log(error.message)
}

// 4. Crea una excepción personalizada.

class DivisionEntre0 extends Error {
    constructor(message){
        super(message)
        this.name = "DivisionError"
    }
}

// 5. Lanza una excepción personalizada.

function div (num1, num2){
    if (num2 === 0){
        throw new DivisionEntre0 ("No es posible ejecutar esta division ya que no se puede dividir entre 0")
    }
    return num1 / num2
}

try {
    // console.log(dividirEntre0(77, 3))
    console.log(div(77, 0))
} catch (error){
    console.log(error.message)
    console.log(error.name)
}

// 6. Lanza varias excepciones según una lógica definida.

function validarEdad (age){
    if (typeof age !== "number"){
        throw new Error("su edad debe ser un numero por favor")
    }
    if (age <= 0){
        throw new Error("Su edad debe ser positiva y mayor a 0")
    }
    if (age < 18){
        throw new Error("Debe ser mayor a 18 años")
    }
    if (age >= 18){
        return "Su edad es perfecta"
    }
}

try {
    // console.log(validarEdad("18"))
    // console.log(validarEdad(0))
    console.log(validarEdad(16))
    // console.log(validarEdad(18))
} catch (error){
    console.log(error.message)
} 
// 7. Captura varias excepciones en un mismo try-catch.

try {
    // console.log(div(10, 0))
    console.log(myObject1.name)
} catch (error){
    if (error instanceof DivisionEntre0){
        console.log("Error de dividision: ", error.message)
    } else if (error instanceof TypeError) {
        console.log("Error de tipo de ", error.message)
    } else {
        console.log("cualquier otro error: ", error.message)
    }
}

// 8. Crea un bucle que intente transformar a float cada valor y capture y muestre los errores.

let valores = ["1.5", "hola", "3", "abc", "7.25"]

for (let valor of valores){
    try {
        let numero = parseFloat(valor)
        if (isNaN(numero)){
            throw new Error(`"${valor}" no es un número`)
        }
        console.log(numero)
    } catch (error) {
        console.log(error.message)
    }
}

// 9. Crea una función que verifique si un objeto tiene una propiedad específica y lance una excepción personalizada.

let jugador = {
    nombre: "Kylian Mbappé",
    dorsal: 9,
    equipo: "Real Madrid"
}

class ErrorPropiedadInexistente extends Error {
    constructor(message){
        super(message)
        this.name = "ERROR_PROP_INEXISTENTE"
    }
}

function verificarPropiedad(object, propiedad){
    if (!(propiedad in object)){
        throw new ErrorPropiedadInexistente(`La propiedad "${propiedad}" no existe.`)
    }
    return `La propiedad "${propiedad}" si existe.`

}

try {
    let jugadorFutbol = verificarPropiedad(jugador, "nombre")
    console.log(jugadorFutbol)
} catch (error){
    console.log(error.message)
    console.log(error.name)
}

// 10. Crea una función que realice reintentos en caso de error hasta un máximo de 10.

function conectar() {
    if (Math.random() < 0.7) { 
        throw new Error("Falló la conexión")
    }
    return "¡Conectado!"
}

for (let i = 0; i < 10; i++){
    try {
        let pruebaConexion = conectar()
        console.log(pruebaConexion)
        break
    } catch (error){
        console.log(error.message)
    }
}