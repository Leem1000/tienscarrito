let cart = [];
let PrecioTotal = 0;

function AddItem() {
    const ItemName = document.getElementById("item-name").value;
    const ItemPrice = parseFloat(document.getElementById("item-price").value);
    const ItemQuantity = parseInt(document.getElementById("item-quantity").value);
    
    if (ItemName.trim() === "" || isNaN(ItemPrice) || ItemPrice <= 0 || isNaN(ItemQuantity) || ItemQuantity <= 0) {
        alert("Por favor ingrese un nombre, precio y cantidad válidos");
        return;
    }

    const existingItem = cart.find(item => item.name === ItemName && item.price === ItemPrice);

    if (existingItem) {
        existingItem.quantity += ItemQuantity;
    } else {
        const newItem = { name: ItemName, price: ItemPrice, quantity: ItemQuantity };
        cart.push(newItem);
    }

    PrecioTotal += ItemPrice * ItemQuantity;

    updateItemList();
    updateTotalPrice();

    document.getElementById("item-name").value = '';
    document.getElementById("item-price").value = '';
    document.getElementById("item-quantity").value = '1';
}

function updateItemList() {
    const ulItemList = document.getElementById("ulItemList");
    ulItemList.innerHTML = '';
    
    if (cart.length === 0) {
        ulItemList.innerHTML = '<li class="empty-cart">🛒 El carrito está vacío</li>';
        return;
    }
    
    cart.forEach((item, index) => {
        const liItem = document.createElement("li");
        liItem.className = "item";
        liItem.innerHTML = `
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            <div class="item-actions">
                <button onclick="AddQuantity(${index})" style="background:#3498db;color:white;">➕</button>
                <button onclick="DecreaseQuantity(${index})" style="background:#f39c12;color:white;">➖</button>
                <button onclick="RemoveItem(${index})" style="background:#e74c3c;color:white;">🗑️</button>
            </div>
        `;
        ulItemList.appendChild(liItem);
    });
}

function updateTotalPrice() {
    const totalPriceElement = document.getElementById("totalPrice");
    const totalPriceDisplay = document.getElementById("totalPriceDisplay");
    totalPriceElement.textContent = PrecioTotal.toFixed(2) + " USD";
    totalPriceDisplay.textContent = PrecioTotal.toFixed(2) + " USD";
}

function AddQuantity(index) {
    cart[index].quantity++;
    PrecioTotal += cart[index].price;
    updateItemList();
    updateTotalPrice();
}

function DecreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        PrecioTotal -= cart[index].price;
    } else {
        RemoveItem(index);
    }
    updateItemList();
    updateTotalPrice();
}

function RemoveItem(index) {
    const removedItem = cart.splice(index, 1)[0];
    PrecioTotal -= removedItem.price * removedItem.quantity;
    updateItemList();
    updateTotalPrice();
}

function clearCart() {
    if (confirm("¿Estás seguro de vaciar el carrito?")) {
        cart = [];
        PrecioTotal = 0;
        updateItemList();
        updateTotalPrice();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("El carrito está vacío. Agrega items primero.");
        return;
    }
    alert(`✅ Compra realizada!\nTotal a pagar: ${PrecioTotal.toFixed(2)} USD\n\nGracias por tu compra! 🎉`);
    cart = [];
    PrecioTotal = 0;
    updateItemList();
    updateTotalPrice();
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            alert(`Error al activar pantalla completa: ${err.message}`);
        });
        document.body.classList.add('fullscreen');
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            document.body.classList.remove('fullscreen');
        }
    }
}

document.addEventListener('fullscreenchange', () => {
    const btn = document.getElementById('fullscreenBtn');
    if (document.fullscreenElement) {
        btn.textContent = ' Salir Pantalla Completa';
    } else {
        btn.textContent = '📺 Pantalla Completa';
        document.body.classList.remove('fullscreen');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }
    if (e.key === 'Escape') {
        document.body.classList.remove('fullscreen');
    }
});

// Initialize
updateItemList();
updateTotalPrice();