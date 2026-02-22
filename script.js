// 1. Dados
// 2. Função para obter dados
// 3. Função para mostrar dados
// 4. Função inicial


// 1. Dados
const pessoas = [
    { id: 1, nome: "Ana Souza", cargo: "Desenvolvedora Frontend", email: "ana.souza@email.com" },
    { id: 2, nome: "Carlos Lima", cargo: "Designer UI/UX", email: "carlos.lima@email.com" },
    { id: 3, nome: "Mariana Alves", cargo: "Gerente de Projetos", email: "mariana.alves@email.com" },
    { id: 4, nome: "Rafael Santos", cargo: "Desenvolvedor Backend", email: "rafael.santos@email.com" }
];


localStorage.setItem('pessoas', JSON.stringify(pessoas))

const tbody = document.querySelector('#tabela tbody')

// 2. Função para obter dados
function obterPessoas() {
    return JSON.parse(localStorage.getItem('pessoas')) || []
}

// 3. Função para mostrar dados
function renderizarPessoas(pessoas) {
    tbody.innerHTML = '' // limpa antes de renderizar
    if (pessoas.length === 0) {
        const tr = document.createElement('tr')
        const td = document.createElement('td')
        td.colSpan = 3 // ocupa todas as colunas da tabela
        td.textContent = 'Nenhuma pessoa cadastrada'
        td.style.textAlign = 'center'
        tr.appendChild(td)
        tbody.appendChild(tr)
        return
    }
    pessoas.forEach(pessoa => {
        const tr = document.createElement('tr')

        const tdNome = document.createElement('td')
        tdNome.textContent = pessoa.nome

        const tdCargo = document.createElement('td')
        tdCargo.textContent = pessoa.cargo

        const tdEmail = document.createElement('td')
        tdEmail.textContent = pessoa.email

        tr.appendChild(tdNome)
        tr.appendChild(tdCargo)
        tr.appendChild(tdEmail)

        tbody.appendChild(tr)
    })
}

// 4. Função inicial
function inicializar() {
    const pessoas = obterPessoas()
    renderizarPessoas(pessoas)
}

document.addEventListener('DOMContentLoaded', inicializar)