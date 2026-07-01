let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function add() {
    count += 1
    countEl.textContent = count
}

//Used the textContent so the spaces would show in the previous entries section. If I used innerText, the spaces would not show up.
function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}
