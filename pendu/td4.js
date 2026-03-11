const words = ["coucou", "yolo", "tartiflette"] //tableau de mots à deviner!//
const wordContainer = document.querySelector("#word") //div qui affiche le mot à deviner-//
const keyboard = document.querySelector('#keyboard') //div qui affiche le clavier pour choisir les lettres//
const reset = document.querySelector('#reset') //bouton pour recommencer une partie!//

let word = ""
let hidden = ""
let nmbtry = 5

reset.addEventListener("click", () => init()) //event pour recommencer une partie :3//

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
} //fonction pour générer un nombre aléatoire entre min et max ^^//

function choiceWord() {
    word = words[randomize(0, words.length - 1)]
    hidden = "-".repeat(word.length)
    wordContainer.textContent = hidden
} //fonction pour choisir un mot aléatoire dans le tableau de mots et afficher des tirets à la place du mot à deviner (logique-)//

function displayKeyboard() {
    const alpha = "abcdefghijklmnopqrstuvwxyz" //string de l'alphabet pour afficher les lettres du clavier :>//
    keyboard.textContent = ""
    alpha.split("").forEach(letter => {
        const key = document.createElement('p')
        key.textContent = letter
        keyboard.appendChild(key) //appendChild ça veut dire "ajouter un enfant" en français, ici on ajoute chaque lettre du clavier à la div du clavier pour les afficher-//
        key.addEventListener("click", () => choiceLetter(letter)) //event pour chaque lettre du clavier pour pouvoir les choisir et les comparer au mot à deviner-//

    });
} //fonction pour afficher le clavier de lettres et ajouter un event à chaque lettre pour pouvoir les choisir et les comparer au mot à deviner :3//

function choiceLetter(letter) {
    let isfinded = false //variable pour savoir si la lettre choisie est dans le mot à deviner ou pas ^^//
    let res = "" //res c'est pour dire "resultat" pour stocker le mot avec les lettres trouvées et les tirets pour les lettres non trouvées-//

    for (let i = 0; i < word.length; i++) {
        if (letter == word[i]) {
            res += letter
            isfinded = true
        } else {
            res += hidden[i]
        }

    }
    hidden = res
    wordContainer.textContent = hidden

    if (!isfinded) {
        nmbtry--
    }

    if (word == hidden) {
        wordContainer.textContent = "Gagné!"
    } else if (nmbtry <= 0) {
        wordContainer.textContent = "Perdu! Le mot était: " + word
    }

} //fonction pour comparer la lettre choisie avec les lettres du mot à deviner, afficher les lettres trouvées et gérer le nombre d'essais restants, ainsi que les conditions de victoire ou de défaite!!//

function init() {
    displayKeyboard()
    choiceWord()
} //fonction pour initialiser le jeu en affichant le clavier et en choisissant un mot aléatoire à deviner :D//

init() //appel de la fonction d'initialisation pour démarrer le jeu dès le chargement de la page—//