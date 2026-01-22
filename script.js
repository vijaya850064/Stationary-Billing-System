let orderList = [];
let totalPrice = 0;

function addItem(name, price, quantity) {
    quantity = parseInt(quantity);
    if (quantity > 0) {
        orderList.push({ name, price, quantity });
        totalPrice += price * quantity;
        updateOrderList();
    }
}

function updateOrderList() {
    const orderListElement = document.getElementById('order-list');
    orderListElement.innerHTML = '';
    orderList.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.quantity} - Rs.${(item.price * item.quantity).toFixed(2)}`;
        orderListElement.appendChild(li);
    });
    document.getElementById('total-price').textContent = totalPrice.toFixed(2);
}

function generateBill() {
    const finalBillingList = document.getElementById('final-billing-list');
    finalBillingList.innerHTML = '';
    orderList.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.quantity} - Rs.${(item.price * item.quantity).toFixed(2)}`;
        finalBillingList.appendChild(li);
    });
    document.getElementById('final-total-price').textContent = totalPrice.toFixed(2);
    document.querySelector('.final-billing-summery').style.display = 'block';
}

function clearOrder() {
    orderList = [];
    totalPrice = 0;
    updateOrderList();
    document.querySelector('.final-billing-summery').style.display = 'none';
}
