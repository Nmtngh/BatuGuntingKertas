const pilihan = ['batu', 'gunting', 'kertas']
const displayPlayerChoose = document.querySelector('.display-player')
const displayBotChoose = document.querySelector('.display-bot')
const displayResult = document.querySelector('.hasil')
const playerScore = document.querySelector('.playerScore')
const botScore = document.querySelector('.botScore')


function game(pilihanPlayer) {
    let pilihanBot = pilihan[Math.floor(Math.random() * pilihan.length)]
    let result = ''
    let player = pilihanPlayer

    switch(true) {
        case player === pilihanBot:
            result = 'Seri'
            break;
        case player === 'batu' && pilihanBot === 'gunting':
            result = 'Player Menang'
            break;
        case player === 'gunting' && pilihanBot === 'kertas':
            result = 'Player Menang'
            break;
        case player === 'kertas' && pilihanBot === 'batu':
            result = 'Player Menang'
            break;
        default:
            result = 'Komputer Menang'
            break;
    }
    return hasilPermainan(result), displayChoose(player, pilihanBot)

    
}

function hasilPermainan(hasil) {
    displayResult.textContent = hasil

    if(hasil === "Player Menang") {
        displayResult.style.backgroundColor = "#00ff00"
    } else if (hasil === "Komputer Menang") {
        displayResult.style.backgroundColor = "#ff0000"
    } else {
        displayResult.style.backgroundColor = "#6495ed"
    }

    return tambahSkor(hasil)
}

function displayChoose(pilihanPlayer, pilihanBot) {
    displayPlayerChoose.textContent = pilihanPlayer.toUpperCase()
    displayBotChoose.textContent = pilihanBot.toUpperCase()
}

function tambahSkor(pemenang) {
    if(pemenang === 'Player Menang') {
        const playerScoreNow = Number(playerScore.textContent)
        const newPlayerScore = playerScoreNow + 1
        playerScore.textContent = newPlayerScore
    } else if (pemenang === 'Komputer Menang') {
        const botScoreNow = Number(botScore.textContent)
        const newBotScore = botScoreNow + 1
        botScore.textContent = newBotScore
    } else {
        console.log("seri leee")
    }

}

function reset() {
    displayPlayerChoose.textContent = '-'
    displayBotChoose.textContent = '-'
    displayResult.textContent = '-'
    playerScore.textContent = '0'
    botScore.textContent = '0'
    displayResult.style.backgroundColor = "#6495ed"
}

