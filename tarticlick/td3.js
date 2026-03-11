const gamecontainer = document.querySelector('#gamecontainer') //ici, on selectionne le container du jeu pour pouvoir y faire bouger la tartiflette (document.querySelector veut dire "sélectionne dans le document l'élément qui correspond à ce que je te donne entre parenthèses!")//
const tartiflette = document.querySelector('#tartiflette')
const timercontainer = document.querySelector('#timercontainer')
const scorecontainer = document.querySelector('#scorecontainer')
const btneasy = document.querySelector('#btneasy')
const btnnormal = document.querySelector('#btnnormal')
const btnhard = document.querySelector('#btnhard')

let mooveinterval = null //null ça veut dire que la variable ne contient rien pour l'instant, on va lui donner une valeur plus tard dans le code! :>//
let timerinterval = null
let timer = 10 //on initialise le timer à 10 secondes!//
let score = 0 //on initialise le score à 0//

btneasy.addEventListener('click', () => play(1500)) //ici, on ajoute un "écouteur d'événement" sur le bouton facile, qui va lancer la fonction play avec une difficulté de 1500ms (1.5 secondes) quand on clique dessus//
btnnormal.addEventListener('click', () => play(1000)) //ici, ça va lancer la fonction play avec une difficulté de 1000ms (1 seconde)//
btnhard.addEventListener('click', () => play(500)) //ici, ça va lancer la fonction play avec une difficulté de 500ms (0.5 secondes)//

tartiflette.addEventListener('click', () => { 
    score++
    scorecontainer.textContent = score
    moove()
}) //ici, on ajoute un "écouteur d'événement" sur la tartiflette, qui va augmenter le score de 1, mettre à jour le texte du scorecontainer avec le nouveau score, et faire bouger la tartiflette à une nouvelle position quand on clique dessus!//

function moove() {
    const width = gamecontainer.offsetWidth
    const height = gamecontainer.offsetHeight
    const halfW = tartiflette.offsetWidth / 2
    const halfH = tartiflette.offsetHeight / 2
    tartiflette.style.top = randomize(halfH, height - halfH) + "px"
    tartiflette.style.left = randomize(halfW, width - halfW) + "px"
} //cette fonction va faire bouger la tartiflette à une nouvelle position aléatoire dans le container du jeu.. On calcule d'abord la largeur et la hauteur du container ainsi que la moitié de la largeur et de la hauteur de la tartiflette pour éviter qu'elle ne sorte du container! Ensuite, on utilise la fonction randomize pour que la position de la tartiflette soit aléatoire tout en s'assurant qu'elle reste bien à l'intérieur du container :3//

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
} //cette fonction veut dire qu'il faut générer un nombre aléatoire min - max, et arrondir ce nombre à l'entier le plus proche avec Math.round, comme Thomas nous a expliqué ^^//

function play(difficult) {
    timer = 10
    score = 0
    document.querySelector('#menu').classList.add("hidden")
    mooveinterval = setInterval(() => {
        moove()
    }, difficult)

    timerinterval = setInterval(() => {
        timer--
        timercontainer.textContent = "Timer :" + timer
        if (timer <= 0) {
            document.querySelector('#menu').classList.remove("hidden")
            clearInterval(timerinterval)
            clearInterval(mooveinterval)
        }


    }, 1000)
} //et donc, cette dernière fonction va lancer le jeu avec la difficulté choisie! On réinitialise d'abord le timer et le score, puis on cache le menu en ajoutant la classe "hidden" au modal du menu.. Ensuite, on utilise setInterval pour faire bouger la tartiflette à une nouvelle position toutes les "difficult" millisecondes, et pour faire diminuer le timer de 1 toutes les secondes! :D// 
//si le timer atteint 0, on affiche à nouveau le menu en enlevant la classe "hidden", et on arrête les intervalles pour le timer et la tartiflette!//

