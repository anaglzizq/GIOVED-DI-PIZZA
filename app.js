const pizzas = [
    {
        productName: 'Margarita',
        ingredients: 'Tomate, mozzarella, albahaca fresca, sal y aceite.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/margarita.webp'
    }, 
    {
        productName: 'Cuatro Quesos',
        ingredients: 'Cuatro quesos italianos; mozzarela, gorgonzola, fontina y parmesano.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/cuatroQuesos.webp'
    },
    {
        productName: 'Barbacoa',
        ingredients: 'Salsa barbacoa, queso mozzarella, carne de vacuno, bacon, pollo y cebolla.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/barbacoa.webp'
    },
    {
        productName: 'Jamón y queso',
        ingredients: 'Clásica base de tomate y mozzarella cubierta con tiernas lonchas de jamón cocido y un toque de orégano.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/jamonyQueso.webp'
    },
    {
        productName: 'Jamón serrano',
        ingredients: 'Base de tomate, perejil y mozzarella con finas lonchas de jamón serrano añadidas tras el horneado para conservar su sabor y textura.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/jamonSerrano.webp'
    },
    {
        productName: 'Hawaiana',
        ingredients: 'La mayor aberración de todas las creaciones de este mundo... Todo aquel que disfrute comiendo esta porquería no será bienvenido. Este tipo de personas no son de fiar.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/pizzaPiña.webp'
    },
    {
        productName: 'Diavola',
        ingredients: 'Salsa de tomate, queso mozzarella, salami picante, chile seco y aceitunas negras.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/diavola.webp'
    }, 
    {
        productName: 'Pepperoni',
        ingredients: 'Masa de trigo, salsa de tomate natural, queso mozzarella y pepperoni especiado.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/peperoni.webp'
    },
    {
        productName: 'Cuatro Estaciones',
        ingredients: 'Se divide en cuatro secciones: alcachofas (primavera), aceitunas con albahaca (verano), champiñones (otoño) y jamón cocido (invierno).',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/cuatroEstaciones.png'
    },
    {
        productName: 'Champiñones',
        ingredients: 'Salsa de tomate, mozzarella y champiñones laminados.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/champiñones.webp'
    }, 
    {
        productName: 'Carbonara',
        ingredients: 'Mozzarella, panceta, yemas de huevo, queso pecorino y pimienta negra.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/carbonara.webp'
    },
    {
        productName: 'Atún',
        ingredients: 'Clásica base de tomate y mozzarella con atún, cebolla fina y orégano.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/atun.webp'
    },
    {
        productName: 'Sardinas',
        ingredients: 'Sardinas, salsa de tomate, queso mozzarella, cebolla, rúcula, ajo y un toque de limón.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/sardinas.png'
    },
    {
        productName: 'Espinacas',
        ingredients: 'Base de tomate y mozzarella con hojas frescas de espinaca y queso de cabra.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/espinacas.webp'
    },
    {
        productName: 'Marisco',
        ingredients: 'Base de tomate y mozzarella combinada con una selección de calamares, gambas y mejillones aromatizados con ajo y perejil.',
        fondo: 'imgs/ornamento.png',
        img: 'imgs/marisco.webp'
    }
]

// paginas de navegacion
const paginaPrincipal = document.getElementById('pagina-principal');
const paginaPizzas = document.getElementById('pagina-pizza');
const paginaFormulario = document.getElementById('pagina-formulario');

// enlaces para navegar a las distintas paginas
const linkInicio = document.getElementById('logo');
const linkPizzas = document.querySelector('nav a[href="#pizzas"]');
const linkFormulario = document.querySelector('nav a[href="#formulario"]');

// funcion para volver al inicio al hacer clic en el logo
linkInicio.addEventListener('click', () => {
    paginaPrincipal.style.display = 'block';
    paginaPizzas.style.display = 'none'; 
    paginaFormulario.style.display = 'none';

    window.scrollTo(0, 0);
});

// funcion para mostrar solo las pizzas
linkPizzas.addEventListener('click', (e) => {
    e.preventDefault();
    paginaPrincipal.style.display = 'none';
    paginaPizzas.style.display = 'block';
    paginaFormulario.style.display = 'none';


    window.scrollTo(0, 0);
})

// funcion para mostrar solo formulario
linkFormulario.addEventListener('click', (e) => {
    e.preventDefault();
    paginaPrincipal.style.display = 'none';
    paginaPizzas.style.display = 'none';
    paginaFormulario.style.display = 'block';

    window.scrollTo(0, 0);
})


