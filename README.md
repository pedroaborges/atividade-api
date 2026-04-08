Fazendo o uso de api
# 🎬 Projeto: Ratings de Série com OMDb

## 📌 Descrição

Este projeto utiliza **HTML, CSS e JavaScript** para buscar dados de uma série na API OMDb e exibir essas informações na tela.

---

## 🧠 O que foi feito

* Foi feita uma requisição para a API da série

* Foram exibidos:

  * Nome
  * Poster
  * Data de lançamento

* O código pegou o número de temporadas da série

* Para cada temporada:

  * Foi feita uma nova requisição na API
  * Foram obtidos os episódios e suas notas (imdbRating)

* Os dados foram organizados em formato de **matriz**, onde:

  * Cada linha representa uma temporada
  * Cada coluna representa um episódio

---

## 🎨 Visualização

* Cada episódio é mostrado como um quadrado
* A cor representa a nota:

  * Verde → nota alta
  * Amarelo → nota média
  * Vermelho → nota baixa

---

## 📊 Extras

* Foi calculado o total de episódios da série
* Foi adicionado tooltip com o número do episódio

---

## 🚀 Tecnologias usadas

* HTML
* CSS
* JavaScript
* Fetch API
* OMDb API

---
