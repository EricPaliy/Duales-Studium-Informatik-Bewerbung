// This file contains all active JavaScript for the site.

// Name Animation
function schreibeText(elementId, text) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let position = 0;
    element.textContent = "";

    function naechsterBuchstabe() {
        if (position < text.length) {
            element.textContent += text[position];
            position += 1;
            setTimeout(naechsterBuchstabe, 40);
        }
    }

    naechsterBuchstabe();
}

let offenerBereich = "";

function bereichZeigen(bereichId, evt) {
    const geklickterKnopf = evt ? evt.currentTarget : (typeof event !== 'undefined' ? event.currentTarget : null);
    const alleBoxen = document.querySelectorAll(".inhalt-box");
    const alleKnoepfe = document.querySelectorAll(".knopf-border");

    alleBoxen.forEach((box) => box.classList.add("versteckt"));
    alleKnoepfe.forEach((knopf) => knopf.classList.remove("aktiv"));

    if (offenerBereich === bereichId) {
        const willkommen = document.getElementById("willkommen");
        if (willkommen) willkommen.classList.remove("versteckt");
        offenerBereich = "";
        return;
    }

    const ziel = document.getElementById(bereichId);
    if (ziel) ziel.classList.remove("versteckt");
    if (geklickterKnopf) geklickterKnopf.classList.add("aktiv");
    offenerBereich = bereichId;
}

let rechnung = [];
let berechnet = false;

function eingabe(zahl) {
    if (berechnet) {
        clearInput();
        berechnet = false;
    }

    rechnung.push(zahl);
    const input = document.querySelector('.rechenweg');
    if (input) input.value += zahl;
}

function clearInput() {
    const input = document.querySelector('.rechenweg');
    if (input) input.value = '';
    rechnung = [];
}

function ergebnisRechnen() {
    const input = document.querySelector('.rechenweg');
    if (!input) return;

    const rechnungVar = rechnung.join('');
    try {
        input.value = eval(rechnungVar);
    } catch (e) {
        input.value = 'Fehler';
    }

    berechnet = true;
}

let score = JSON.parse(localStorage.getItem('score')) || {
    Siege: 0,
    Verloren: 0,
    Unentschieden: 0
};

let displayMode = 'hand';
let lastMoves = {
    user: '',
    computer: ''
};

function random() {
    const randomNumber = Math.random();
    if (randomNumber <= 1 / 3) {
        return 'Schere';
    } else if (randomNumber <= 2 / 3) {
        return 'Stein';
    }
    return 'Papier';
}

function reset() {
    score = {
        Siege: 0,
        Verloren: 0,
        Unentschieden: 0
    };
    localStorage.removeItem('score');
    lastMoves.user = '';
    lastMoves.computer = '';
    updateMoveDisplay();
    const resultElement = document.querySelector('.js-result');
    if (resultElement) resultElement.innerHTML = '';
    const toggle = document.getElementById('display-mode-toggle');
    if (toggle) toggle.checked = false;
    displayMode = 'hand';
    updateScoreElement();
}

function updateScoreElement() {
    const scoreElement = document.querySelector('.js-score');
    if (!scoreElement) return;
    scoreElement.innerHTML = `Siege: ${score.Siege} | Niederlagen: ${score.Verloren} | Unentschieden: ${score.Unentschieden}`;
}

function toggleDisplayMode(isObject) {
    displayMode = isObject ? 'objekt' : 'hand';
    updateMoveDisplay();
}

function getSymbol(move) {
    if (!move) return '';
    if (displayMode === 'objekt') {
        if (move === 'Schere') return '✂️';
        if (move === 'Stein') return '🪨';
        if (move === 'Papier') return '📃';
    }
    if (move === 'Schere') return '✌️';
    if (move === 'Stein') return '✊';
    if (move === 'Papier') return '✋';
    return '';
}

function updateMoveDisplay() {
    const playerMove = document.querySelector('.js-player-move');
    const computerMove = document.querySelector('.js-computer-move');
    if (playerMove) playerMove.innerText = getSymbol(lastMoves.user);
    if (computerMove) computerMove.innerText = getSymbol(lastMoves.computer);
}

function ergebnis(move, userMove) {
    let result = '';

    if (userMove === 'Schere') {
        if (move === 'Schere') {
            result = 'Unentschieden';
        } else if (move === 'Stein') {
            result = 'Verloren';
        } else if (move === 'Papier') {
            result = 'Gewonnen!';
        }
    } else if (userMove === 'Stein') {
        if (move === 'Schere') {
            result = 'Gewonnen!';
        } else if (move === 'Stein') {
            result = 'Unentschieden';
        } else if (move === 'Papier') {
            result = 'Verloren';
        }
    } else if (userMove === 'Papier') {
        if (move === 'Schere') {
            result = 'Verloren';
        } else if (move === 'Stein') {
            result = 'Gewonnen!';
        } else if (move === 'Papier') {
            result = 'Unentschieden';
        }
    }

    if (result.startsWith('Gewonnen')) {
        score.Siege += 1;
    } else if (result.startsWith('Unentschieden')) {
        score.Unentschieden += 1;
    } else if (result.startsWith('Verloren')) {
        score.Verloren += 1;
    }

    lastMoves.user = userMove;
    lastMoves.computer = move;
    updateMoveDisplay();
    localStorage.setItem('score', JSON.stringify(score));
    const resultElement = document.querySelector('.js-result');
    if (resultElement) resultElement.innerHTML = result;
    updateScoreElement();
}

function initializePage() {
    if (document.getElementById('typing-text-1')) {
        schreibeText('typing-text-1', 'Guten Tag, mein Name ist');
        setTimeout(function () {
            schreibeText('typing-text-2', 'Eric Paliy');
        }, 1000);
    }

    if (document.querySelector('.js-score')) {
        updateScoreElement();
        updateMoveDisplay();
    }
}

document.addEventListener('DOMContentLoaded', initializePage);

