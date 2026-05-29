let balance = 0;

function addTransaction() {
    const desc = document.getElementById("desc").value;
    const amount = document.getElementById("amount").value;

    if (desc === "" || amount === "") {
        return;
    }

    const numAmount = Number(amount);

    const li = document.createElement("li");

    // Decide type
    if (numAmount >= 0) {
        li.style.color = "lightgreen";
        balance += numAmount;
    } else {
        li.style.color = "salmon";
        balance += numAmount;
    }

    li.innerHTML = `
    <span>${desc}</span>
    <span>${numAmount}</span>
  `;

    document.getElementById("list").appendChild(li);

    document.getElementById("balance").innerText = balance;

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}