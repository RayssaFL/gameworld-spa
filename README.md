# 🎮 GameWorld SPA
<img src="gameworld/GameWorld.png"/>

## 📌 Sobre o projeto

Este projeto consiste em uma **Single Page Application (SPA)** desenvolvida com React utilizando Vite.
A aplicação permite visualizar um catálogo de jogos, acessar detalhes e gerenciar uma lista de favoritos.

---

## 🎯 Tema

Catálogo de jogos digitais com sistema de favoritos.

---

## 🚀 Funcionalidades

* 📋 Listagem de jogos
* 🔍 Visualização de detalhes de cada jogo
* ⭐ Adicionar e remover jogos dos favoritos
* 📂 Página dedicada para favoritos
* 🔄 Navegação entre páginas sem recarregar (SPA)

---

## 🛠️ Tecnologias utilizadas

* React
* Vite
* React Router DOM
* React Bootstrap

---

## 🧠 Conceitos aplicados

* Componentização
* Gerenciamento de estado com `useState`
* Efeitos colaterais com `useEffect`
* Roteamento com rotas dinâmicas
* Reutilização de componentes

---

## 🗂️ Estrutura do projeto

```
src/
  components/
    Navbar.jsx
    Layout.jsx
    GameCard.jsx
    GameList.jsx
    FavoriteButton.jsx
  pages/
    Home.jsx
    Detail.jsx
    Extra.jsx
    About.jsx
  data/
    games.js
```

---

## ▶️ Como executar o projeto

1. Clone o repositório:

```
git clone https://github.com/RayssaFL/gameworld-spa.git
```

2. Acesse a pasta do projeto:

```
cd pratica-2
```

3. Instale as dependências:

```
npm install
```

4. Execute o projeto:

```
npm run dev
```

---

## 📄 Rotas da aplicação

* `/` → Página inicial com listagem de jogos
* `/detalhe/:id` → Página de detalhes do jogo
* `/extra` → Página de favoritos
* `/sobre` → Informações sobre o projeto

---

## 💡 Observações

Este projeto foi desenvolvido como atividade prática com foco em conceitos fundamentais de desenvolvimento front-end com React.

---

## 👩‍💻 Autor(a)

Rayssa Fialho
