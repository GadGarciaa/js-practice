// 9. Exporta una función, una constante y una clase desde una carpeta.

export function miRest(a, b){
    return a - b
}

export const email = "gegg1704@gmail.com"

export class Animal {
    
    constructor(nombre, especie, habilidad){
        this.nombre = nombre
        this.especie = especie
        this.habilidad = habilidad
    }

    presentacion(){
        return `Hola, me llamo ${this.nombre} y mi habilidad es ${this.habilidad}`
    }
}