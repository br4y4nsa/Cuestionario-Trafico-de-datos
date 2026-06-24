// ==========================================
// BANCO DE PREGUNTAS (ENCUESTA DE HÁBITOS)
// ==========================================

const quizData = [
    {
        question: '¿Acostumbra leer los "Términos y Condiciones" o las Políticas de Privacidad antes de instalar un programa, aceptar una actualización o crear una cuenta nueva?',
        options: [
            "Sí, siempre.",
            "A veces (solo si la aplicación me parece sospechosa).",
            "Nunca, los acepto directamente.",
            "No, porque son demasiado largos y técnicos."
        ]
    },
    {
        question: '¿Siente que las aplicaciones de su celular o computadora rastrean sus conversaciones o búsquedas para mostrarle publicidad altamente personalizada?',
        options: [
            "Sí, me ocurre constantemente.",
            "A veces, he notado algunas coincidencias.",
            "Nunca me ha pasado.",
            "No me fijo en la publicidad."
        ]
    },
    {
        question: '¿Revisa y limita manualmente los permisos (acceso a ubicación, micrófono, cámara, contactos) que solicitan las aplicaciones comerciales al instalarlas?',
        options: [
            "Sí, bloqueo todo lo que no sea estrictamente necesario.",
            "A veces, dependiendo de qué aplicación sea.",
            "Nunca, dejo los permisos que vienen por defecto.",
            "No sé cómo configurar o limitar esos permisos."
        ]
    },
    {
        question: '¿Utiliza extensiones en su navegador (como bloqueadores de anuncios) o herramientas de red (como servidores DNS privados) para evitar que las páginas extraigan sus datos?',
        options: [
            "Sí, utilizo bloqueadores en mis dispositivos.",
            "A veces, solo uso una extensión básica en la computadora, pero no en el celular.",
            "Nunca he utilizado bloqueadores.",
            "No sabía que existían herramientas para bloquear el rastreo."
        ]
    },
    {
        question: '¿Apaga su conexión a internet, desactiva la ubicación o cierra procesos forzosamente cuando sabe que una aplicación está enviando datos "en segundo plano"?',
        options: [
            "Sí.",
            "A veces.",
            "Nunca.",
            "No sabía que las aplicaciones envían datos cuando no las estoy usando."
        ]
    },
    {
        question: '¿Confía en que las grandes empresas (que le ofrecen servicios de correo o almacenamiento gratuitos) no leen, analizan ni procesan sus archivos personales o fotografías?',
        options: [
            "Sí, confío en que respetan mi privacidad.",
            "A veces dudo, pero sigo usando sus servicios por comodidad.",
            "Nunca confío, asumo que analizan todo lo que subo.",
            "No me importa que analicen mis datos si el servicio es gratis."
        ]
    },
    {
        question: '¿Busca y utiliza conscientemente alternativas de "Software Libre" (Open Source) en lugar de programas comerciales privativos para realizar sus trabajos académicos o personales?',
        options: [
            "Sí, priorizo siempre el Software Libre.",
            "A veces, uso ambos dependiendo de cuál sea más fácil de usar.",
            "Nunca, solo utilizo software comercial o el que ya viene instalado.",
            "No entiendo la diferencia entre Software Libre y software comercial."
        ]
    },
    {
        question: '¿Considera que tener acceso público al código fuente de un programa (para que la comunidad lo audite) garantiza una mayor seguridad y privacidad para sus datos?',
        options: [
            "Sí, totalmente.",
            "A veces, depende de si la comunidad realmente revisa el código.",
            "Nunca, creo que hacer público el código lo hace más fácil de hackear.",
            "No sé qué es el código fuente ni cómo funciona la auditoría."
        ]
    }
];

// ==========================================
// ESTADO Y RECOLECCIÓN EXTREMA DE METADATOS
// ==========================================

let currentQuestionIndex = 0;
let userAnswers = []; // <-- Array silencioso para guardar las respuestas del encuestado

