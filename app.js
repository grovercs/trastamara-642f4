// --- DATA: MULTILINGUAL UI ---
const UI_TEXT = {
    es: {
        title: "Historia 2º ESO",
        subtitle: "Guía Completa y Repaso",
        home: "INICIO",
        heroTitle: "Repaso Maestro Pro",
        heroDesc: "Explora las tarjetas interactivas o ponte a prueba con el cuestionario usando pistas de audio inteligentes.",
        flashcardsTitle: "Tarjetas de Estudio",
        flashcardsDesc: "Memoriza los datos clave girando las tarjetas.",
        quizTitle: "Cuestionario",
        quizDesc: "Ponte a prueba, gana puntos y usa pistas de audio.",
        of: "de",
        question: "PREGUNTA",
        answer: "RESPUESTA",
        tapToFlip: "Toca para girar",
        progress: "PROGRESO",
        points: "PUNTOS",
        listenHint: "OÍR PISTA",
        continue: "CONTINUAR",
        resultsTitle: "¡Repaso Finalizado!",
        domain: "DOMINIO",
        restart: "VOLVER A EMPEZAR",
        print: "IMPRIMIR REPASO"
    },
    ca: {
        title: "Història 2n d'ESO",
        subtitle: "Guia Completa i Repàs",
        home: "INICI",
        heroTitle: "Repàs Mestre Pro",
        heroDesc: "Explora les targetes interactives o posa't a prova amb el qüestionari usant pistes d'àudio intel·ligents.",
        flashcardsTitle: "Targetes d'Estudi",
        flashcardsDesc: "Memoritza les dades clau girant les targetes.",
        quizTitle: "Qüestionari",
        quizDesc: "Posa't a prova, guanya punts i usa pistes d'àudio.",
        of: "de",
        question: "PREGUNTA",
        answer: "RESPOSTA",
        tapToFlip: "Toca per girar",
        progress: "PROGRÉS",
        points: "PUNTS",
        listenHint: "ESCOLTAR PISTA",
        continue: "CONTINUAR",
        resultsTitle: "Repàs Finalitzat!",
        domain: "DOMINI",
        restart: "TORNAR A COMENÇAR",
        print: "IMPRIMIR REPÀS"
    }
};

// --- DATA: IMAGES ---
const IMAGES = [
    "WhatsApp Image 2026-04-28 at 20.20.15.jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16.jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (1).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (2).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (3).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (4).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (5).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (6).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (7).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.16 (8).jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.17.jpeg",
    "WhatsApp Image 2026-04-28 at 20.20.17 (1).jpeg"
];

// --- DATA: FLASHCARDS ---
const FLASHCARDS = [
    { cat: {es: "Orígenes", ca: "Orígens"}, q: {es: "¿Qué ocurrió en el año 722?", ca: "Què va ocórrer l'any 722?"}, a: {es: "La Batalla de Covadonga: primera resistencia cristiana dirigida por Pelai.", ca: "La Batalla de Covadonga: primera resistència cristiana dirigida per Pelai."} },
    { cat: {es: "Territorio", ca: "Territori"}, q: {es: "¿De dónde surgen el Reino de León y el Condado de Castilla?", ca: "D'on sorgeixen el Regne de Lleó i el Comtat de Castella?"}, a: {es: "De la expansión del Reino de Asturias por el valle del río Duero.", ca: "De l'expansió del Regne d'Astúries per la vall del riu Duero."} },
    { cat: {es: "Reinos", ca: "Regnes"}, q: {es: "¿Qué rey fundó la Corona de Castilla definitivamente y en qué año?", ca: "Quin rei va fundar la Corona de Castella definitivament i en quin any?"}, a: {es: "Ferran III en el año 1230.", ca: "Ferran III l'any 1230."} },
    { cat: {es: "Aragón", ca: "Aragó"}, q: {es: "¿Quién fundó la Corona de Aragón en 1035?", ca: "Qui va fundar la Corona d'Aragó el 1035?"}, a: {es: "Ramir I.", ca: "Ramir I."} },
    { cat: {es: "Sociedad", ca: "Societat"}, q: {es: "¿Cuáles eran los tres 'brazos' de la sociedad feudal?", ca: "Quins eren els tres 'braços' de la societat feudal?"}, a: {es: "Brazo Militar, Brazo Eclesiástico y Brazo Real.", ca: "Braç Militar, Braç Eclesiàstic i Braç Reial."} },
    { cat: {es: "Religión", ca: "Religió"}, q: {es: "¿Qué es la 'rodella'?", ca: "Què és la 'rodella'?"}, a: {es: "Una marca redonda roja para identificar a los judíos.", ca: "Una marca rodona vermella per identificar els jueus."} },
    { cat: {es: "Camino", ca: "Camí"}, q: {es: "Menciona 3 motivos para hacer el Camino de Santiago.", ca: "Esmenta 3 motius per fer el Camí de Sant Jaume."}, a: {es: "Venerar al Apóstol, solucionar problemas de salud y penitencia.", ca: "Venerar l'Apòstol, solucionar problemes de salut i penitència."} },
    { cat: {es: "Generalitat", ca: "Generalitat"}, q: {es: "¿Qué era la Diputació del General?", ca: "Què era la Diputació del General?"}, a: {es: "Representación permanente de las Cortes con sede en Barcelona.", ca: "Representació permanent de les Corts amb seu a Barcelona."} },
    { cat: {es: "Economía", ca: "Economia"}, q: {es: "¿En qué consistía la transhumancia?", ca: "En què consistia la transhumància?"}, a: {es: "Llevar el ganado a las montañas del norte cuando hacía calor.", ca: "Portar el bestiar a les muntanyes del nord quan feia calor."} },
    { cat: {es: "Conflictos", ca: "Conflictes"}, q: {es: "¿Qué eran los 'malos usos'?", ca: "Què eren els 'mals usos'?"}, a: {es: "Abusos de los señores contra los remensas (campesinos).", ca: "Abusos dels senyors contra els remences (pagesos)."} },
];

