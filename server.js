function addItem() {
    let input = document.getElementById("newItem");
    let value = input.value;

    if (value === "") return;

    let li = document.createElement("li");
    li.textContent = value;

    let btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(btn);

    document.getElementById("hobbyList").appendChild(li);

    input.value = "";
}

function submitForm(event) {
    event.preventDefault();
    alert("Form submitted successfully!");
}

function updateDateTime() {
    let now = new Date();
    let options = {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById("dateTime").textContent = now.toLocaleString('en-IN', options);
}

setInterval(updateDateTime, 1000);
updateDateTime();