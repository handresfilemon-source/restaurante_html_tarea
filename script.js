const menuItems = [
    { id: 1, nombre: 'Dedos de Queso', precio: 85,  },
    { id: 2, nombre: 'Pizza de Boneless', precio: 180,  },
    { id: 3, nombre: 'Pizza de Carnes Frías', precio: 165, },
    { id: 4, nombre: 'Boneless Cajun', precio: 120, }
];

const menuContainer = document.getElementById('menu');
const statusContainer = document.getElementById('status-container');

// 1. Cargar el menú dinámicamente
function renderMenu() {
    menuItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.nombre}">
            <div class="card-info">
                <h3>${item.nombre}</h3>
                <p>$${item.precio}.00</p>
            </div>
        `;
        card.onclick = () => ordenarPlatillo(item.nombre);
        menuContainer.appendChild(card);
    });
}

// 2. Función asíncrona que simula la cocina
function cocinar(nombre) {
    return new Promise((resolve) => {
        const tiempoCoccion = Math.floor(Math.random() * 3000) + 2000; // Entre 2 y 5 seg
        setTimeout(() => {
            resolve(`✅ ¡Tu **${nombre}** está listo! ¡A comer!`);
        }, tiempoCoccion);
    });
}

// 3. Manejador del pedido
async function ordenarPlatillo(nombre) {
    // Limpiar placeholder
    if(statusContainer.querySelector('.placeholder')) statusContainer.innerHTML = '';

    const msgElement = document.createElement('div');
    msgElement.className = 'status-msg';
    msgElement.innerHTML = `👨‍🍳 Preparando **${nombre}**...`;
    statusContainer.appendChild(msgElement);

    // Esperar a que la promesa se resuelva
    const resultado = await cocinar(nombre);
    
    // Actualizar el mensaje cuando esté listo
    msgElement.innerHTML = resultado;
    msgElement.style.borderLeftColor = "#4CAF50"; // Cambiar a verde
}

renderMenu();