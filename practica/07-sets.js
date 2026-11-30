// set

// declaración

let mySet = new Set()
let mySet2 = {} // NO es un set

console.log(mySet)

// inicialización

mySet = new Set(["Gadiel", "Garcia", "Gadi", 22, true, "gegg1704©mail.com"])

console.log(mySet)

// métodos comunes

// add y delete

mySet.add("Hola este es un set")

console.log(mySet)

mySet.delete("Hola este es un set")

console.log(mySet)

console.log(mySet.delete("Gadiel"))
console.log(mySet.delete(4))

console.log(mySet)

// has

console.log(mySet.has("Garcia"))
console.log(mySet.has("Gadiel"))

// size

console.log(mySet.size)

// Convertir un set a un array

let myArray = Array.from(mySet)
console.log(myArray)

// convertir un array a set

mySet = new Set(myArray)
console.log(mySet)

//

mySet.add("gegg1704©mail.com")
mySet.add("gegg1704©mail.com")
mySet.add("gegg1704©mail.com")
mySet.add("Gegg1704©mail.com")
console.log(mySet)