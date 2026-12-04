// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios.

// 1. Crea un bucle que imprima los números del 1 al 20.

for (let i = 1; i <= 20; i++){
    console.log(i)
}

// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado.

let total = 0
for (let i = 1; i <= 100; i ++ ){
   total += i
}
console.log(total)

// 3. Crea un bucle que imprima todos los números pares entre 1 y 50.

for (let i = 1; i <= 50; i ++){
   if (i % 2 === 0){
    console.log(i)
   }
}

let i = 1
while (i <= 50){
    if (i % 2 === 0){
        console.log(i)
    }
    i++
}

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola.

let names = ["Gadiel", "Emiliano", "Sara", "Hefziba", "Gaby"]

for (let name of names){
    console.log(name)
}

// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto.

let myString = "Ana y Oscar"
let vocales = 0

for (let letra of myString.toLowerCase()){
    if  (letra === "a" ||letra === "e" || letra === "i" || letra === "o" || letra === "u"){
        vocales++
    }
}
console.log(vocales)

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto.

let numbers = [2, 3, 4, 5]
let resultado = 1

for (let number of numbers){
   resultado *= number
}
console.log(resultado)

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5.

for (let i = 1; i <= 10; i++){
    console.log(`5 x ${i} = ${5 * i}`)
}

// 8. Usa un bucle para invertir una cadena de texto.

let cadena = "Hola Java"
let cadenaInvertida = ""

for (let i = cadena.length -1; i >= 0; i --){
    cadenaInvertida += cadena[i]
}
console.log(cadenaInvertida)

let cadenaInvertida2 = ""
for (let letra of cadena){
    cadenaInvertida2 = letra + cadenaInvertida2
}
console.log(cadenaInvertida2)

// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci.

let a = 0
let b = 1

for (let i = 0; i < 10; i++){
    console.log(a)
    let siguiente = a + b
    a = b
    b = siguiente
}


// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10.

let numbersArray = [5, 12, 8, 20, 3, 15]
let numbers10 = []

for (let number of numbersArray){
    if (number > 10){
        numbers10.push(number)
    }
}
console.log(numbers10)

// Contar letras de un nombre. Dado "Gadiel", construye un string nuevo con cada letra separada por guiones: "G-a-d-i-e-l". 
// Practica armar un string letra por letra. Ojo con el guion del final.

let name = "Gadiel"
let resultado1 = ""

for (let letra of name){
    resultado1 += letra + "-"
}
let resultado2 = resultado1.slice(0, -1)
console.log(resultado2)

// Pares a un array nuevo. Dado [3, 8, 15, 22, 7, 10], 
// crea un array nuevo solo con los pares: [8, 22, 10]. Mezcla tu ejercicio 3 (pares) con el 10 (push).

let numbersArray1 = [3, 8, 15, 22, 7, 10]
let pares = []

for (let number of numbersArray1){
    if (number % 2 === 0){
        pares.push(number)
    }
}
console.log(pares)

// Mayor de un array. Dado [4, 19, 7, 25, 12],
// encuentra el número más grande SIN usar Math.max. Debe dar 25.

let numbers1 = [4, 19, 7, 25, 12]
let max = numbers1[0]

for (let number of numbers1){
    if (number > max){
        max = number
    }
}
console.log(max)

let numbers2 = [4, 19, 7, 25, 12]
let max1 = numbers2[0]

i = 1
while (i < numbers2.length){
    if (numbers2[i] > max1){
        max1 = numbers2[i]
    }
    i++
}
console.log(max1)

//

let x = 0
let y = 1

for (i = 0; i < 10; i++){
    console.log(x)
    let next = x + y
    x = y
    y = next
}

let semanas = 0
let ahorros = 0

while (ahorros < 1000){
    ahorros += 150
    semanas++
}
console.log(semanas)

// Extra 5. Dado el array [20, 15, 30, 10, 25],
// suma los números EN ORDEN hasta que el total pase de 50.
// Imprime cuántos números tuviste que sumar y cuál fue el total.
// Debe dar: 3 números, total 65.

let arrayEjercicio5 = [20, 15, 30, 10, 25]
let sumaNumero = 0
let indice = 0

while (sumaNumero < 50){
    sumaNumero += arrayEjercicio5[indice]
    indice++
}
console.log(sumaNumero, indice)

let frutas = ["manzana", "pera", "uva"]

for (let i = 0; i < frutas.length; i++ ){
    console.log(`Casillero ${i}: ${frutas[i]}`)
}

let num = [10, 20, 30]
let sum = 0
let sumLlaves = 0

for (let j = 0; j < num.length; j++){
    sum += num[j]
    sumLlaves += j

}
console.log(sum, sumLlaves )

// Extra 6. Dado ["rojo", "verde", "azul", "verde"],
// imprime EN QUÉ POSICIÓN está cada "verde".
// Debe imprimir: 1 y 3

let colores = ["rojo", "verde", "azul", "verde"]


for (let i = 0; i < colores.length; i ++){
    if (colores[i] === "verde"){
        console.log(i)
    }
}

// Extra 7. Dado [4, 19, 7, 25, 12],
// encuentra el número MAYOR y también EN QUÉ POSICIÓN está.
// Debe imprimir: "El mayor es 25 y está en la posición 3"

let num1 = [4, 19, 7, 25, 12]
let numMax = num1[0]
let numVar = 0

for (let i = 0; i < num1.length; i++){
    let number = num1[i]
    if (number > numMax){
        numMax = number
        numVar = i
    }
}
console.log(`El número mayor es: ${numMax} y esta en la posición ${numVar}`)