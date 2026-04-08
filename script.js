const apiKey = "6aa0ad41";

fetch(`https://www.omdbapi.com/?i=tt1837492&apikey=${apiKey}`)
  .then((response) => response.json())
  .then((film) => {
    document.querySelector("#name").textContent = film.Title;
    document.querySelector("#poster").src = film.Poster;
    document.querySelector("#released").textContent =
      `Lançada em: ${film.Released}`;

    const totalSeasons = parseInt(film.totalSeasons);
    const container = document.querySelector("#temporadas");

    let totalEpisodios = 0;
    let temporadasCarregadas = 0;

    for (let i = 1; i <= totalSeasons; i++) {

      fetch(`https://www.omdbapi.com/?i=tt1837492&Season=${i}&apikey=${apiKey}`)
        .then(res => res.json())
        .then(data => {

          totalEpisodios += data.Episodes.length;
          temporadasCarregadas++;

          const linha = document.createElement("div");
          linha.classList.add("temporada");


          const titulo = document.createElement("span");
          titulo.textContent = `T${i}`;
          titulo.classList.add("label-temporada");

          linha.appendChild(titulo);

          data.Episodes.forEach((ep, index) => {
            const celula = document.createElement("div");
            celula.classList.add("episodio");

            let nota = ep.imdbRating !== "N/A" ? parseFloat(ep.imdbRating) : 0;

            celula.textContent = nota > 0 ? nota : "-";
            celula.style.backgroundColor = getCor(nota);


            celula.title = `Episódio ${index + 1}`;

            linha.appendChild(celula);
          });

          container.appendChild(linha);


          if (temporadasCarregadas === totalSeasons) {
            document.querySelector("#totalEps").textContent =
              `Total de episódios: ${totalEpisodios}`;
          }
        });
    }
  })
  .catch((error) => {
    console.log(error);
  });


function getCor(nota) {
  if (nota >= 9) return "#2ecc71";   
  if (nota >= 8) return "#f1c40f";   
  return "#e74c3c"; 
}