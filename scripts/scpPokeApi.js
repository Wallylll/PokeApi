const pokedex = document.querySelector("#pokedex");

fetch("https://pokeapi.co/api/v2/pokemon/")
    .then(response => response.json())
    .then(dados =>{
        console.log(dados);
    })
    .catch(erro => {
        console.log("Erro de requisição" + erro);
    });

const temaplate = ()=>{
    `
        <div>
            <img scr="${url}" alt="" class="ill">
            <h2 class="nm">${pName}</h2>
            <p class="tp">$ 
    `
}