// --- DATA: QUIZ ---
const QUIZ = [
    {
        type: 'multiple',
        q: {es: "¿Quién dirigió la resistencia cristiana en Covadonga (722)?", ca: "Qui va dirigir la resistència cristiana a Covadonga (722)?"},
        o: {es: ["Ramiro I", "Pelai", "Alfonso XI", "Fernán González"], ca: ["Ramiro I", "Pelai", "Alfons XI", "Ferran González"]},
        c: 1,
        e: {es: "Pelayo fue el primer líder de la resistencia en la serranía cantábrica.", ca: "Pelai va ser el primer líder de la resistència a la serralada cantàbrica."},
        h: {es: "Empieza por P y fue el primer caudillo asturiano.", ca: "Comença per P i va ser el primer cabdill asturià."}
    },
    {
        type: 'boolean',
        q: {es: "El Reino de León surgió de la expansión de Asturias por el río Ebro.", ca: "El Regne de Lleó va sorgir de l'expansió d'Astúries pel riu Ebre."},
        o: {es: ["Verdadero", "Falso"], ca: ["Cert", "Fals"]},
        c: 1,
        e: {es: "Falso. Surgió de la expansión por el valle del río Duero.", ca: "Fals. Va sorgir de l'expansió per la vall del riu Duero."},
        h: {es: "Piensa si el río Ebro o el Duero está más cerca de Asturias.", ca: "Pensa si el riu Ebre o el Duero està més prop d'Astúries."}
    },
    {
        type: 'multiple',
        q: {es: "¿Qué año marca la fundación definitiva de la Corona de Castilla?", ca: "Quin any marca la fundació definitiva de la Corona de Castella?"},
        o: {es: ["1035", "1230", "1369", "1492"], ca: ["1035", "1230", "1369", "1492"]},
        c: 1,
        e: {es: "Fue en 1230 bajo el reinado de Fernando III.", ca: "Va ser el 1230 sota el regnat de Ferran III."},
        h: {es: "Es un año de la primera mitad del siglo trece.", ca: "És un any de la primera meitat del segle tretze."}
    },
    {
        type: 'multiple',
        q: {es: "¿Qué obligaba a llevar a los judíos para identificarlos?", ca: "Què obligava a portar als jueus per identificar-los?"},
        o: {es: ["Un pañuelo azul", "Una rodella roja", "Una estrella de madera", "Un gorro amarillo"], ca: ["Un mocador blau", "Una rodella vermella", "Una estrella de fusta", "Un barret groc"]},
        c: 1,
        e: {es: "La rodella era el símbolo distintivo obligatorio.", ca: "La rodella era el símbol distintiu obligatori."},
        h: {es: "Es una pieza redonda y de color rojo.", ca: "És una peça rodona i de color vermell."}
    },
    {
        type: 'boolean',
        q: {es: "El Brazo Militar representaba a las ciudades en las Cortes.", ca: "El Braç Militar representava a les ciutats a les Corts."},
        o: {es: ["Verdadero", "Falso"], ca: ["Cert", "Fals"]},
        c: 1,
        e: {es: "Falso. Las ciudades eran representadas por el Brazo Real. El Militar era la nobleza.", ca: "Fals. Les ciutats eren representades pel Braç Reial. El Militar era la noblesa."},
        h: {es: "Piensa en quién tenía el poder militar (los nobles).", ca: "Pensa en qui tenia el poder militar (els nobles)."}
    },
    {
        type: 'multiple',
        q: {es: "¿Qué institución de Cataluña tenía 12 diputados permanentes?", ca: "Quina institució de Catalunya tenia 12 diputats permanents?"},
        o: {es: ["El Consell de Cent", "La Diputació del General", "La Audiencia", "El Brazo Militar"], ca: ["El Consell de Cent", "La Diputació del General", "L'Audiència", "El Braç Militar"]},
        c: 1,
        e: {es: "La Generalitat (Diputació del General) era la representación permanente.", ca: "La Generalitat (Diputació del General) era la representació permanent."},
        h: {es: "Hoy día se conoce como la Generalitat.", ca: "Avui dia es coneix com la Generalitat."}
    },
    {
        type: 'boolean',
        q: {es: "Los Trastámara llegaron al poder tras una guerra civil entre Enrique II y Pedro I el Cruel.", ca: "Els Trastàmara van arribar al poder després d'una guerra civil entre Enric II i Pere I el Cruel."},
        o: {es: ["Verdadero", "Falso"], ca: ["Cert", "Fals"]},
        c: 0,
        e: {es: "Verdadero. En 1369, Enrique II mató a su hermano Pedro e inició la dinastía.", ca: "Cert. El 1369, Enric II va matar el seu germà Pere i va iniciar la dinastia."},
        h: {es: "Recuerda el apodo 'el Cruel' y el cambio de dinastía.", ca: "Recorda el malnom 'el Cruel' i el canvi de dinastia."}
    },
    {
        type: 'multiple',
        q: {es: "¿Cómo se llama la revuelta de campesinos gallegos contra la nobleza?", ca: "Com es diu la revolta de pagesos gallecs contra la noblesa?"},
        o: {es: ["Guerra de las Comunidades", "Guerra Irmandiña", "Guerra de los Remensas", "Guerra Civil de Castilla"], ca: ["Guerra de les Comunitats", "Guerra Irmandiña", "Guerra dels Remences", "Guerra Civil de Castella"]},
        c: 1,
        e: {es: "Ocurrió en Galicia contra los abusos de los señores.", ca: "Va ocórrer a Galícia contra els abusos dels senyors."},
        h: {es: "Lleva el nombre de las 'Irmandades' gallegas.", ca: "Porta el nom de les 'Irmandades' gallegues."}
    }
];

