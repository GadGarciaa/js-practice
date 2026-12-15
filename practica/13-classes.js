// clases

class Person {
    
    constructor(name, age, alias){
        this.name = name
        this.age = age
        this.alias = alias
    }
}

// sintaxis 

let person = new Person("Gadiel", 22, "Gadi")
let person2 = new Person("Gadiel", 22, "Gadi")

console.log(person)
console.log(person2)
console.log(typeof person)

// valores por defecto

class DefaultPerson {
    
    constructor(name = "Sin nombre", age = 0, alias = "Sin alias"){
        this.name = name
        this.age = age
        this.alias = alias
    }
}

let person3 = new DefaultPerson("Emiliano", 22)

console.log(person3)

// acceso a propiedades

console.log(person3.alias)
console.log(person3["alias"])

person3.alias = "Gadi"

console.log(person3.alias)

// funciones

class PersonWithMethod {
    
    constructor(name, age, alias){
        this.name = name
        this.age = age
        this.alias = alias
    }

    walk() {
        console.log("La persona camina")
    }
}

let person4 = new PersonWithMethod("Gadiel", 22, "Gadi")
person4.walk()

// propiedades privadas

class PrivatePerson {
    
    #bank

    constructor(name, age, alias, bank){
        this.name = name
        this.age = age
        this.alias = alias
        this.#bank = bank
    }

    pay(){
        this.bank
    }
}

let person5 = new PrivatePerson("Gadiel", 22, "Gadi", "IBAN123456789")

// no podemos acceder
// console.log(person5.bank) 
// person5.bank = "new 1234567890" //bank no es el mismo #bank de la clase

console.log(person5)

// geters y setters

class GetSetPerson {
    
    #name
    #age
    #alias
    #bank

    constructor(name, age, alias, bank){
        this.#name = name
        this.#age = age
        this.#alias = alias
        this.#bank = bank
    }
    get name(){
        return this.#name
    }
    set bank(newBank){
        this.#bank = newBank
    }
}

let person6 = new GetSetPerson("Gadiel", 22, "Gadi", "IBAN123456789")

console.log(person6)
console.log(person6.name)

person6.bank = "new IBAN123456789"
console.log(person6.bank)

// herencia

class Animal {

    constructor(name){
        this.name = name
    }

    sound(){
        console.log("El animal emite un sonido generico")
    }

}

class Dog extends Animal{

    sound(){
        console.log("Guau!")
    }

    run() {
        console.log("El perro corre")
    }

}

class Fish extends Animal{

    constructor(name, size){
        super(name)
        this.size = size
    }

    swim() {
        console.log("El pez nada")
    }

}

let myDog = new Dog("Toby")
myDog.run()
myDog.sound()


let myFish = new Fish("Leonardo", 10)
myFish.swim()
myFish.sound()

// metodos estaticos

class MathOperations { 
    
    static suma(a, b){
        return a + b
    }
}

let myClass = new MathOperations()
// console.log(myClass.suma(5, 10))

console.log(MathOperations.suma(5, 10))