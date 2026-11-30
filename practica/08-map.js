// Map

// declaración

let myMap = new Map()

console.log(myMap)

// inicializacion

myMap = new Map([
    ["name", "Gadiel"],
    ["email", "gegg1704@gmail.com"],
    ["age", 22]
])

console.log(myMap)

// métodos y propiedades

// set 

myMap.set("alias","Gadi")
myMap.set("name","Gadiel Emiliano")

console.log(myMap)

// get

console.log(myMap.get("name"))
console.log(myMap.get("surname"))

// has

console.log(myMap.has("surname"))
console.log(myMap.has("age"))

// delete

myMap.delete("email")

console.log(myMap)

// keys, values y entries

console.log(myMap.keys())
console.log(myMap.values())
console.log(myMap.entries())

// size

console.log(myMap.size)

// clear

myMap.clear()

console.log(myMap)
