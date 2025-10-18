const form = document.getElementById("tdForm");
const input = document.getElementById("tdInput");
const errorMessage = document.getElementById("error");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const nilaiInput = input.value.trim();

    if (input.value.trim() === ""){
    errorMessage.textContent = "Field tidak boleh kosong";
    input.classList.add("invalid");
    return;
} else {
    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

const itemBaru = document.createElement("li");
itemBaru.textContent = nilaiInput;

const tombolDone = document.createElement("button");
tombolDone.textContent = "Done yeay!";

tombolDone.addEventListener("click", function() {
    itemBaru.classList.toggle("done");
});

itemBaru.appendChild(tombolDone);

list.append(itemBaru);

input.value = "";
});