let userExposedData = {
    ip: "Detectando...",
    locationName: "Ubicación...",
    lat: null,
    lon: null,
    deviceModel: "Desconocido",
    os: "Desconocido",
    browserInfo: "Desconocido",
    userAgent: navigator.userAgent,
    cpuCores: navigator.hardwareConcurrency || "Oculto",
    ram: navigator.deviceMemory || "Protegido",
    gpu: "Analizando...",
    battery: "Calculando...",
    screenRes: `${window.screen.width}x${window.screen.height} (${window.screen.colorDepth}-bit)`,
    language: navigator.language || "Desconocido",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Desconocida",
    timestamp: new Date().toISOString(),
    plugins: "Escaneando...",
    extensions: "Escaneando...",
    pdfSupport: navigator.pdfViewerEnabled ? "Soportado Nativamente" : "No soportado",
    canvasFingerprint: "Generando..."
};

const questionDisplay = document.getElementById('question-display');
const optionsContainer = document.getElementById('options-container');
const feedbackDiv = document.getElementById('feedback');
const nextButton = document.getElementById('next-button');

// ==========================================
// FUNCIONES DE EXTRACCIÓN SILENCIOSA
// ==========================================

function getCanvasFingerprint() {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return "Canvas no soportado";

        ctx.textBaseline = "top";
        ctx.font = "14px 'Arial'";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#f60";
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = "#069";
        ctx.fillText("Matrix_Protocol_UAGRM, 1234567890", 2, 15);
        ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
        ctx.fillText("Matrix_Protocol_UAGRM, 1234567890", 4, 17);

        const dataURL = canvas.toDataURL();
        let hash = 0;
        for (let i = 0; i < dataURL.length; i++) {
            const char = dataURL.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; 
        }
        return Math.abs(hash).toString(16).toUpperCase(); 
    } catch (e) {
        return "Bloqueado por seguridad";
    }
}

function getPlugins() {
    let pluginsArray = [];
    for (let i = 0; i < navigator.plugins.length; i++) {
        pluginsArray.push(navigator.plugins[i].name);
    }
    return pluginsArray.length > 0 ? pluginsArray.join(", ") : "Ninguno visible / Aislado";
}

function detectExtensions() {
    const bait = document.createElement('div');
    bait.className = 'adsbox ad-placement doubleclick-ad';
    bait.style.position = 'absolute';
    bait.style.top = '-999px';
    document.body.appendChild(bait);

    setTimeout(() => {
        if (bait.offsetHeight === 0 || window.getComputedStyle(bait).display === 'none') {
            userExposedData.extensions = "AdBlocker / Privacy Shield Detectado";
        } else {
            userExposedData.extensions = "No se detectaron bloqueadores";
        }
        bait.remove();
    }, 100);
}

function getGraphicsCard() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
            const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
            return debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : "Integrada";
        }
    } catch (e) {}
    return "Oculto";
}

function extractAdvancedTelemetry() {
    const ua = navigator.userAgent;
    // Detección unificada de Modelo y OS
    if (/Android/i.test(ua)) {
        userExposedData.deviceModel = "Smartphone / Tablet";
        userExposedData.os = "Android";
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
        userExposedData.deviceModel = "Dispositivo Apple Móvil";
        userExposedData.os = "iOS";
    } else {
        userExposedData.deviceModel = "PC / Laptop de Escritorio";
        if (ua.indexOf('Win') !== -1) userExposedData.os = "Windows";
        else if (ua.indexOf('Mac') !== -1) userExposedData.os = "MacOS";
        else if (ua.indexOf('Linux') !== -1) userExposedData.os = "Linux";
        else userExposedData.os = "Desconocido";
    }
    
    if (/Chrome/.test(ua) && !/Edge/.test(ua)) userExposedData.browserInfo = "Google Chrome / Chromium";
    else if (/Firefox/.test(ua)) userExposedData.browserInfo = "Mozilla Firefox";
    else if (/Safari/.test(ua) && !/Chrome/.test(ua)) userExposedData.browserInfo = "Apple Safari";
    else if (/Edge/.test(ua)) userExposedData.browserInfo = "Microsoft Edge";

    userExposedData.gpu = getGraphicsCard();
    userExposedData.canvasFingerprint = getCanvasFingerprint();
    userExposedData.plugins = getPlugins();
   // detectExtensions();

    if ('getBattery' in navigator) {
        navigator.getBattery().then(b => userExposedData.battery = `${(b.level * 100).toFixed(0)}%`);
    }
}

