const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputValue = input.value.trim();

    if (inputValue === "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    }

    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    const li = document.createElement("li");
    li.textContent = inputValue;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("delete-btn");

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation(); 
        li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
});
