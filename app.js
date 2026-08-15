'use strict'

const button = document.getElementById('botao')

function idadeFinal () {
    const nasc = document.getElementById('datanasc')
    const ano = 2026
    const result = document.getElementById('resultado')
    const age = ano - nasc.value 

    resultado.textContent = age
}
    button.onclick = idadeFinal

