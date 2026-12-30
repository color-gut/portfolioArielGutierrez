/**const: crear variable que no va a cambiar, botonTema: es el nombre que elijo para identificar el botón, document: representa el index, queryselector(): busca un elemento dentro del documento, #cambiar-tema: indica que buca el elemento que tiene ID */ 
const botonTema = document.querySelector("#cambiar-tema");
botonTema.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
});

