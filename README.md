# 🎨 Gerador de Cores Aleatórias

Um pequeno projeto desenvolvido com **HTML, CSS e JavaScript** que gera cores aleatórias e altera o fundo da página dinamicamente.

O objetivo do projeto é praticar **manipulação do DOM, eventos e geração de valores aleatórios em JavaScript**.

---

## 🚀 Funcionalidades

* 🎲 Geração de cores aleatórias
* 🎨 Alteração dinâmica do **background da página**
* 🔢 Exibição da cor atual na tela
* 🔄 Botão para gerar nova cor
* ♻️ Botão para restaurar a cor inicial

---

## 🕹️ Como usar

1. Abra a página no navegador.
2. Clique no botão **"Mudar"** para gerar uma nova cor.
3. O fundo da página mudará automaticamente.
4. A cor atual será exibida na tela.
5. Clique em **"Restart"** para voltar à cor inicial.

---

## 🧠 Lógica do projeto

O sistema gera valores aleatórios para **RGB** utilizando:

```javascript
Math.random()
```

Cada componente da cor é gerado entre **0 e 255**, formando uma cor RGB:

```javascript
rgb(red, green, blue)
```

Esses valores são então aplicados ao fundo da página usando:

```javascript
document.body.style.backgroundColor
```

---

## 🛠️ Tecnologias utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla JS)**

---

## 📂 Estrutura do projeto

```
gerador-de-cores/
│
├── index.html
├── style.css
└── script.js
```

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido para praticar:

* manipulação do **DOM**
* eventos em **JavaScript**
* geração de números aleatórios
* atualização dinâmica de estilos
* estruturação de pequenos projetos web

---

## 📌 Possíveis melhorias

* gerar cores em **HEX**
* adicionar botão **copiar cor**
* mostrar valores **RGB e HEX**
* gerar **paletas de cores**
* adicionar animações de transição

---

## 👨‍💻 Autor

Desenvolvido por **Pablo**

GitHub: https://github.com/Pablo-sltv-Dev
