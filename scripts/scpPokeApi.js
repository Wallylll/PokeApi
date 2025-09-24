const pokedex = document.querySelector("#pokedex");

function getPokeApi(){
    fetch("https://pokeapi.co/api/v2/pokemon/")
    .then(response => response.json())
    .then(dados =>{
        console.log(dados);
    })
    .catch(erro => {
        console.log("Erro de requisição" + erro);
    });

}
const temaplate = (url, pName, type)=>{
    `
        <div>
            <img scr="${url}" alt="" class="ill">
            <h2 class="nm">${pName}</h2>
            <p class="tp">${type}</p>
        </div>
    `
}

const click = document.querySelector("#click");
click.addEventListener("click", ()=>{
    getPokeApi();
})