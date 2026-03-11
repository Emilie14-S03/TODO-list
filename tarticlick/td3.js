const gamecontainer = document.querySelector('#gamecontainer')
const tartiflette = document.querySelector('#tartiflette')
const timercontainer = document.querySelector('#timercontainer')
const scorecontainer = document.querySelector('#scorecontainer')
const btneasy = document.querySelector('#btneasy')
const btnnormal = document.querySelector('#btnnormal')
const btnhard = document.querySelector('#btnhard')

let mooveinterval = null
let timerinterval = null
let timer = 10
let score = 0

btneasy.addEventListener('click', () => play(1500))
btnnormal.addEventListener('click', () => play(1000))
btnhard.addEventListener('click', () => play(500))

tartiflette.addEventListener('click', () => {
    score++
    scorecontainer.textContent = score
    moove()
})

function moove() {
    const width = gamecontainer.offsetWidth
    const height = gamecontainer.offsetHeight
    const halfW = tartiflette.offsetWidth / 2
    const halfH = tartiflette.offsetHeight / 2
    tartiflette.style.top = randomize(halfH, height - halfH) + "px"
    tartiflette.style.left = randomize(halfW, width - halfW) + "px"

}

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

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
}