// contenedor de cartas
const pizzaContent = document.getElementById('pizzaContent');

// buscador
const searchInput = document.getElementById('searchInput');

// para cuando no hay resultados
const noResults = document.getElementById('noResults');

const displayProducts = (pizzaList) => {

    pizzaContent.innerHTML = '';

    if (pizzaList.length === 0) {
        noResults.style.display = 'flex';
    } else {
        pizzaList.forEach((pizza) => {
            const content = document.createElement('div');
            content.className = 'card-products';
            content.innerHTML = `
            <img src="${pizza.img}">
            <h3>${pizza.productName}</h3>
            <img class="ornamento" src="${pizza.fondo}">
            <p class="ingredients">${pizza.ingredients}</p>
            `

            if (pizza.productName === 'Hawaiana') {
                content.classList.add('pizza-maldita');
            }

            pizzaContent.append(content);
        });

        noResults.style.display = 'none';
    }
};

// aqui se invocarán siempre todas las pizzas
displayProducts(pizzas);

const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredPizzas = pizzas.filter((pizza) => pizza.productName.toLowerCase().startsWith(searchTerm));

    // aqui se invocarán solo los productos que el usuario está escribiendo
    displayProducts(filteredPizzas);
}

searchInput.addEventListener('input', handleSearch);


// preguntas del formulario

const questions = [
    {
        text: '¿La pizza es de tus comidas favoritas?',
        options: ['Sí', 'No']
    },
    {
        text: '¿Eres de l@s que se come los bordes de la pizza?',
        options: ['Siempre me como los bordes', 'Siempre dejo los bordes']
    },
    {
        text: '¿Consideras el queso un imprescindible de la pizza?',
        options: ['Si, la pizza sin queso no es nada', 'No lo considero imprescindible']
    },
    {
        text: '¿Qué prefieres, pizza o hamburguesa?',
        options: ['Viva la pizza', 'Viva la hamburguesa']
    },
    {
        text: 'Si tuvieras que elegir una sola pizza para comer el resto de tu vida, ¿cuál de las siguientes elegirías? ',
        options: ['Cuatro quesos', 'Barbacoa', 'Pepperoni', 'Jamón y queso', 'Cuatro estaciones']
    },
    {
        text: '¿Cuál es el mejor día de la semana para cenar pizza?',
        options: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
    },
    {
        text: '¿Te gusta la pizza con piña?',
        options: ['No, ¡que horror!', 'Sí, soy una mala persona'],
        pineapleGate: true
    },
    {
        text: '¿Estás segur@?',
        options: ['Sí, me gusta la pizza con piña', 'No, me había equivocado'],
        pineapleGate: true
    },
    {
        text: '¿No te averguenza?',
        options: ['Sí', 'No'],
    },
    {
        text: 'Debería avergonzarte',
        options: ['Sí', 'Sí'],
    },
    {
        text: '¿Sabías que estadísiticamente, a las personas que les gusta la pizza con piña tienen menos amigos?',
        options: ['Dejaré la pizza con piña a partir de ahora', 'Prefiero la pizza con piña'],
        pineapleGate: true
    },
    {
        text: '¿Sabías que 9 de cada 10 personas que comen pizza con piña tienen más posibilidades de sufrir un infarto? ¿Eso es lo que quieres para tu salud?',
        options: ['Ya no me gusta la pizza con piña', 'Me da igual, seguiré comiendo pizza con piña'],
        pineapleGate: true
    },
    {
        text: 'Te daré una última oportunidad. Por cada pizza con piña que comes, mueren 5 cachorros... ¿Volverás a comer pizza con piña?',
        options: ['No, jamás volveré a probarla', 'Sí, ¡viva la pizza con piña!'],
        final: true
    }
];

// pineapleGate es como una etiqueta que le pones para aplicar mas tarde reglas especiales

// logica del cuestionario

const intro = document.querySelector('.form1');
const quiz = document.querySelector('.form2');
const result = document.getElementById('result');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const startBtn = document.getElementById('startQuiz');
const resultText = document.getElementById('resultText');
const quizBox = document.querySelector('.quizz');


// pregunta actual; indice del array questions
let currentQuestion = 0;
// guarda el botón que elige el usuario
let selectedOption = null;


// ESTADO INICIAL (solo intro visible)
quiz.style.display = 'none';
result.style.display = 'none';