// --- APP STATE ---
let currentLang = 'es';
let currentView = 'home';
let flashcardIndex = 0;
let isCardFlipped = false;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

// --- DOM ELEMENTS ---
const elements = {
    // Header
    btnEs: document.getElementById('btn-lang-es'),
    btnCa: document.getElementById('btn-lang-ca'),
    btnHome: document.getElementById('btn-home'),
    // Views
    vHome: document.getElementById('view-home'),
    vFlashcards: document.getElementById('view-flashcards'),
    vQuiz: document.getElementById('view-quiz'),
    vResults: document.getElementById('view-results'),
    // Mode buttons
    btnFlashcards: document.getElementById('btn-mode-flashcards'),
    btnQuiz: document.getElementById('btn-mode-quiz'),
    // Flashcard View
    fcContainer: document.getElementById('flashcard'),
    fcFrontImg: document.getElementById('fc-img-front'),
    fcBackImg: document.getElementById('fc-img-back'),
    fcCategory: document.getElementById('card-category'),
    fcQ: document.getElementById('card-q-text'),
    fcA: document.getElementById('card-a-text'),
    fcCurrNum: document.getElementById('current-card-num'),
    fcTotNum: document.getElementById('total-cards-num'),
    fcPrev: document.getElementById('btn-prev-card'),
    fcNext: document.getElementById('btn-next-card'),
    // Quiz View
    qzCurr: document.getElementById('quiz-curr'),
    qzTot: document.getElementById('quiz-tot'),
    qzScore: document.getElementById('quiz-score'),
    qzProg: document.getElementById('quiz-progress'),
    qzQText: document.getElementById('quiz-question-text'),
    qzOpts: document.getElementById('quiz-options'),
    qzBtnHint: document.getElementById('btn-play-hint'),
    qzFeedback: document.getElementById('quiz-feedback'),
    qzExpl: document.getElementById('quiz-explanation'),
    qzBtnNext: document.getElementById('btn-next-question'),
    // Results View
    resScore: document.getElementById('res-score'),
    resPerc: document.getElementById('res-perc'),
    resRestart: document.getElementById('btn-restart'),
    resPrint: document.getElementById('btn-print')
};

