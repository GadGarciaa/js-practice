// NOTA: Explora diferentes sintaxis de funciones para resolver los ejercicios.

// 1. Crea una función que reciba dos números y devuelva su suma.

function suma (x, y){
    let resultado = x + y
    return resultado
}
let mySum = suma(50, 70)
console.log(mySum)

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos.

let arrayNum = [4, 19, 7, 25, 12]

function maxNum (array){
    let max = array[0]
    for (let num of array){
        if (num > max){
            max = num
        }
    }
    return max
}
let numbers = maxNum(arrayNum)
console.log(numbers)

// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene.

let string = "Hola mundo desde JavaScript"

function countVowels (text){
    let vowels = 0
    for (let letter of text.toLowerCase()){
        if ("aeiou".includes(letter)){
            vowels++
        }
    }
    return vowels
}

let myExercise = countVowels(string)
console.log(myExercise)

// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas.

let words = ["hola", "mundo", "javascript"]

function toUpper (text){
    let newWords = []
    for (let word of text){
        newWords.push(word.toUpperCase())
    }
    return newWords
}
let newArray = toUpper(words)
console.log(newArray)

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario.

function esPrimo (num){
    for (let divisor = 2; divisor < num; divisor++){
        if (num % divisor === 0){
            return false
        }
        return true
    }
}

let primo = esPrimo(10)
console.log(primo)



// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos.

// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares.

// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado.

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso.

// 10. Crea una función que calcule el factorial de un número dado.