// botón COMENZAR
    // ocultamos la intro
    // mostramos el quiz
    // cargamos la primera pregunta
startBtn.addEventListener('click', () => {
    intro.style.display = 'none';
    quiz.style.display = 'flex';
    showQuestion();
});


// función que se ejecuta cada vez que queremos mostrar una pregunta nueva.
function showQuestion() {
    
    const current = questions[currentQuestion];

    questionEl.textContent = current.text;
    // cada vez que cambiamos de pregunta, borramos las opciones anteriores
    // si no hace esto:
        // se acumulan botones
        // se rompe todo
    optionsEl.innerHTML = '';
    // reiniciamos la selección
    // el usuario aún no ha elegido nada
    selectedOption = null;
    // bloque el botón siguiente
    // hasta que no se elija una opción no se puede avanzar
    nextBtn.disabled = true;

    current.options.forEach(optionText => {
        const btn = document.createElement('button');
        btn.textContent = optionText;
        btn.classList.add('option');

        // bloqueo de días (solo se permite jueves)
        if (current.text.includes('mejor día') && optionText !== 'Jueves') {
            btn.disabled = true;
            btn.style.cursor = 'not-allowed';
            btn.style.opacity = '0.4';
        }

        btn.addEventListener('click', () => {
            // quitamos .selected a todos los botones
            document.querySelectorAll('.option').forEach(b => b.classList.remove('selected'));

            // ahora le ponemos .selected SOLO al botón que has clicado
            // este codigo NO se ejecuta para los botones que no estamos clicando
            btn.classList.add('selected');
            // guardar la respuesta
            selectedOption = optionText;
            nextBtn.disabled = false;
        });

        optionsEl.appendChild(btn);
    });

    quizBox.style.animation = 'none';
    quizBox.offsetHeight; // fuerza el reset
    quizBox.style.animation = 'slide-in-right 0.8s cubic-bezier(0.250, 0.460, 0.450, 0.940) both';


}

// alternativas de respuestas
nextBtn.addEventListener('click', () => {
    const current = questions[currentQuestion];

    // salida a mensaje final cliente VIP
    if (current.pineapleGate) {
        if(
            selectedOption.includes('No') || 
            selectedOption.includes('Dejaré') ||
            selectedOption.includes('Ya no')
        ) {
            showResultA();
            return;
        }
    }

    if (current.final) {
        if (selectedOption.includes('Sí')) {
            showResultB();
        } else {
            showResultA();
        }
        return;
    }

    // el ++ significa: 'pasa a la siguiente pregunta'
    currentQuestion++;
    showQuestion();
})

// mensajes finales

const canvas = document.getElementById("matrix");
const context = canvas.getContext("2d");

function startMatrix() {
    canvas.style.display = "block";

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        context.fillStyle = "rgba(0, 0, 0, 0.05)";
        context.fillRect(0, 0, canvas.width, canvas.height);

        context.fillStyle = "#00ff00";
        context.font = fontSize + "px monospace";

        drops.forEach((y, i) => {
            const text = characters[Math.floor(Math.random() * characters.length)];
            context.fillText(text, i * fontSize, y * fontSize);

            if (y * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        });
    }

    setInterval(draw, 50);
}

function showResultA() {
    quiz.style.display = 'none';
    result.style.display = 'flex';

    resultText.innerHTML = `
    <h2>Nos complace anunciarte que oficialmente eres bienvenid@ a nuestro restaurante como cliente VIP. Consideramos que las personas con tu criterio y respeto por la verdadera pizza son el motor de nuestro establecimiento. Clientes como tú siempre tendrán las puertas abiertas y serán recibidos con los máximos honores en nuestra mesa.</h2>
    <img src="imgs/vip.png" alt="vip">
    `;

    resultText.classList.remove('result-bad');
    resultText.classList.add('result-good');

    window.scrollTo(0, 0);

}

function showResultB() {
    quiz.style.display = 'none';
    result.style.display = 'block';

    resultText.innerHTML = `
    <img src="imgs/denied.png" alt="vip">
    <h2>Eres una amenaza para el orden y la armonía de esta sociedad. Oficialmente has entrado en nuestra lista negra y tu acceso a este establecimiento queda revocado para siempre. No eres bienvenido. No nos caes bien. Tus decisiones hablan por ti, traidor.</h2>
    `
    ;

    resultText.classList.remove('result-good');
    resultText.classList.add('result-bad');

    startMatrix();
    window.scrollTo(0, 0);

}
