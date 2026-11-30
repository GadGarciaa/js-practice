// array

// declaración

let myArray = []
let myArray2 = new Array()

console.log(myArray)
console.log(myArray2)

// Inicialización

myArray = [3]
myArray2 = new Array(3)

console.log(myArray)
console.log(myArray2)

myArray = [1, 2, 3, 4]
myArray2 = new Array(1, 2, 3, 4)

console.log(myArray)
console.log(myArray2)

myArray = ["Gadiel", "Garcia", "Gadi", 22, true]
myArray2 = new Array("Gadiel", "Garcia", "Gadi", 22, true)

console.log(myArray)
console.log(myArray2)

myArray2 = new Array(3)
myArray2[2] = "Gadiel"
// myArray2[0] = "Garcia"
myArray2[1] = "Gadi"
myArray2[4] = "Gadi"

console.log(myArray2)

myArray = []
myArray[2] = "Gadiel"
// myArray[0] = "Garcia"
myArray[1] = "Gadi"

console.log(myArray)

// métodos comunes

myArray = []

// push y popo

myArray.push("Gadiel")
myArray.push("Garcia")
myArray.push("Gadi")
myArray.push(22)

console.log(myArray)

console.log(myArray.pop()) // elimina el ultimo elemento y lo devuelve
myArray.pop()

console.log(myArray)

//shift y unshift

console.log(myArray.shift())
console.log(myArray)

myArray.unshift("Gadiel", "Gadi")
console.log(myArray)

// length

console.log(myArray.length)

// clear

// myArray = []
myArray.length = 0 // alternativa
console.log(myArray)

// slice

myArray = ["Gadiel", "Garcia", "Gadi", 22, true]

let myNewArray = myArray.slice(1, 3)

console.log(myArray)
console.log(myNewArray)

// splice

myArray.splice(1, 3)
console.log(myArray)

myArray = ["Gadiel", "Garcia", "Gadi", 22, true]

myArray.splice(1, 2, "Nueva entrada")
console.log(myArray)