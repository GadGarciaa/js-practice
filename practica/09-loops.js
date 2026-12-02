// loops o bucles

// for

for (let i = 0; i < 5; i++ ){
    console.log(`Hola ${i}`)
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8]

for (let i = 0; i < numbers.length; i++ ){
    console.log(`Elemento: ${numbers[i]}`)
}

// while 

let i = 0
while (i < 5){
    console.log(`Hola ${i}`)
    i++
}

// bucle infinito
// while(true){

// }

// do while

i = 6
do{
    console.log(`Hello ${i}`)
    i++
} while (i < 5)

// for of

let myArray = [1, 2, 3, 4]

let mySet = new Set(["Gadiel", "Garcia", "Gadi", 22, true, "gegg1704©mail.com"])

let myMap = new Map([
    ["name", "Gadiel"],
    ["email", "gegg1704@gmail.com"],
    ["age", 22]
])

let myString = "¡Hola, JavaScript!"

for(let valor of myArray){
    console.log(valor)
}

for(let valor of mySet){
    console.log(valor)
}

for(let valor of myMap){
    console.log(valor)
}

for(let valor of myString){
    console.log(valor)
}

// buenas practicas

// break y continue

for (let i = 0; i < 10; i++ ){
    if(i == 5){
        continue
    } else if (i == 7){
        break
    }
    console.log(`Elemento: ${i}`)
}