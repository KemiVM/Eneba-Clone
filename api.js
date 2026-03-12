// api.js - Gestión de videojuegos e interactividad de la portada

/* ==========================================
   1. LÓGICA DEL CARRUSEL DE PORTADA
   ========================================== */
function iniciarCarrusel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let slideActual = 0;
    const maxSlides = slides.length - 1;
    let intervaloCarrusel; // Para guardar el temporizador

    // Función que muestra una diapositiva concreta
    const irASlide = (indice) => {
        // Quitamos la clase "active" a todos
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Se la ponemos solo al que toca
        slides[indice].classList.add('active');
        dots[indice].classList.add('active');
    };

    // Función para pasar a la siguiente diapositiva
    const siguienteSlide = () => {
        slideActual = slideActual === maxSlides ? 0 : slideActual + 1;
        irASlide(slideActual);
    };

    // Función para volver a la diapositiva anterior
    const anteriorSlide = () => {
        slideActual = slideActual === 0 ? maxSlides : slideActual - 1;
        irASlide(slideActual);
    };

    // Empezar el temporizador automático (cambia cada 5 segundos)
    const iniciarTemporizador = () => {
        intervaloCarrusel = setInterval(siguienteSlide, 5000);
    };

    // Si el usuario hace clic, paramos el temporizador temporalmente para no molestarle
    const reiniciarTemporizador = () => {
        clearInterval(intervaloCarrusel);
        iniciarTemporizador();
    };

    // Eventos al hacer clic en las flechas
    nextBtn.addEventListener('click', () => {
        siguienteSlide();
        reiniciarTemporizador();
    });

    prevBtn.addEventListener('click', () => {
        anteriorSlide();
        reiniciarTemporizador();
    });

    // Eventos al hacer clic en los puntitos de abajo
    dots.forEach((dot, indice) => {
        dot.addEventListener('click', () => {
            slideActual = indice;
            irASlide(slideActual);
            reiniciarTemporizador();
        });
    });

    // Arrancamos el carrusel automático
    iniciarTemporizador();
}


/* ==========================================
   2. OBTENCIÓN DE JUEGOS DESTACADOS MOCK 
   ========================================== */
/**
 * Inyecta en el HTML los juegos destacados simulados
 */
async function cargarJuegosDestacados() {
    const contenedor = document.querySelector('#destacados .grid-container');
    
    // Mostramos un mensaje de carga divertido (dura apenas un momento, pero queda realista)
    contenedor.innerHTML = '<p style="text-align:center; grid-column: 1 / -1; color: var(--accent-color);">Buscando el mejor loot en la base de datos...</p>';

    try {
        // Simulamos un retraso de medio segundo para que parezca una carga real a internet
        await new Promise(resolve => setTimeout(resolve, 600));

        // Array "Mock" (Simulación) de la respuesta de la API
        const juegos = [
            {
                name: "Elden Ring: Shadow of the Erdtree",
                background_image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
                rating: 4.8,
                platforms: [{platform: {name: "PC"}}, {platform: {name: "PS5"}}, {platform: {name: "Xbox Series X"}}]
            },
            {
                name: "Cyberpunk 2077: Phantom Liberty",
                background_image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg",
                rating: 4.6,
                platforms: [{platform: {name: "PC"}}, {platform: {name: "PS5"}}, {platform: {name: "Xbox"}}]
            },
            {
                name: "The Legend of Zelda: Tears of the Kingdom",
                background_image: "https://upload.wikimedia.org/wikipedia/en/f/f7/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg",
                rating: 4.9,
                platforms: [{platform: {name: "Nintendo Switch"}}]
            },
            {
                name: "Red Dead Redemption 2",
                background_image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg",
                rating: 4.9,
                platforms: [{platform: {name: "PC"}}, {platform: {name: "PS4"}}, {platform: {name: "Xbox One"}}]
            }
        ];

        // Limpiamos el contenedor
        contenedor.innerHTML = '';

        // Recorremos los juegos
        juegos.forEach(juego => {
            // Generamos un precio aleatorio realista para la demo (entre 39.99 y 69.99)
            const precioBase = Math.floor(Math.random() * (69 - 39 + 1)) + 39;
            const precio = `${precioBase}.99 €`;

            // Extraemos los nombres de las plataformas en las que está disponible
            const plataformas = juego.platforms
                .slice(0, 3) 
                .map(p => p.platform.name)
                .join(', ');

            // Creamos la estructura HTML de la tarjeta (card)
            const tarjetaHTML = `
                <article class="game-card">
                    <div class="card-image-wrapper">
                        <img src="${juego.background_image}" alt="${juego.name}">
                        <div class="card-rating">⭐ ${juego.rating}</div>
                    </div>
                    
                    <div class="game-info">
                        <h3>${juego.name}</h3>
                        <p class="platform">${plataformas}</p>
                        
                        <div class="card-bottom">
                            <p class="price">${precio}</p>
                            <button class="btn btn-buy">
                                <span>Añadir</span>
                                <span class="icon">🛒</span>
                            </button>
                        </div>
                    </div>
                </article>
            `;

            // Añadimos la tarjeta al contenedor principal en el HTML
            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error("Error al cargar los juegos:", error);
        contenedor.innerHTML = '<p style="color:red; text-align:center; grid-column: 1 / -1;">Error al mostrar los juegos.</p>';
    }
}

// Ejecutamos la función cuando el documento HTML haya terminado de cargar
document.addEventListener('DOMContentLoaded', () => {
    cargarJuegosDestacados();
    iniciarCarrusel(); // Arrancamos la parte del carrusel nuevo
});
