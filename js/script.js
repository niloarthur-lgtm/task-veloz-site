// variavel que guarda as tarefas com suas informacaoes de base
let tarefas = [
  { id: 0, titulo: "terminar a abençuada atividade do tecnico", descricao: "q5, q6, q7, , q9 , q10", statusProridade: "alta", prazo: "2026-11-29", statusConcluida: false }
]
let geradorId = 0

// ------ oque fica fora de todas as funcoes

let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem } = pegarElementos('elementos')
  selectOrdem.addEventListener('change', () => {
    console.log(selectOrdem.value)
    atualizarTarefas()

  })
  selectFiltrar.addEventListener('change', () => {
    console.log(selectFiltrar.value)
    atualizarTarefas()
  })
gerenciarLocalStorage('pull')
  
//-----

function gerenciarLocalStorage(tipo) {
  if (tipo == 'push') {
    localStorage.clear()
    localStorage.setItem('createId', geradorId)
    localStorage.setItem('tasks', JSON.stringify(tarefas))
    console.log("salvo no localStorage")
  }
  if (tipo == 'pull') {
    geradorId = localStorage.getItem('createId')
    if (geradorId != null) {
      console.log(geradorId)
      tarefas = JSON.parse(localStorage.getItem('tasks'))
      console.log("puchado do localStorage")
      atualizarTarefas()
    }
  }
}

function pegarElementos(tipo) {
  const inputTitulo = document.querySelector(`#titulo`)
  const textareaDescricao = document.querySelector(`#descricao`)
  const selectPrioridade = document.querySelector(`#prioridade`)
  const inputPrazo = document.querySelector(`#inputPrazo`)

  const container = document.querySelector(`#container`)

  const selectFiltrar = document.querySelector(`#selectFiltrar`)
  const selectOrdem = document.querySelector(`#selectOrdem`)

  let titulo = inputTitulo.value
  let descricao = textareaDescricao.value
  let prioridade = selectPrioridade.value
  let prazo = inputPrazo.value
  let filtro = selectFiltrar.value
  let ordem = selectOrdem.value
  if (tipo == 'elementos') {
    return { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem }
  }
  if (tipo == 'values') {
    return { titulo, descricao, prioridade, prazo, filtro, ordem }
  }
  if (tipo == 'container') {
    return container
  }
}

function criarOUmudarTarefa(acao, index, idMudar) {
  let { titulo, descricao, prioridade, prazo, filtro, ordem } = pegarElementos('values')
  if (titulo == "") {
    alert("escreva titulo")
    return
  }
  // if (descricao == "") {
  //   alert("escreva descricao")
  //   return
  // }
  if (prazo == "") {
    alert("selecione prazo")
    return
  }
  if (acao == 'criar') {
    geradorId++
    let id = geradorId
    console.log(geradorId + "id: " + id)
    tarefas.push({ id: id, titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false })
    console.log(tarefas.length)
    limparPreenchimento()

  }
  if (acao == 'mudar') {
    tarefas[index] = { id: idMudar, titulo: titulo, descricao: descricao, statusProridade: prioridade, prazo: prazo, statusConcluida: false }
    console.log("alterado")
    mudarModo('criar')
  }
  atualizarTarefas()
}

function encontarId(id) {
  let indexId = tarefas.findIndex(tarefa => tarefa.id == id)
  // provalvelmente nao ocorrera o if
  if (indexId == -1) {
    console.log("nao existe mais tarefa com id")
  }
  console.log("index do id da tarefa = " + indexId)
  return indexId
}