// --- INITIALIZATION ---
function init() {
    setupEventListeners();
    updateUIText();
    elements.fcTotNum.textContent = FLASHCARDS.length;
    elements.qzTot.textContent = QUIZ.length;
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    // Language Toggle
    elements.btnEs.addEventListener('click', () => setLanguage('es'));
    elements.btnCa.addEventListener('click', () => setLanguage('ca'));
    
    // Navigation
    elements.btnHome.addEventListener('click', () => switchView('home'));
    elements.btnFlashcards.addEventListener('click', () => startFlashcards());
    elements.btnQuiz.addEventListener('click', () => startQuiz());
    
    // Flashcards
    elements.fcContainer.addEventListener('click', () => {
        isCardFlipped = !isCardFlipped;
        if (isCardFlipped) {
            elements.fcContainer.classList.add('flipped');
        } else {
            elements.fcContainer.classList.remove('flipped');
        }
    });
    
    elements.fcNext.addEventListener('click', (e) => {
        e.stopPropagation();
        changeFlashcard(1);
    });
    
    elements.fcPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        changeFlashcard(-1);
    });

    // Quiz
    elements.qzBtnHint.addEventListener('click', playHintAudio);
    elements.qzBtnNext.addEventListener('click', nextQuizQuestion);

    // Results
    elements.resRestart.addEventListener('click', () => switchView('home'));
    elements.resPrint.addEventListener('click', () => window.print());
}

// --- LANGUAGE MANAGEMENT ---
function setLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;
    
    elements.btnEs.classList.toggle('active', lang === 'es');
    elements.btnCa.classList.toggle('active', lang === 'ca');
    
    updateUIText();
    
    // Rerender active views
    if (currentView === 'flashcards') renderFlashcard();
    if (currentView === 'quiz') renderQuizQuestion();
}

function updateUIText() {
    const t = UI_TEXT[currentLang];
    
    // Header & Home
    document.getElementById('app-title').textContent = t.title;
    document.getElementById('app-subtitle').textContent = t.subtitle;
    document.getElementById('txt-home').textContent = t.home;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-desc').textContent = t.heroDesc;
    document.getElementById('title-flashcards').textContent = t.flashcardsTitle;
    document.getElementById('desc-flashcards').textContent = t.flashcardsDesc;
    
    // Labels
    document.getElementById('lbl-of').innerHTML = `${t.of} <span id="total-cards-num">${FLASHCARDS.length}</span>`;
    document.getElementById('lbl-question').textContent = t.question;
    document.getElementById('lbl-answer').textContent = t.answer;
    document.getElementById('lbl-tap').innerHTML = `<i class="ph ph-hand-tap"></i> ${t.tapToFlip}`;
    document.getElementById('lbl-prog').textContent = t.progress;
    document.getElementById('lbl-pts').textContent = t.points;
    document.getElementById('txt-hint').textContent = t.listenHint;
    document.getElementById('txt-continue').textContent = t.continue;
    
    // Results
    document.getElementById('res-title').textContent = t.resultsTitle;
    document.getElementById('res-lbl-pts').textContent = t.points;
    document.getElementById('res-lbl-dom').textContent = t.domain;
    document.getElementById('txt-restart').textContent = t.restart;
    document.getElementById('txt-print').textContent = t.print;
}

// --- NAVIGATION ---
function switchView(viewName) {
    currentView = viewName;
    
    // Hide all
    ['vHome', 'vFlashcards', 'vQuiz', 'vResults'].forEach(v => elements[v].classList.add('hidden'));
    
    // Show target
    if (viewName === 'home') {
        elements.vHome.classList.remove('hidden');
        elements.btnHome.classList.add('hidden');
    } else {
        elements.btnHome.classList.remove('hidden');
        if (viewName === 'flashcards') elements.vFlashcards.classList.remove('hidden');
        if (viewName === 'quiz') elements.vQuiz.classList.remove('hidden');
        if (viewName === 'results') elements.vResults.classList.remove('hidden');
    }
}

// --- FLASHCARDS LOGIC ---
function startFlashcards() {
    flashcardIndex = 0;
    isCardFlipped = false;
    elements.fcContainer.classList.remove('flipped');
    renderFlashcard();
    switchView('flashcards');
}

