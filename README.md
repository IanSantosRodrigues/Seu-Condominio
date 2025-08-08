# Projeto SeuCondominio - Gerenciador de Tarefas

Este projeto é uma aplicação de gerenciamento de tarefas (CRUD) desenvolvida como parte de um desafio de processo seletivo. A aplicação permite criar, visualizar, editar e excluir tarefas, além de adicionar comentários a cada uma delas.

Este projeto foi gerado com [Angular CLI](https://github.com/angular/angular-cli) versão 20.1.4.

## Tecnologias Utilizadas

* **Frontend:**
    * Angular (v17+)
    * TypeScript
    * Bootstrap 5 para estilização e responsividade
    * SCSS para estilos personalizados
    * Font Awesome para iconografia
* **Backend (Simulado):**
    * `json-server` para criar uma API RESTful a partir de um arquivo `db.json`.
* **Ambiente de Desenvolvimento:**
    * Node.js
    * Angular CLI

## Pré-requisitos

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:
* [Node.js](https://nodejs.org/en/) (versão LTS recomendada)
* [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)
* [Git](https://git-scm.com/)

## Instalação

1.  Clone o repositório para a sua máquina local:
    ```bash
    git clone https://github.com/IanSantosRodrigues/Seu-Condominio.git
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd seu-condominio
    ```
3.  Instale todas as dependências do projeto:
    ```bash
    npm install
    ```

## Executando a Aplicação (Servidor de Desenvolvimento)

Para executar este projeto, você precisará de **dois terminais abertos** simultaneamente: um para o backend (API) e outro para o frontend (Angular).

#### 1. Backend (API Simulada)

No primeiro terminal, inicie o `json-server` para servir os dados do arquivo `db.json`.

```bash
npm run api
```
O servidor da API estará rodando em `http://localhost:3000/`.

#### 2. Frontend (Aplicação Angular)

No segundo terminal, inicie o servidor de desenvolvimento do Angular.

```bash
ng serve
```

Abra seu navegador e acesse `http://localhost:4200/`. A aplicação será recarregada automaticamente se você modificar qualquer um dos arquivos de origem.

## Estrutura do Projeto

O código-fonte da aplicação está localizado na pasta `src/app/` e segue uma estrutura baseada em componentes:

* `src/app/components/`: Contém os componentes reutilizáveis da aplicação.
    * `tarefas-lista/`: Componente principal que exibe a lista de tarefas no formato de acordeão.
    * `tarefas-form/`: Formulário modal reutilizável para criar e editar tarefas.
    * `comentarios/`: Componente encapsulado para exibir e adicionar comentários a uma tarefa.
* `src/app/services/`: Contém os serviços do Angular.
    * `tarefa.service.ts`: Serviço responsável por toda a comunicação HTTP com a API (buscar, criar, atualizar e deletar dados).

## Comandos Úteis do Angular CLI

#### Gerar Componentes

Para gerar um novo componente, utilize o comando:
```bash
ng generate component nome-do-componente
```

#### Build do Projeto

Para compilar o projeto para produção, execute:
```bash
ng build
```
Os artefatos da compilação serão armazenados no diretório `dist/`. O build de produção otimiza a aplicação para a melhor performance.

#### Executar Testes Unitários

Para executar os testes unitários com o [Karma](https://karma-runner.github.io), utilize o seguinte comando:
```bash
ng test
```

## Mais Ajuda

Para obter mais ajuda sobre o Angular CLI, visite a página oficial [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).# Seu-Condominio
# Seu-Condominio
