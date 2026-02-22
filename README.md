# CRUD READ - Projeto de Estudo

Este projeto é um **exercício de JavaScript** focado na parte **READ** do CRUD.  
Ele permite **ler e exibir dados de pessoas** em uma tabela HTML, usando renderização dinâmica.

Demo: https://note-salaf.github.io/crud-read-js/

---

## 💻 Funcionalidades

- Armazena um array de pessoas com:
  - `id`
  - `nome`
  - `cargo`
  - `email`
- Lê os dados do `localStorage` ou do array inicial
- Renderiza dinamicamente os dados em uma tabela
- Mostra mensagem caso a lista esteja vazia
- Separação clara de funções:
  - `obterPessoas()` → lê dados
  - `renderizarPessoas()` → exibe dados no DOM
  - `inicializar()` → orquestra o fluxo

---

## 🛠 Tecnologias

- HTML
- CSS (mínimo para tabela)
- JavaScript (vanilla)

---

## 📂 Estrutura do projeto
```
/crud-read-js
├── index.html
├── script.js
└── style.css
```
📌 Observações

Este projeto é somente para leitura (READ), não inclui adicionar, editar ou remover registros.


Serve como base para evoluir futuramente para CRUD completo.

