// funciones

// simple

function myFunc() {
    console.log("Hola, función");
}

for(let i = 0; i < 5; i++){
    myFunc()
}

// con parámetros

function myFuncWithParams (name) {
    console.log(`Hola, ${name}`)
}

myFuncWithParams("Gadiel")
myFuncWithParams("Gadiel Emiliano")

// funciones anonimas

const myFunc2 = function (name){
    console.log(`Hola, ${name}`)
}

myFunc2("Emiliano García")

// arrow functions

const myFunc3 = (name) => {
    console.log(`Hola, ${name}`)
}

const myFunc4 = (name) => console.log(`Hola, ${name}`)

myFunc3("Gadiel González")
myFunc4("Cristiano Ronaldo")

// parámetros

function sum (a, b){
    console.log(a + b)
}

sum(10, 10)

function defaultSum (a = 0, b = 0){
    console.log(a + b)
}

defaultSum(0)
defaultSum(10)
defaultSum(10, 5)
defaultSum(b = 8)

// retorno de valores

function mult (a, b){
    resultado = a * b
    return resultado
}

let myMult= mult(5, 10)
console.log(myMult)

// funciones anidadas

function extern(a, b){
    console.log("función externa")
    function intern(a, b){
        return a + b
    }
    return intern(a, b)
}

console.log(extern(10, 9))
// intern() esto es un error: fuera del scope

// funciones de orden superior

function applyFunc (func, param){
    func(param)
}

applyFunc(myFunc4, "Funcion de orden superior")

// forEach

let myArray = [1, 2, 3, 4]

// let mySet = new Set(["Gadiel", "Garcia", "Gadi", 22, true, "gegg1704©mail.com"])

// let myMap = new Map([
//     ["name", "Gadiel"],
//     ["email", "gegg1704@gmail.com"],
//     ["age", 22]
// ])

myArray.forEach (function (value) {
    console.log(value)
})

myArray.forEach((value, i) => console.log(value, i))

// mySet.forEach((value) => console.log(value))

// myMap.forEach((value) => console.log(value))