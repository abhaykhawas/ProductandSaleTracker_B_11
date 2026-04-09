let stock = [];
let sales = [];


function addStock() {
    let name = document.getElementById('itemName').value;
    let cost = document.getElementById('costPrice').value;
    let sell = document.getElementById('sellingPrice').value;
    let qty = document.getElementById('stockQty').value;

    stock.push({ name, cost, sell, qty })

    renderStock()
    updateDropdown()
}

function renderStock() {
    let table = document.getElementById('stockTable')
    table.innerHTML = '';

    stock.forEach((item, index) => {
        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>${item.cost}</td>
                <td>${item.sell}</td>
                <td><button onclick="deleteStock(${index})">Delete</button></td>
            </tr>
        `
    })
}

function deleteStock(index) {
    stock.splice(index, 1)
    renderStock()
    updateDropdown()
}

function updateDropdown() {
    let dropdown = document.getElementById('saleItem');
    dropdown.innerHTML = "";

    stock.forEach((item, index) => {
        dropdown.innerHTML += `<option value={${index}}>${item.name}</option>`
    })
}