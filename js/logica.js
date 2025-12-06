document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica para el menú móvil (Responsividad)
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Ocultar el menú móvil al hacer clic en un enlace
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // 2. Lógica para el Envío de Formulario y Petición a la API
    const form = document.getElementById('reservation-form');
    const mensajeReserva = document.getElementById('mensaje-reserva');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Detener el envío real del formulario
        
        // Recolectar datos del formulario
        const formData = {
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value, // NUEVO CAMPO: Teléfono
            hora_entrega: document.getElementById('hora').value,
            detalle_pedido: document.getElementById('detalle_pedido').value,
        };

        // Mostrar mensaje de carga
        mensajeReserva.classList.remove('hidden', 'bg-red-100', 'bg-green-100', 'text-red-700', 'text-green-700');
        mensajeReserva.classList.add('bg-blue-100', 'text-blue-700', 'border-blue-300');
        mensajeReserva.innerHTML = 'Enviando pedido... Por favor, espere.';
        
        // URL de API de prueba para simular el envío POST
        const apiURL = 'https://jsonplaceholder.typicode.com/posts'; 
        
        try {
            const response = await fetch(apiURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            // Simular éxito (2xx status code)
            if (response.ok) {
                const data = await response.json();
                console.log('Pedido enviado con éxito:', data);
                
                // Mostrar mensaje de éxito
                mensajeReserva.classList.remove('bg-blue-100', 'text-blue-700', 'border-blue-300');
                mensajeReserva.classList.add('bg-green-100', 'text-green-700', 'border-green-300');
                mensajeReserva.innerHTML = '¡Pedido enviado con éxito! Recibirá su comida cerca de las: <strong>' + formData.hora_entrega + '</strong>. Nos contactaremos al <strong>' + formData.telefono + '</strong>.';
                form.reset(); // Limpiar formulario solo al éxito

            } else {
                // Simular error de servidor (4xx o 5xx)
                throw new Error(`Error en el servidor: ${response.status}`);
            }
        } catch (error) {
            console.error('Error al enviar el pedido:', error);
            
            // Mostrar mensaje de error
            mensajeReserva.classList.remove('bg-blue-100', 'text-blue-700', 'border-blue-300');
            mensajeReserva.classList.add('bg-red-100', 'text-red-700', 'border-red-300');
            mensajeReserva.innerHTML = `Ocurrió un error al procesar su pedido. Intente de nuevo. Detalle: ${error.message}`;
        } finally {
            // Ocultar el mensaje después de 7 segundos
            setTimeout(() => {
                mensajeReserva.classList.add('hidden');
            }, 7000);
        }
    });
});