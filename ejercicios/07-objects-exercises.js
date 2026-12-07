// 1. Crea un objeto con 3 propiedades.

let estudiante = {
    nombre: "Emiliano",
    edad: 22,
    esEstudiante: true
}

console.log(estudiante)

// 2. Accede y muestra su valor.

console.log(estudiante.nombre)
console.log(estudiante.esEstudiante)

console.log(estudiante["nombre"])
console.log(estudiante["esEstudiante"])

// 3. Agrega una nueva propiedad.

estudiante.estado = "Activo"
console.log(estudiante)

// 4. Elimina una de las 3 primeras propiedades.

delete estudiante.esEstudiante
console.log(estudiante)

// 5. Agrega una función e invócala.

estudiante.estudiando = function(){
    console.log("Estudiante se encuentra estudiando")
}

estudiante.estudiando()

// 6. Itera las propiedades del objeto.

for (let key in estudiante){
    console.log(key + ": " + estudiante[key])
}

// 7. Crea un objeto anidado.

let futbolista = {
    name: "Cristiano Ronaldo",
    number: 7,
    goal: function(){
        console.log("El jugador acaba de marcar gol")
    },
    team: {
        name: "Real Madrid",
        trophies: 15
    }
}

// 8. Accede y muestra el valor de las propiedades anidadas.

console.log(futbolista.team.name)
console.log(futbolista.team.trophies)

// 9. Comprueba si los dos objetos creados son iguales.

console.log(estudiante === futbolista)

// 10. Comprueba si dos propiedades diferentes son iguales.

console.log(estudiante.nombre === futbolista.name)