// chamar no script.js
function atualizarTarefas() {
  console.log("visualização atualizada")
  let container = pegarElementos('container')
  let { titulo, descricao, prioridade, prazo, filtro, ordem } = pegarElementos('values')

  let html = "Sem nenhuma tarefa"
  if (tarefas.length != 0) {
    // Organizacao
    let ordemDasTarefas = ""
    if (ordem == 'ordenarPrioridade') {
      ordemDasTarefas = organizarPorPrioridade()
      // adicionar num data
      ordemDasTarefas = addTarefasNumData('jaOrganizado', ordemDasTarefas)
    }
    if (ordem == 'ordenarPrazo') {
      ordemDasTarefas = organizarPorPrazo()
    }

    // filtragem
    let ordemDasTarefasFiltrada = ordemDasTarefas
    if (filtro == 'filtrarConcluidas') {
      ordemDasTarefasFiltrada = filtrarConcluidas(ordemDasTarefas)
    }
    if (filtro == 'filtrarPendentes') {
      ordemDasTarefasFiltrada = filtrarPendentes(ordemDasTarefas)
    }
    if (filtro == 'filtrarAtrazadas') {
      ordemDasTarefasFiltrada = filtrarAtrazadas(ordemDasTarefas)
    }
    html = ""
    // html = `<table>`
    // html += `<tr>
    // <th>titulo</th>
    // <th>descricao</th>
    // <th>prioridade</th>
    // <th>prazo</th>
    // <th>status</th>
    // <th>editar</th>`
    //   html += `</tr>`
    if (ordemDasTarefasFiltrada != "") {
      let checked = ""
      ordemDasTarefasFiltrada.forEach((tarefa, index) => {
        // html += `<tr>`
        checked = ""
        if (tarefa.statusConcluida == true) {
          checked = "checked"
        }
        html += `<div class="tarefaBox">
            <div class="tarefasBoxTopo">
                <input class="tituloBox" value="${tarefa.titulo}" readonly>
                <details>
                    <summary class="iconMore"></summary>
                    <div class="detailsConteudo">
                    <button onclick="deletar(${tarefa.id})" class="botaoPequeno deletar">DELET</button>
                    <button onclick="editar(${tarefa.id})" class="botaoPequeno editar">Editar</button></div>
                </details>
            </div>
            <textarea class="descricao" readOnly>${tarefa.descricao}</textarea>
            <div class="infoBox">
                <input type="text" class="indexBox" value="#${index + 1}" readonly>
                <input type="date" class="dateOnlyRead" value="${tarefa.prazo}" readonly>
                <input type="text" class="prioridadeBox" value="${tarefa.statusProridade}" readonly>
                
            </div>
            <hr>
            <label class="checkBoxCustomizada">
                <input type="checkbox" onclick="mudarStatusConcluida(${tarefa.id})" ${checked}>
                <span class="checkMark"></span>
                <span class="checkMarkText"></span>
            </label>
        </div>`

        // html += `</tr>`
      })
    }
    else {
      html = "nenhum resultado"
    }
  }
  else {
    console.log("sem material para preencher")
    limparPreenchimento()
    mudarModo('criar')
  }
  container.innerHTML = html
  gerenciarLocalStorage('push')
}
function filtrarPendentes(terefasOrganizada) {
  let filtro = terefasOrganizada.filter(tarefa => tarefa.statusConcluida == false)
  console.log("filtrada pendentes")
  return filtro
}
function filtrarConcluidas(terefasOrganizada) {
  let filtro = terefasOrganizada.filter(tarefa => tarefa.statusConcluida == true)
  console.log("filtrada concluidas")
  return filtro
}

function filtrarAtrazadas(terefasOrganizada) {
  // new date() pega as informacoes do tempo (dara, hora ...) do computador
  let hoje = new Date()
  // getFullYear pega so o ano
  let ano = hoje.getFullYear()
  // getMonth() pega so o mes considerando o 01 como 0
  // padStart(2, '0') adiciona 0 se a data tiver so numero tiver so um digito
  let mes = String(hoje.getMonth() + 1).padStart(2, '0')
  // getDate() pega so o dia
  let dia = String(hoje.getDate()).padStart(2, '0')
  let numDataHoje = Number(ano + "" + mes + "" + dia)
  let filtro = terefasOrganizada.filter(tarefa => tarefa.numAnoMesDia < numDataHoje && tarefa.statusConcluida == false)
  console.log(numDataHoje)
  console.log("filtrada atrazadas")
  return filtro
}