function renderFlashcard() {
    const card = FLASHCARDS[flashcardIndex];
    elements.fcCurrNum.textContent = flashcardIndex + 1;
    elements.fcCategory.textContent = card.cat[currentLang];
    elements.fcQ.textContent = card.q[currentLang];
    elements.fcA.textContent = card.a[currentLang];
    
    // Set random image from IMAGES array based on card index
    const imgIndex = flashcardIndex % IMAGES.length;
    const imgUrl = `url('${encodeURI(IMAGES[imgIndex])}')`;
    elements.fcFrontImg.style.backgroundImage = imgUrl;
    elements.fcBackImg.style.backgroundImage = imgUrl;
}

function changeFlashcard(direction) {
    isCardFlipped = false;
    elements.fcContainer.classList.remove('flipped');
    
    // Small timeout to allow flip animation to finish before changing content
    setTimeout(() => {
        flashcardIndex += direction;
        if (flashcardIndex >= FLASHCARDS.length) flashcardIndex = 0;
        if (flashcardIndex < 0) flashcardIndex = FLASHCARDS.length - 1;
        renderFlashcard();
    }, 150);
}

// --- QUIZ LOGIC ---
function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
    switchView('quiz');
}

function renderQuizQuestion() {
    quizAnswered = false;
    const q = QUIZ[quizIndex];
    
    elements.qzCurr.textContent = quizIndex + 1;
    elements.qzScore.textContent = quizScore;
    elements.qzProg.style.width = `${((quizIndex) / QUIZ.length) * 100}%`;
    
    elements.qzQText.textContent = q.q[currentLang];
    elements.qzFeedback.classList.add('hidden');
    elements.qzBtnHint.disabled = false;
    elements.qzBtnHint.style.opacity = '1';
    
    // Render options
    elements.qzOpts.innerHTML = '';
    q.o[currentLang].forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        const textSpan = document.createElement('span');
        textSpan.textContent = opt;
        btn.appendChild(textSpan);
        
        btn.addEventListener('click', () => handleQuizAnswer(idx, btn));
        elements.qzOpts.appendChild(btn);
    });
}

function handleQuizAnswer(selectedIndex, btnElement) {
    if (quizAnswered) return;
    quizAnswered = true;
    
    const q = QUIZ[quizIndex];
    const isCorrect = selectedIndex === q.c;
    
    // Disable all options and show colors
    const allBtns = elements.qzOpts.querySelectorAll('.option-btn');
    allBtns.forEach((btn, idx) => {
        btn.classList.add('disabled');
        btn.disabled = true;
        
        const iconSpan = document.createElement('span');
        if (idx === q.c) {
            btn.classList.remove('disabled');
            btn.classList.add('correct');
            iconSpan.innerHTML = '<i class="ph ph-check-circle" style="font-size: 1.5rem"></i>';
            btn.appendChild(iconSpan);
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.remove('disabled');
            btn.classList.add('wrong');
            iconSpan.innerHTML = '<i class="ph ph-x-circle" style="font-size: 1.5rem"></i>';
            btn.appendChild(iconSpan);
        }
    });
    
    if (isCorrect) {
        quizScore += 10;
        elements.qzScore.textContent = quizScore;
    }
    
    // Stop audio if playing
    window.speechSynthesis.cancel();
    elements.qzBtnHint.style.opacity = '0.5';
    
    // Show feedback
    elements.qzExpl.textContent = q.e[currentLang];
    elements.qzFeedback.classList.remove('hidden');
    
    // Update progress bar
    elements.qzProg.style.width = `${((quizIndex + 1) / QUIZ.length) * 100}%`;
}

function nextQuizQuestion() {
    if (quizIndex + 1 < QUIZ.length) {
        quizIndex++;
        renderQuizQuestion();
    } else {
        showResults();
    }
}

// --- RESULTS LOGIC ---
function showResults() {
    elements.resScore.textContent = quizScore;
    const maxScore = QUIZ.length * 10;
    const perc = Math.round((quizScore / maxScore) * 100);
    elements.resPerc.textContent = `${perc}%`;
    switchView('results');
}

// --- TEXT TO SPEECH (Web Speech API) ---
function playHintAudio() {
    if (quizAnswered) return;
    
    const q = QUIZ[quizIndex];
    const hintText = q.h[currentLang];
    
    // Ensure synthesis is supported
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop any current speech
        
        const utterance = new SpeechSynthesisUtterance(hintText);
        // Set language code based on currentLang (es-ES or ca-ES)
        utterance.lang = currentLang === 'es' ? 'es-ES' : 'ca-ES';
        utterance.rate = 0.9; // Slightly slower for clarity
        
        window.speechSynthesis.speak(utterance);
    } else {
        alert(currentLang === 'es' ? "Tu navegador no soporta lectura por voz." : "El teu navegador no suporta lectura per veu.");
    }
}

// Run app
init();
