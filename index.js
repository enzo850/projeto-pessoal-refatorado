const prompt = require("prompt-sync")()

console.log("Registro de matrícula escolar")

function getAluno() {
    return prompt("Nome do aluno: ")
}

function getNota() {
    return parseInt(prompt("Nota do aluno: "))
}

function getIdade() {
    return parseFloat(prompt("Idade do aluno: "))
}

function calc(nota) {
    if (nota >= 6) {
        console.log("Situação: Aprovado")
    } else {
        console.log("Situação: Reprovado")
    }
}

function idadeNecessaria(idade) {
    if (idade < 15) {
        console.log("Cadastro não realizado (idade insuficiente)")
    } else {
        console.log("Cadastro realizado com sucesso")
    }
}

const aluno = getAluno()
const nota  = getNota()
const idade = getIdade()

console.log(`\nAluno: ${aluno}`)
calc(nota)
idadeNecessaria(idade)