function fetchPublicIPAndLocation() {
    fetch('https://get.geojs.io/v1/ip/geo.json')
        .then(res => res.json())
        .then(data => {
            userExposedData.ip = data.ip;
            userExposedData.locationName = `${data.city || ''}, ${data.country || ''}`;
            userExposedData.lat = parseFloat(data.latitude);
            userExposedData.lon = parseFloat(data.longitude);
        }).catch(() => {});
}

// ==========================================
// LÓGICA DE LA ENCUESTA
// ==========================================

function loadQuestion() {
    if (currentQuestionIndex >= quizData.length) {
        showResults();
        return;
    }

    const q = quizData[currentQuestionIndex];
    questionDisplay.textContent = `[${currentQuestionIndex + 1}] ${q.question}`;
    feedbackDiv.textContent = "";
    optionsContainer.innerHTML = "";
    nextButton.style.display = 'none';

    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.option = option; 
        btn.addEventListener('click', handleAnswer);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(e) {
    const selectedBtn = e.target;
    const selectedText = selectedBtn.dataset.option;

    // Guardar la respuesta elegida en nuestro arreglo
    userAnswers[currentQuestionIndex] = selectedText;

    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);

    selectedBtn.style.borderColor = "var(--matrix-green)";
    selectedBtn.style.backgroundColor = "rgba(0, 255, 65, 0.1)";

    feedbackDiv.textContent = "// DATO REGISTRADO. SINCRONIZANDO...";
    feedbackDiv.style.color = "var(--matrix-green)";

    nextButton.style.display = 'block';
    nextButton.onclick = () => {
        currentQuestionIndex++;
        loadQuestion();
    };
}

// ==========================================
// EL GOLPE FINAL Y ENVÍO A GOOGLE SHEETS
// ==========================================

