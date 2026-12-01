// const btnAdd = document.getElementsByTagName("button");
const btnAdd = document.querySelector("#btn-add");
const btnDel = document.querySelector("#btn-del");
const btnClear = document.querySelector("#btn-clear");
const listUL = document.querySelector("ul");
var contador = 1;
// const btnAddClass = document.querySelectorAll(".col");
// const btnAddTag = document.querySelectorAll("button");

btnAdd.addEventListener("click", (event) => {
  // agrega un nodo a la ul
  listUL.innerHTML = `<li class='list-group-item'>Elemento ${contador}</li>`;
  contador++;
});
btnClear.addEventListener("click", (event) => {});
btnDel.addEventListener("click", (event) => {});

function funcionPulsarBotonAdd(event) {}
