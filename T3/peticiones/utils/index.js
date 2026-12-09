const btn = document.querySelector("#btnUser");
const input = document.querySelector("#inputUser");
const colMasc = document.querySelector("#colMasc");
const colFem = document.querySelector("#colFem");

let url = "https://randomuser.me/api/?results=";

btn.addEventListener("click", () => {
  colFem.innerHTML = "";
  colMasc.innerHTML = "";
  let numberUser = input.value;
  fetch(url + numberUser)
    .then((data) => data.json())
    .then((dataJSON) => {
      dataJSON.results.forEach((item) => {
        let nodo = `<div class="col">
    <div class="card">
      <h4 class="card-title">${item.name.first} >${item.name.last} </h4>
      <img src="${item.picture.medium}" class="card-img-top" alt="...">
      <span>${item.email}</span>
    <button class='btn'>Fav</button>
      </div>
    </div>
  </div>`;

        if (item.gender == "male") {
          colMasc.innerHTML += nodo;
        } else if (item.gender == "female") {
          colFem.innerHTML += nodo;
        }
      });
    });
});

/*
fetch(url)
  .then((data) => {
    return data.json();
  })
  .then((dataJSON) => {
    dataJSON.results.forEach((element) => {
      console.log(
        `${element.name.title} ${element.name.first} ${element.phone}`,
      );
    });
  })
  .catch(() => {
    console.log("contestacion incorrecta");
  });*/
