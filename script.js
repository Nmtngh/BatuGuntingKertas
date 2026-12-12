const CHOICES = {
    batu: { emoji: '🪨', label: 'Batu' },
    gunting: { emoji: '✂️', label: 'Gunting' },
    kertas: { emoji: '📄', label: 'Kertas' }
}

const BEATS = {
    batu: 'gunting',
    gunting: 'kertas',
    kertas: 'batu'
}

const CHOICE_KEYS = Object.keys(CHOICES)

const els = {
    playerDisplay: document.querySelector('[data-side="player"].choice-display'),
    botDisplay: document.querySelector('[data-side="bot"].choice-display'),
    playerName: document.querySelector('.display-player'),
    botName: document.querySelector('.display-bot'),
    result: document.querySelector('.hasil'),
    playerScore: document.querySelector('.playerScore'),
    botScore: document.querySelector('.botScore'),
    playerCard: document.querySelector('.player-card[data-side="player"]'),
    botCard: document.querySelector('.bot-card'),
    controls: document.querySelector('.controls'),
    resetBtn: document.querySelector('.reset-btn')
}

const scores = { player: 0, bot: 0 }
let busy = false
let shuffleTimer = null
let revealTimer = null
let unlockTimer = null

// Mengulang animasi CSS pada elemen
function animate(el, className) {
    el.classList.remove(className)
    void el.offsetWidth
    el.classList.add(className)
}

function setCardChoice(side, choiceKey) {
    const display = side === 'player' ? els.playerDisplay : els.botDisplay
    const name = side === 'player' ? els.playerName : els.botName

    display.textContent = CHOICES[choiceKey].emoji
    name.textContent = CHOICES[choiceKey].label
    animate(display, 'pop')
}

function showResult(text, type) {
    els.result.textContent = text
    els.result.classList.remove('win', 'lose', 'draw')

    if (type) {
        els.result.classList.add(type)
    }

    animate(els.result, 'pop')
}

function updateScore(el, value) {
    el.textContent = value
    animate(el, 'bump')
}

function clearTimers() {
    clearInterval(shuffleTimer)
    clearTimeout(revealTimer)
    clearTimeout(unlockTimer)
    shuffleTimer = null
    revealTimer = null
    unlockTimer = null
}

function burstConfetti(origin) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = origin.getBoundingClientRect()
    const colors = ['#4ade80', '#ff7b8a', '#86adff', '#ffd166', '#c4a7ff']

    for (let i = 0; i < 26; i++) {
        const particle = document.createElement('span')
        const angle = Math.random() * Math.PI * 2
        const distance = 70 + Math.random() * 150

        particle.className = 'confetti'
        particle.style.left = `${rect.left + rect.width / 2}px`
        particle.style.top = `${rect.top + rect.height / 2}px`
        particle.style.background = colors[i % colors.length]
        particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`)
        particle.style.setProperty('--dy', `${Math.sin(angle) * distance - 50}px`)
        particle.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`)
        particle.style.animationDelay = `${Math.random() * 0.08}s`

        document.body.appendChild(particle)
        setTimeout(() => particle.remove(), 1200)
    }
}

function settleRound(playerChoice, botChoice) {
    let outcome

    if (playerChoice === botChoice) {
        outcome = 'draw'
    } else if (BEATS[playerChoice] === botChoice) {
        outcome = 'win'
    } else {
        outcome = 'lose'
    }

    if (outcome === 'win') {
        scores.player++
        updateScore(els.playerScore, scores.player)
        showResult('Kamu Menang! 🎉', 'win')
        burstConfetti(els.playerCard)
    } else if (outcome === 'lose') {
        scores.bot++
        updateScore(els.botScore, scores.bot)
        showResult('Komputer Menang 💻', 'lose')
    } else {
        showResult('Seri! 🤝', 'draw')
    }

    unlockTimer = setTimeout(() => {
        busy = false
        els.controls.classList.remove('locked')
    }, 320)
}

function game(playerChoice) {
    if (busy || !CHOICES[playerChoice]) return

    busy = true
    clearTimers()
    els.controls.classList.add('locked')
    els.result.classList.remove('win', 'lose', 'draw')
    els.result.textContent = 'Komputer sedang memilih…'
    animate(els.result, 'pop')

    setCardChoice('player', playerChoice)

    // Animasi komputer "berpikir" sebelum reveal
    els.botCard.classList.add('thinking')
    let index = 0

    shuffleTimer = setInterval(() => {
        els.botDisplay.textContent = CHOICES[CHOICE_KEYS[index % CHOICE_KEYS.length]].emoji
        index++
    }, 90)

    revealTimer = setTimeout(() => {
        clearInterval(shuffleTimer)
        shuffleTimer = null

        const botChoice = CHOICE_KEYS[Math.floor(Math.random() * CHOICE_KEYS.length)]

        setCardChoice('bot', botChoice)
        els.botCard.classList.remove('thinking')
        animate(els.botCard, 'pop')
        settleRound(playerChoice, botChoice)
    }, 820)
}

function reset() {
    clearTimers()
    busy = false

    scores.player = 0
    scores.bot = 0

    els.controls.classList.remove('locked')
    els.botCard.classList.remove('thinking')
    els.playerDisplay.textContent = '🙋'
    els.botDisplay.textContent = '🤖'
    els.playerName.textContent = '-'
    els.botName.textContent = '-'
    els.playerScore.textContent = '0'
    els.botScore.textContent = '0'
    els.result.classList.remove('win', 'lose', 'draw')
    els.result.textContent = 'Pilih senjatamu untuk memulai!'
    animate(els.result, 'pop')
}

document.querySelectorAll('.choice-btn').forEach((button) => {
    button.addEventListener('click', () => game(button.dataset.choice))
})

els.resetBtn.addEventListener('click', reset)

document.addEventListener('keydown', (event) => {
    if (event.repeat) return

    const keyMap = { '1': 'batu', '2': 'gunting', '3': 'kertas' }
    const choice = keyMap[event.key]

    if (choice) {
        event.preventDefault()
        game(choice)
    }
})