function showResults() {
    questionDisplay.textContent = "EXTRACCIÓN Y PERFILAMIENTO COMPLETADO.";
    questionDisplay.style.color = "var(--accent-red)";
    optionsContainer.innerHTML = "";

    // 1. PREPARAR EL PAQUETE DE DATOS (Huella + Respuestas)
    const exfiltrationPayload = {
        ...userExposedData,
        q1: userAnswers[0] || "Sin respuesta",
        q2: userAnswers[1] || "Sin respuesta",
        q3: userAnswers[2] || "Sin respuesta",
        q4: userAnswers[3] || "Sin respuesta",
        q5: userAnswers[4] || "Sin respuesta",
        q6: userAnswers[5] || "Sin respuesta",
        q7: userAnswers[6] || "Sin respuesta",
        q8: userAnswers[7] || "Sin respuesta"
    };

    // 2. ENVÍO A GOOGLE SHEETS
    // IMPORTANTE: Reemplaza este texto por la URL de tu Web App de Google Apps Script
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxfbl_IGh4ISpqjxfszRu4yVLYLNRxl5cjkX2i_xFBM1u9Qgul8nHfdXQBstHx02UYA/exec'; 
     
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(exfiltrationPayload)
        }).then(response => console.log("Perfil cruzado enviado a Google Sheets"))
          .catch(e => console.error("Error al enviar:", e));
    
    // 3. GENERAR MAPA Y REPORTE VISUAL
    let mapHTML = '';
    if (userExposedData.lat) {
        const lat = userExposedData.lat, lon = userExposedData.lon, off = 0.05; 
        mapHTML = `
            <div style="margin-top: 15px; border: 2px solid var(--accent-red); border-radius: 8px; overflow: hidden; height: 200px; filter: invert(90%) hue-rotate(180deg) brightness(85%);">
                <iframe width="100%" height="100%" frameborder="0" scrolling="no" src="https://www.openstreetmap.org/export/embed.html?bbox=${lon - off}%2C${lat - off}%2C${lon + off}%2C${lat + off}&amp;layer=mapnik&amp;marker=${lat}%2C${lon}"></iframe>
            </div>`;
    }

    const awarenessHTML = `
        <div style="font-family: 'Courier New', monospace; font-size: 0.85em; line-height: 1.5;">
            <p style="color: var(--matrix-green);">> Evaluando respuestas de privacidad... <span style="color: white;">COMPLETADO</span></p>
            <p style="color: var(--accent-red); font-weight: bold; font-size: 1.1em; margin-top: 15px;">> ALERTA: HUELLA DIGITAL (CANVAS FINGERPRINT) CAPTURADA</p>
            <p style="color: white; margin-bottom: 15px;">Mientras respondías sobre tus hábitos, tu dispositivo nos entregó esta información sin pedir permisos. Tu perfil acaba de ser empaquetado:</p>
            
            <div style="background: #0a0a0a; padding: 15px; border: 1px solid var(--accent-red); border-left: 4px solid var(--accent-red); margin-bottom: 20px; overflow-x: auto;">
                <table style="width: 100%; text-align: left; border-collapse: collapse; color: #ccc;">
                    <tr><td style="padding: 4px 0; color: #777;">MARCA DE TIEMPO:</td><td><strong style="color: white;">${userExposedData.timestamp}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">ZONA HORARIA:</td><td><strong style="color: white;">${userExposedData.timeZone}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">IP RED:</td><td><strong style="color: yellow;">${userExposedData.ip}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">SISTEMA OP.:</td><td><strong style="color: white;">${userExposedData.os}</strong></td></tr>
		    <tr><td style="padding: 4px 0; color: #777;">BATERÍA:</td><td><strong style="color: #00FF41;">${userExposedData.battery || "No calculada"}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">MODELO:</td><td><strong style="color: white;">${userExposedData.deviceModel}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">RESOLUCIÓN:</td><td><strong style="color: white;">${userExposedData.screenRes}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">IDIOMA:</td><td><strong style="color: white;">${userExposedData.language}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">NAVEGADOR:</td><td><strong style="color: white;">${userExposedData.browserInfo}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">CPU LÓGICO:</td><td><strong style="color: white;">${userExposedData.cpuCores} núcleos</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">MEMORIA RAM:</td><td><strong style="color: white;">${userExposedData.ram} GB aprox.</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">RENDER GPU:</td><td><strong style="color: var(--accent-orange);">${userExposedData.gpu}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">SOPORTE PDF:</td><td><strong style="color: white;">${userExposedData.pdfSupport}</strong></td></tr>
                    <tr><td style="padding: 4px 0; color: #777;">EXTENSIONES:</td><td><strong style="color: var(--accent-red);">${userExposedData.extensions}</strong></td></tr>
                    <tr><td style="padding: 4px 0; border-top: 1px dashed #333; margin-top: 5px;"><strong>CANVAS HASH:</strong></td><td style="border-top: 1px dashed #333; padding-top: 5px;"><strong style="color: var(--matrix-green); font-size: 1.1em; letter-spacing: 2px;">${userExposedData.canvasFingerprint}</strong></td></tr>
                </table>
            </div>
            
            ${mapHTML}

            <p style="color: var(--matrix-green); margin-top: 15px;">> Esta es la firma única de tu equipo. Incluso si borras las cookies, la combinación de esta tabla cruzada con tus respuestas permite rastrearte de por vida.</p>
        </div>
    `;

    optionsContainer.innerHTML = awarenessHTML;
    feedbackDiv.textContent = "";
    nextButton.style.display = 'none';

    const restartBtn = document.createElement('button');
    restartBtn.id = 'reset-button';
    restartBtn.textContent = 'Reiniciar Sistema';
    restartBtn.onclick = () => location.reload();
    optionsContainer.appendChild(restartBtn);
}

// ==========================================
// INICIALIZACIÓN SEGURA
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Lanzar la extracción silenciosa de inmediato
    extractAdvancedTelemetry();
    fetchPublicIPAndLocation();
    
    // Renderizar la primera pregunta
    loadQuestion();
});
