const btnAdd = document.querySelector("#btn-add");
const btnDel = document.querySelector("#btn-del");
const btnFil = document.querySelector("#btn-fil");
const input = document.querySelector("input");
let valores = [];

btnAdd.addEventListener("click", () => {
  let nombre = input.value;
  if (nombre.length == 0) {
    alert("No hay datos para añadir");
  } else {
    // valores.push(nombre);
    valores.unshift(nombre);
    console.log(valores);
  }
});
btnDel.addEventListener("click", () => {
  valores.shift();
  console.log(valores);
});
btnFil.addEventListener("click", () => {
  /* valores.forEach((item, index) => {
    console.log(`${index} ${item}`);
  }); */

  // valores.find((item) => item == "Borja"); any o undefined
  valores.filter((item) => item.length == 4);
});
