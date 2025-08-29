const herois = [
  {nome: "Bulbasaur", xp: 500, img:"./src/img/Bulbasaur.png"},
  {nome: "Chamander", xp: 1500, img:"./src/img/Chamander.png"},
  {nome: "Ivysaur", xp: 3000, img:"./src/img/Ivysaur.png"},
  {nome: "Blastoise", xp: 6000, img:"./src/img/Blastoise.png"},
  {nome: "Pikachu", xp: 7500, img:"./src/img/Pikachu.png"},
  {nome: "Squirtle", xp: 8500, img:"./src/img/Squirtle.png"},
  {nome: "Raichu", xp: 9500, img:"./src/img/Raichu.png"},
  {nome: "Charizard", xp: 10500, img:"./src/img/Charizard.png"},
  {nome: "Butterfree", xp: 11000, img:"./src/img/Butterfree.png"}
];

const cardsContainer = document.getElementById("cards");

// Criando cartas interativas
herois.forEach(hero => {
  const card = document.createElement("div");
  card.className = "pikachu-card";
  card.innerHTML = `<img src="${hero.img}" alt="${hero.nome}"><p>${hero.nome}</p>`;
  
  // Ao clicar no card, preenche nome e XP nos inputs
  card.onclick = () => {
    document.getElementById("nome").value = hero.nome;
    document.getElementById("xp").value = hero.xp;
    document.getElementById("resultado").innerHTML = ""; // limpa resultado
  }

  cardsContainer.appendChild(card);
});

// Função Classificar
function classificar() {
  const nome = document.getElementById("nome").value;
  const xp = parseInt(document.getElementById("xp").value);
  const resultado = document.getElementById("resultado");
  let nivel = "";
  let imagem = "";

  if (!nome || isNaN(xp)) {
    resultado.innerHTML = "<p>Preencha os campos corretamente!</p>";
    return;
  }

  if (xp < 1000) nivel = "Ferro";
  else if (xp >= 1001 && xp <= 2000) nivel = "Bronze";
  else if (xp >= 2001 && xp <= 5000) nivel = "Prata";
  else if (xp >= 5001 && xp <= 7000) nivel = "Ouro";
  else if (xp >= 7001 && xp <= 8000) nivel = "Platina";
  else if (xp >= 8001 && xp <= 9000) nivel = "Ascendente";
  else if (xp >= 9001 && xp <= 10000) nivel = "Imortal";
  else nivel = "Radiante";

  const heroImg = herois.find(h => h.nome === nome);
  imagem = heroImg ? heroImg.img : "https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png";

  resultado.innerHTML = `
    <div class="nivel-card ${nivel}">
      <img src="${imagem}" alt="${nivel}">
      <p>O Herói de nome <strong>${nome}</strong> está no nível de <strong>${nivel}</strong></p>
    </div>
  `;
}

// Limpar campos
function limpar() {
  document.getElementById("nome").value = "";
  document.getElementById("xp").value = "";
  document.getElementById("resultado").innerHTML = "";
}