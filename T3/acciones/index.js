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
  // listUL.innerHTML += `<li class='list-group-item animate__animated animate__fadeInRight'>Elemento ${contador}</li>`;
  // nodoLI.className = "list-group-item animate__animated animate__fadeInRight"
  /* let nodoLI = document.createElement("li");
  nodoLI.classList.add(
    "list-group-item",
    "animate__animated",
    "animate__fadeInRight",
  );
  nodoLI.innerText = `Elemento ${contador}`;

  let nodoBtn = document.createElement("button");
  nodoBtn.className = "btn-solid btn-styled theme-danger col ms-4";
  nodoBtn.innerText = "Eliminar";
 */

  let nodoLI = createNode(
    "li",
    "list-group-item animate__animated animate__fadeInRight",
    `Elemento ${contador}`,
  );

  let nodoBtn = createNode(
    "button",
    "btn-solid btn-styled theme-danger col ms-4",
    "Eliminar",
    () => {
      nodoLI.classList.remove("animate__fadeInRight");
      nodoLI.classList.add("animate__wobble");
      setTimeout(() => {
        nodoLI.classList.remove("animate__swing");
        nodoLI.classList.add("animate__fadeOutRight");
        setTimeout(() => {
          nodoLI.remove();
        }, 500);
      }, 700);
      // animacion 1 -> 0.5
      // animacion 2 -> 0.5
      // remove
      // nodoLI.remove();
      /* setTimeout(() => {
        console.log("Ejecucion correcta");
      }, 2000); */
      /* let interno = 0;
      let intervalo = setInterval(() => {
        console.log(`Ejecucion del elemento ${nodoLI.textContent}`);
        interno++;
        if (interno == 10) {
          clearInterval(intervalo);
        }
      }, 1000); */
    },
  );
  nodoLI.append(nodoBtn);
  listUL.append(nodoLI);

  contador++;
});
btnClear.addEventListener("click", (event) => {
  listUL.innerHTML = "";
});
btnDel.addEventListener("click", (event) => {
  listUL.remove();
});

function createNode(type, classList, text, listener) {
  let nodo = document.createElement(type);
  nodo.className = classList;
  nodo.innerText = text;
  if (listener != null) {
    nodo.addEventListener("click", listener);
  }
  return nodo;
}

function funcionPulsarBotonAdd(event) {}
