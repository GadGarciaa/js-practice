// 1. Usa desestructuración para extraer los dos primeros elementos de un array.

let jugadores = ["Mbappé", "Vinícius", "Bellingham", "Valverde"]

let [primero, segundo] = jugadores
console.log(primero)
console.log(segundo)

// 2. Usa desestructuración en un array y asigna un valor predeterminado a una variable.

let delanteros = ["Mbappé", "Vinícius"]

let [primero1, segundo1, tercero = "Haaland"] = delanteros
console.log(primero1)
console.log(segundo1)
console.log(tercero)

// 3. Usa desestructuración para extraer dos propiedades de un objeto.

let jugador = {
    nombre: "Jude Bellingham",
    dorsal: 5,
    posicion: "Mediocampista",
    pais: "Inglaterra"
}

let {nombre, dorsal} = jugador
console.log(nombre)
console.log(dorsal)

// 4. Usa desestructuración para extraer dos propiedades de un objeto y asígnalas a nuevas variables con nombres diferentes.

let {nombre: nombreJugador, posicion: rol} = jugador
console.log(nombreJugador)
console.log(rol)

// 5. Usa desestructuración para extraer dos propiedades de un objeto anidado.

let futbolista = {
    nombre: "Kylian Mbappé",
    equipo: {
        nombreEquipo: "Real Madrid",
        ciudad: "Madrid"
    }
}

let {equipo: {nombreEquipo, ciudad}} = futbolista
console.log(nombreEquipo)
console.log(ciudad)

// 6. Usa propagación para combinar dos arrays en uno nuevo.

let defensas = ["Carvajal", "Rüdiger", "Militão", "Mendy"]
let delanterosMadrid = ["Mbappé", "Rodrygo", "Endrick"]

let teamRealMadrid = [...defensas, ...delanterosMadrid]
console.log(teamRealMadrid)

// 7. Usa propagación para crear una copia de un array.

let defensasRealMadrid = [...defensas]
console.log(defensasRealMadrid)

defensasRealMadrid.push("Cucurella")
console.log(defensasRealMadrid)
console.log(defensas)

// 8. Usa propagación para combinar dos objetos en uno nuevo.

let datosJugador = {
    nombre: "Kylian Mbappé",
    dorsal: 10,
    pais: "Francia"
}

let estadisticas = {
    goles: 44,
    asistencias: 8,
    dorsal: 9
}

let jugadorRealMadird = {...datosJugador, ...estadisticas}
console.log(jugadorRealMadird)

// 9. Usa propagación para crear una copia de un objeto.

let jugadorNuevo = {...estadisticas}
console.log(jugadorNuevo)

jugadorNuevo.goles = 50
console.log(jugadorNuevo)
console.log(estadisticas)

// 10. Combina desestructuración y propagación.

let [capitan, ...restoDefensas] = defensas

console.log(capitan)
console.log(restoDefensas)