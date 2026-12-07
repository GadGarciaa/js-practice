// objects

// sintaxis

let person = {
    name: "Gadiel",
    age: 22,
    alias: "Gadi"
}

// acceso a propiedades

// notacion punto
console.log(person.name)

// notacion de corchetes
console.log(person["name"])

// modificacion de propiedades

person.name = "Emiliano García"
console.log(person.name)

console.log(typeof person.age)
person.age = "22"
console.log(person.age)
console.log(typeof person.age)

// eliminación de propiedades

delete person.age

console.log(person)

// nueva propiedad

person.email = "gegg1704@gmail.com"
person["age"] = 22

console.log(person)

// métodos (funciones)

let person2 = {
    name: "Gadiel",
    age: 22,
    alias: "Gadi",
    walk: function(){
        console.log("La persona camina")
    }
}
person2.walk()

// anidacion de objects

let person3 = {
    name: "Gadiel",
    age: 22,
    alias: "Gadi",
    walk: function(){
        console.log("La persona camina")
    },
    job: {
        name: "Programador",
        exp: 4,
        work: function(){
            console.log(`La persona de ${this.exp} años de experiencia trabaja`)
        }
    }
}

console.log(person3)

console.log(person3.name)
console.log(person3.job)
console.log(person3.job.name)
person3.job.work()

// igualdad de objetos

let person4 = {
    name: "Emiliano García",
    alias: "Gadi",
    email: "gegg1704@gmail.com",
    age: 22
}

console.log(person)
console.log(person4)

console.log(person == person4)
console.log(person === person4)

console.log(person.name == person4.name)

// iteración

for (let key in person4){
    console.log(key + ": " + person4[key])
}

// funciones como objects

function Person(name, age){ // deberia ser una clase
    this.name = name
    this.age = age
}

let person5 = new Person("Gadiel", 22)
console.log(person5)
console.log(person5.name)

console.log(typeof person5)
console.log(typeof person4)