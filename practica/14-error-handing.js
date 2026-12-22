// excepción

// produce una excepción
let myObject
// console.log(myObject.name)

// captura de errores

// try-catch

try{
    // código que intenta ejecutar
    console.log(myObject.name)
    console.log("Finaliza la ejecucion sin errores")
}catch{
    // bloque de error
    console.log("Se ha producido un error")
}

// capturar el error

try{
    console.log(myObject.name)
}catch (error){
    console.log("Se ha producido un error", error.message)
}

// finally

try{
    console.log(myObject.name)
}catch (error){
    console.log("Se ha producido un error", error.message)
}finally{
    console.log("Este codigo se ejecuta siempre")
}

// no esta soportado
// try{
//     console.log(myObject.name)
// }finally{
//     console.log("Este codigo se ejecuta siempre")
// }

// lanzamiento de errores

//thwow

// throw new Error("Se ha producido un error")

function suma(a, b){
    if (typeof a !== "number" || typeof b !== "number"){
        throw new Error("Esta operacion solo suma numeros")
    }
    if (!Number.isInteger(a) || !Number.isInteger(b) ){
        throw new Error("Esta operacion solo suma enteros")
    }
    if (a == 0 || b == 0){
        throw new SumZeroIntegerError("Se esta intentando sumar ceros", a, b)
    }
    return a + b
}

try{
    console.log(suma(5, 10))
    // console.log(suma("5aa", 10))
} catch (error){
    console.log("Se ha producido un error", error.message)
}

// capturar varios tipos de errores

try {
    // console.log(suma(5.5, 10))
    console.log(suma("5aa", 10))
} catch (error) {
    if ((error instanceof TypeError)){
        console.log("Se ha producido un error de tipo: ", error.message)
    } else if (error instanceof Error){
        console.log("Se ha producido un error: ", error.message)
    }   
}

// crear excepciones personalizadas

class SumZeroIntegerError extends Error{
    constructor(message, a, b){
        super(message)
        this.a = a
        this.b = b
    }

    printNumbers() {
        console.log(this.a + " + " + this.b)
    }
}

try {
    console.log(suma(0, 10))
} catch (error) {
    console.log("Se ha producido un error personalizado: ", error.message)
    error.printNumbers()
}