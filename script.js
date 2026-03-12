document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica del Menú Lateral
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.nav-menu a');

    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Cerrar menú al hacer click en un link (para móvil)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    });

    // 2. Lógica del Chatbot
    const openChat = document.getElementById('openChat');
    const closeChat = document.getElementById('closeChat');
    const chatWindow = document.getElementById('chatWindow');
    const sendMessage = document.getElementById('sendMessage');
    const userInput = document.getElementById('userInput');
    const chatMessages = document.getElementById('chatMessages');

    openChat.addEventListener('click', () => {
        chatWindow.style.display = 'flex';
        openChat.style.display = 'none';
    });

    closeChat.addEventListener('click', () => {
        chatWindow.style.display = 'none';
        openChat.style.display = 'block';
    });

    const addMessage = (text, type) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('msg', type);
        msgDiv.innerText = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleBotResponse = (text) => {
        const input = text.toLowerCase();
        let response = "Lo siento, no entiendo tu pregunta. ¿Podrías intentar con 'vuelos', 'equipaje' o 'reserva'?";

        if (input.includes('vuelo') || input.includes('destino')) {
            response = "¡Tenemos vuelos a Metrópolis Neón e Isla Paraíso saliendo hoy mismo! ✈️";
        } else if (input.includes('hola')) {
            response = "¡Hola! Bienvenido a AirLineButterfly. ¿A dónde quieres volar hoy? 🦋";
        } else if (input.includes('equipaje')) {
            response = "En Butterfly, permitimos una maleta de mano de 10kg gratis en todos tus vuelos coloridos.";
        } else if (input.includes('reserva')) {
            response = "Puedes reservar en la sección de 'Reserva tu Vuelo' arriba. ¡Es muy fácil!";
        }

        setTimeout(() => addMessage(response, 'bot'), 600);
    };

    sendMessage.addEventListener('click', () => {
        const text = userInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            userInput.value = '';
            handleBotResponse(text);
        }
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage.click();
    });

    // 3. Animación suave de scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});