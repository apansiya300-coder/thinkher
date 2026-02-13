function showForm() {
    document.getElementById("formBox").style.display = "block";
}

function addItem() {
    let item = document.getElementById("item").value;
    let location = document.getElementById("location").value;
    let type = document.getElementById("type").value;

    if (item === "" || location === "") {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.innerText = type + " - " + item + " at " + location;

    document.getElementById("list").appendChild(li);

    document.getElementById("item").value = "";
    document.getElementById("location").value = "";
}
