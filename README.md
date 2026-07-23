# Automação de Testes de API com Cypress - GoRest

Este projeto foi desenvolvido para demonstrar uma estrutura de automação de testes de API utilizando Cypress. Para isso utilizei a API pública do GoRest (`https://gorest.co.in/public/v2`), que permite criar, consultar, atualizar e excluir usuários.

A ideia foi construir uma suíte organizada, reutilizável e com boas práticas, simulando um projeto real de automação.

---

# Tecnologias utilizadas

- Cypress
- JavaScript
- Node.js
- Faker (geração de dados)
- Mochawesome (relatórios)

---

# Como executar

## Pré-requisitos

- Node.js 18 ou superior
- Um token de acesso do GoRest

O token pode ser criado gratuitamente em:

https://gorest.co.in/

Depois basta acessar:

**My Account → Access Tokens**

---

## Instalação

```bash
npm install
```

Caso esteja em uma rede corporativa ou utilizando proxy, o download do Cypress pode falhar durante a instalação. Em uma conexão comum isso normalmente não acontece.

---

## Configurando o token

O token não faz parte do projeto e não deve ser enviado para o Git.

Você pode configurar de duas formas.

### Variável de ambiente

```bash
export CYPRESS_GOREST_TOKEN="seu_token"
```

### Ou utilizando um arquivo local

```bash
cp cypress.env.json.example cypress.env.json
```

Depois basta adicionar o token dentro do arquivo.

---

# Executando os testes

```bash
npm test
```

Executa toda a suíte em modo headless.

Ou:

```bash
npm run test:headed
```

Executa mostrando o navegador.

Também é possível abrir o Cypress:

```bash
npm run test:open
```

Após a execução serão gerados:

- relatório HTML
- vídeos
- screenshots em caso de falha

---

# Estrutura do projeto

```
cypress/
  e2e/api/
    01-auth.cy.js
    02-create-user.cy.js
    03-update-user.cy.js
    04-pagination-filters.cy.js
    05-chained-calls.cy.js
    06-delete-user.cy.js
    07-bonus-scenarios.cy.js

  support/
    commands.js
    data-factory.js
    e2e.js

cypress.config.js
```

Procurei separar cada cenário em um arquivo diferente para facilitar manutenção e leitura.

Também centralizei funções repetidas dentro dos comandos customizados para evitar duplicação de código.

---

# Cenários automatizados

Durante o desenvolvimento levei em consideração que a API do GoRest é pública e compartilhada por todos. Por isso, os testes não dependem de IDs fixos nem de registros já existentes.

Os principais cenários implementados foram:

## Autenticação

- Token válido
- Token inválido
- Requisição sem token

---

## Criação de usuários

- Criação com sucesso
- Validação da persistência através de um GET
- Dados gerados dinamicamente com Faker

---

## Atualização

- Atualização parcial utilizando PATCH
- Validação de que apenas o campo informado foi alterado
- Cenários negativos retornando 422

---

## Paginação e filtros

Foram validados:

- paginação
- filtros por gênero
- filtros por status

Sem depender da quantidade total de registros, já que ela muda constantemente.

---

## Fluxo completo

Foi criado um fluxo completo envolvendo:

Usuário → Post → Comentário

Ao final o teste valida se todos os relacionamentos realmente foram persistidos.

---

## Exclusão

Após excluir um usuário, o teste faz uma nova consulta para garantir que o recurso realmente deixou de existir.

Também validei a tentativa de excluir novamente o mesmo registro.

---

## Cenários extras

Além do solicitado, implementei alguns cenários negativos como:

- campos obrigatórios ausentes
- e-mail inválido
- e-mail duplicado
- recurso inexistente
- exclusão sem autenticação

---

# Boas práticas utilizadas

Durante a implementação procurei deixar o projeto o mais próximo possível de algo que seria utilizado em um ambiente real.

Algumas práticas adotadas:

- comandos customizados para evitar repetição
- geração dinâmica de dados com Faker
- limpeza automática dos registros criados
- token fora do repositório
- validação por estrutura dos objetos sempre que possível
- tratamento de rate limit (429)
- retries configurados para reduzir falhas ocasionais
- geração automática de relatórios, vídeos e screenshots

---

# Evidências

Após executar os testes serão gerados:

```
cypress/reports/
```

Relatório HTML da execução.

```
cypress/videos/
```

Vídeos de cada execução.

```
cypress/screenshots/
```

Capturas de tela em caso de falha.

Esses arquivos não fazem parte do código-fonte e ficam ignorados pelo Git.