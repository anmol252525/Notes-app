let btn = document.getElementById("btn");
let storednotes = [];

btn.addEventListener("click", function () {
  let notes = document.getElementById("notes").value;
  if (notes.trim() !== "") {
    storednotes.push(notes);
    document.getElementById("notes").value = "";
    console.log(storednotes);
  }
});

let btn2 = document.getElementById("btn2");

btn2.addEventListener("click", function () {
  document.getElementById("display").innerHTML = `${storednotes.join("<br>")}`;
});

let btn3 = document.getElementById("btn3");

btn3.addEventListener("click", function () {
  storednotes.pop();
  document.getElementById("display").textContent = "";
});
