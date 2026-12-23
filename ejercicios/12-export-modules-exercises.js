// 1. Exporta una función.

export function mySum(a, b){
    return a + b
}

// 2. Exporta una constante.

export const name = "Gadiel"

// 3. Exporta una clase.

export class Jugador {
    
    constructor(nombre, dorsal, edad, club){
        this.nombre = nombre
        this.dorsal = dorsal
        this.edad = edad
        this.club = club
    }

    presentacion(){
        return `Hola, me llamo ${this.nombre} y juego en ${this.club}`
    }
}

// 7. Exporta una función, una constante y una clase por defecto (en caso de que lo permita).

export default { mySum, name, Jugador}
