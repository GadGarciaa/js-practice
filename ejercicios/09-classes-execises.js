// 1. Crea una clase que reciba dos propiedades.

class Person {

    constructor(name, age){
        this.name = name
        this.age = age
    }

// 2. Añade un método a la clase que utilice las propiedades.

    presentation (){
        console.log(`el nombre es: ${this.name} y su edad es: ${this.age}`)
    }

// 4. Añade un método estático a la primera clase.

    static greeting(){
       return `Hola este es mi saludo inicial`
    }
}

let myPerson = new Person("Gadiel", 22)

// 3. Muestra los valores de las propiedades e invoca a la función.

myPerson.presentation()
console.log(myPerson.name)
console.log(myPerson.age)

// 5. Haz uso del método estático.

console.log(Person.greeting())

// 6. Crea una clase que haga uso de herencia.

class Futbolista extends Person{

    constructor(name, age, team){
        super(name, age)
        this.team = team
    }
    juego(){
        console.log(`El futbolista ${this.name}, juega en el equipo: ${this.team}`)
    }
// 10. Sobrescribe un método de una clase que utilice herencia.

    presentation() {
        console.log(`Hola mi nombre es ${this.name} y juego en el ${this.team}`)
    }
}

let myFootballPlayer = new Futbolista("Cristiano Ronaldo", 41, "Real Madrid")
console.log(myFootballPlayer.name)
console.log(myFootballPlayer.age)
console.log(myFootballPlayer.team)
myFootballPlayer.juego()
myFootballPlayer.presentation()

myPerson.presentation()
myFootballPlayer.presentation()


// 7. Crea una clase que haga uso de getters y setters.

class CuentaBancaria {

// 8. Modifica la clase con getters y setters para que use propiedades privadas.

    #saldo 

    constructor(saldo){
        this.#saldo = saldo
    }
// 9. Utiliza los get y set y muestra sus valores.
    get saldo (){
        return this.#saldo
    }
    set saldo (NuevoSaldo){
        if (NuevoSaldo >= 0){
            this.#saldo = NuevoSaldo
        }
    }
}

let myBank = new CuentaBancaria(1000)
console.log(myBank.saldo)
myBank.saldo = 150
console.log(myBank.saldo)
// console.log(myBank.#saldo)
