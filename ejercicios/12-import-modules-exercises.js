// 4. Importa una función.

import { mySum, name, Jugador } from "./12-export-modules-exercises.js";
import ejercicio7 from "./12-export-modules-exercises.js"

let suma = mySum(10, 9)
console.log(suma)

// 5. Importa una constante.

console.log(name)

// 6. Importa una clase.

let miJugador = new Jugador("Cristiano Ronaldo", 7, 41, "Al-Nassr")
console.log(miJugador.nombre)
console.log(miJugador.edad)
console.log(miJugador.dorsal)
console.log(miJugador.club)
console.log(miJugador.presentacion())

// 8. Importa una función, una constante y una clase por defecto (en caso de que lo permita).

console.log(ejercicio7.mySum(20, 70))
console.log(ejercicio7.name)
console.log(new ejercicio7.Jugador("Kylian Mbappe", 10, 28, "Real madrid"))

// 10. Importa una función, una constante y una clase desde un directorio diferente al anterior.

import { miRest, email, Animal } from "../modules-exercises/12-modules-exercises.js"

console.log(miRest(90, 40))
console.log(email)
let miAnimal = new Animal("Tommy", "Perro", "Pararse en dos patas")
console.log(miAnimal.nombre)
console.log(miAnimal.especie)
console.log(miAnimal.habilidad)
console.log(miAnimal.presentacion())