function ejercicio3() {
  const h2 = document.querySelector("h2");
  console.log(h2.textContent);
}
function ejercicio4() {
  document.querySelectorAll("p").forEach(p => {
    p.textContent = "Texto actualizado dinámicamente";
  });
}
function ejercicio5() {
  const img = document.querySelector("img");
  img.src = "https://via.placeholder.com/200";
  img.alt = "Imagen cambiada desde JS";
}
function ejercicio6() {
  document.querySelectorAll("li").forEach(li => {
    li.classList.add("resaltado");
    li.classList.remove("oculto");
  });
}
function ejercicio7() {
  const ul = document.getElementById("miLista");
  for (const li of ul.children) {
    console.log(li.textContent);
  }
}
function ejercicio8() {
  const colores = ["lightblue", "lightgreen", "pink", "yellow", "orange"];
  document.querySelectorAll("div").forEach((div, i) => {
    div.style.backgroundColor = colores[i % colores.length];
  });
}
function ejercicio9() {
  const p = document.createElement("p");
  p.textContent = "Elemento insertado con JS";
  document.body.appendChild(p);
}
function ejercicio10() {
  const h3 = document.createElement("h3");
  h3.textContent = "Título h3 creado con JS";
  
  const primerP = document.querySelector("p");
  primerP.before(h3);
}
function ejercicio11() {
  const ul = document.createElement("ul");

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Elemento ${i}`;
    ul.appendChild(li);
  }

  document.querySelector("section").appendChild(ul);
}
function ejercicio12() {
  const p = document.querySelector("p");
  const div = document.createElement("div");
  div.textContent = "Párrafo reemplazado";
  p.replaceWith(div);
}
function ejercicio13() {
  const ps = document.querySelectorAll("p");
  if (ps.length > 0) {
    ps[ps.length - 1].remove();
  }
}
function ejercicio14() {
  document.getElementById("contenido").innerHTML = "";
}
function ejercicio15() {
  const article = document.querySelector("article");
  const clon = article.cloneNode(true);
  document.querySelector("main").appendChild(clon);
}
function ejercicio16() {
  const ul = document.querySelector("ul");
  const ultimo = ul.lastElementChild;
  ul.prepend(ultimo);
}
function ejercicio17() {
  const cont = document.getElementById("contenedor");
  const lista = Array.from(cont.querySelectorAll("p"));

  lista.sort((a, b) => a.textContent.localeCompare(b.textContent));

  lista.forEach(p => cont.appendChild(p));
}
function ejercicio18() {
  document.querySelectorAll("section").forEach((sec, i) => {
    sec.dataset.index = i;
  });
}
function ejercicio19() {
  const cantidad = document.querySelectorAll("div").length;

  const p = document.createElement("p");
  p.textContent = `Hay ${cantidad} <div> en el documento`;

  document.body.appendChild(p);
}
function ejercicio20() {
  const ul = document.createElement("ul");

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = "Nivel interno";
    li.appendChild(span);
    ul.appendChild(li);
  }

  document.body.appendChild(ul);
}
function ejercicio21() {
  const cont = document.getElementById("contenedor");

  for (let i = 1; i <= 3; i++) {
    const p = document.createElement("p");
    p.textContent = `Párrafo ${i}`;
    cont.appendChild(p);
  }

  if (cont.children[1]) {
    cont.children[1].remove();
  }
}
function ejercicio22() {
  const section = document.querySelector("section");

  const viejoH2 = section.querySelector("h2");
  if (viejoH2) viejoH2.remove();

  const h2 = document.createElement("h2");
  h2.textContent = "Título nuevo";
  section.appendChild(h2);

  const p = document.createElement("p");
  p.textContent = "Descripción generada";
  section.appendChild(p);

  const ul = document.createElement("ul");
  for (let i = 1; i <= 3; i++) {
    const li = document.createElement("li");
    li.textContent = `Ítem ${i}`;
    ul.appendChild(li);
  }

  section.appendChild(ul);
}
