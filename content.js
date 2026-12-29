let tarefas = []
function salvar(){
    chrome.storage.local.set({tarefas: tarefas})
}

const meu_bloco_tarefas = document.createElement("div")
meu_bloco_tarefas.id = "meu_bloco_tarefas"

//Botão de minimizar
const botao_Minimizar = document.createElement("button")
botao_Minimizar.id = "botao_minimizar"
botao_Minimizar.textContent = "-"
botao_Minimizar.addEventListener("click", function(){
    meu_bloco_tarefas.classList.toggle("minimizado")
    chrome.storage.local.set({minimizado: meu_bloco_tarefas.classList.contains("minimizado")})

    if(meu_bloco_tarefas.classList.contains("minimizado")){
        botao_Minimizar.textContent = "+"
    }else{
        botao_Minimizar.textContent = "-"
    }
})
meu_bloco_tarefas.appendChild(botao_Minimizar)
chrome.storage.local.get("minimizado",function(result){
    if(result.minimizado){
        meu_bloco_tarefas.classList.add("minimizado")
        botao_Minimizar.textContent = "+"
    }
    document.body.appendChild(meu_bloco_tarefas)
})
const h3 = document.createElement("h3")
h3.textContent = "O que fazer hoje?"
meu_bloco_tarefas.appendChild(h3)

const input = document.createElement("input")
input.type = "text"
input.placeholder = "Digite uma tarefa"
meu_bloco_tarefas.appendChild(input)

const botao = document.createElement("button")
botao.textContent = "+"
meu_bloco_tarefas.appendChild(botao)

const lista = document.createElement("ul")
meu_bloco_tarefas.appendChild(lista)

function criarItem(tarefa){
    const item = document.createElement("li")
    item.textContent = tarefa
    const botaoapagar = document.createElement("button")
    botaoapagar.textContent = "X"
    botaoapagar.addEventListener("click", function(){
        lista.removeChild(item)
        const posicao = tarefas.indexOf(tarefa)
        tarefas.splice(posicao, 1)
        salvar()
    })
    item.appendChild(botaoapagar)
    lista.appendChild(item)
}

function adicionarTarefa(){
    const tarefa = input.value.trim()
    if(tarefa == ""){
        return
    }
    tarefas.push(tarefa)
    salvar()
    criarItem(tarefa)
    input.value = ""
}

botao.addEventListener("click", adicionarTarefa)
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        adicionarTarefa()
    }
})





chrome.storage.local.get("tarefas", function(result){
    if(result.tarefas){
        tarefas = result.tarefas
        for(const tarefa of tarefas){
            criarItem(tarefa)
        }
    }
})

document.addEventListener("fullscreenchange", function(){
    if(document.fullscreenElement){
        meu_bloco_tarefas.style.display = "none"
    }else{
        meu_bloco_tarefas.style.display = ""
    }
})

chrome.storage.onChanged.addListener(function(changes, areaName){
    if(areaName === "local" && changes.tarefas){
        tarefas = changes.tarefas.newValue || []
        lista.innerHTML = ""
        for(const tarefa of tarefas){
            criarItem(tarefa)
        }
    }
})