function organizarPorPrioridade() {
  let tarefasPrioridadeAlta = tarefas.filter(tarefa => tarefa.statusProridade.includes('alta'))
  let tarefasPrioridadeMedia = tarefas.filter(tarefa => tarefa.statusProridade.includes('media'))
  let tarefasPrioridadeBaixa = tarefas.filter(tarefa => tarefa.statusProridade.includes('baixa'))

  console.log(tarefasPrioridadeAlta.length + " " + tarefasPrioridadeMedia.length + " " + tarefasPrioridadeBaixa.length)
  let tarefasOrganizadasPrioridade = []
  tarefasPrioridadeAlta.forEach(terefa => {
    tarefasOrganizadasPrioridade.push(terefa)
  })
  tarefasPrioridadeMedia.forEach(terefa => {
    tarefasOrganizadasPrioridade.push(terefa)
  })
  tarefasPrioridadeBaixa.forEach(terefa => {
    tarefasOrganizadasPrioridade.push(terefa)
  })

  console.log(tarefasOrganizadasPrioridade.length)
  return tarefasOrganizadasPrioridade
}

function addTarefasNumData(tipo, tarefasOrganizada) {
  let base = tarefas
  if (tipo == 'jaOrganizado') {
    base = tarefasOrganizada
  }

  let ano = 0
  let mes = 0
  let dia = 0
  let anoMesDia = 0
  let tarefasNumData = base.map(tarefa => {
    ano = tarefa.prazo[0] + tarefa.prazo[1] + tarefa.prazo[2] + tarefa.prazo[3]
    mes = tarefa.prazo[5] + tarefa.prazo[6]
    dia = tarefa.prazo[8] + tarefa.prazo[9]
    anoMesDia = Number(ano + "" + mes + "" + dia)
    // ...tarefa é oque ja tinha na lista, em poucas linhas (resumido o comando)
    return ({ ...tarefa, numAnoMesDia: anoMesDia })
  })
  return tarefasNumData
}
function organizarPorPrazo() {
  let tarefasNumData = addTarefasNumData('naoOrganizado')
  tarefasNumData.sort((tarefaA, tarefaB) => tarefaB.numAnoMesDia - tarefaA.numAnoMesDia)
  console.log(`Organizado por prazo (${tarefasNumData[0].prazo} ate ${tarefasNumData[tarefasNumData.length - 1].prazo})`)
  return tarefasNumData
}

function mudarStatusConcluida(id) {
  let index = encontarId(id)
  console.log("checkbox " + index)
  // ! iverte o valor de uma variavel booleana
  tarefas[index].statusConcluida = !tarefas[index].statusConcluida
  atualizarTarefas()
}

function deletar(id) {
  let index = encontarId(id)
  tarefas.splice(index, 1)
  console.log("deletar " + index)
  atualizarTarefas()
}

function editar(id) {
  let index = encontarId(id)
  mudarModo('editar', index, id)
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem } = pegarElementos('elementos')
  console.log("editar " + index)
  inputTitulo.value = tarefas[index].titulo
  textareaDescricao.value = tarefas[index].descricao
  selectPrioridade.value = tarefas[index].statusProridade
  inputPrazo.value = tarefas[index].prazo
}


function mudarModo(tipo, index, id) {
  const containerTituloFuncao = document.querySelector(`#divTituloFuncao`)
  const containerBotao = document.querySelector(`#divBotao`)
  if (tipo == 'editar') {
    containerTituloFuncao.innerHTML = `<h4>editar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="criarOUmudarTarefa('mudar', ${index},${id})">Salvar</button>
      <button onclick="cancelar()">Cancelar</button>`
  }
  if (tipo == 'criar') {
    containerTituloFuncao.innerHTML = `<h4>Cadastrar tarefa</h4>`
    containerBotao.innerHTML = `<button onclick="criarOUmudarTarefa('criar')">Criar tarefa</button>`
    limparPreenchimento()
  }
}
function limparPreenchimento() {
  let { inputTitulo, textareaDescricao, selectPrioridade, inputPrazo, selectFiltrar, selectOrdem } = pegarElementos('elementos')

  inputTitulo.value = ""
  textareaDescricao.value = ""
  selectPrioridade.value = 'media'
  inputPrazo.value = ""
}

function cancelar() {
  console.log("cancelado")
  mudarModo('criar')
}