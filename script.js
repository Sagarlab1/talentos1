const questions = [
  {
    text: "¿Qué actividades disfrutas tanto que pierdes la noción del tiempo?",
    options: [
      { text: "Inventar historias, diseños o soluciones nuevas", talent: "Creatividad" },
      { text: "Organizar y motivar a un equipo hacia un objetivo", talent: "Liderazgo" },
      { text: "Resolver puzzles, analizar datos o encontrar patrones", talent: "Análisis" },
      { text: "Hablar en público o escribir de forma persuasiva", talent: "Comunicación" },
      { text: "Superar obstáculos personales o retos difíciles", talent: "Resiliencia" },
      { text: "Escuchar y apoyar emocionalmente a otros", talent: "Empatía" }
    ]
  },
  {
    text: "¿En qué tareas suelen pedirte ayuda tus colegas o amigos?",
    options: [
      { text: "Generar ideas creativas para proyectos", talent: "Creatividad" },
      { text: "Tomar decisiones o liderar iniciativas", talent: "Liderazgo" },
      { text: "Desglosar problemas complejos", talent: "Análisis" },
      { text: "Redactar textos o dar presentaciones", talent: "Comunicación" },
      { text: "Mantener la calma bajo presión", talent: "Resiliencia" },
      { text: "Ofrecer consejos emocionales", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué habilidades desarrollaste con más facilidad?",
    options: [
      { text: "Pensar de forma original e innovadora", talent: "Creatividad" },
      { text: "Inspirar y guiar a otros", talent: "Liderazgo" },
      { text: "Resolver problemas lógicos o técnicos", talent: "Análisis" },
      { text: "Comunicarme de forma clara y efectiva", talent: "Comunicación" },
      { text: "Adaptarme a situaciones desafiantes", talent: "Resiliencia" },
      { text: "Conectar emocionalmente con otros", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué retos disfrutas enfrentar?",
    options: [
      { text: "Crear algo único desde cero", talent: "Creatividad" },
      { text: "Dirigir un proyecto con múltiples personas", talent: "Liderazgo" },
      { text: "Analizar datos complejos para soluciones", talent: "Análisis" },
      { text: "Convencer a otros con mis ideas", talent: "Comunicación" },
      { text: "Superar adversidades o fracasos", talent: "Resiliencia" },
      { text: "Ayudar a alguien a superar un problema personal", talent: "Empatía" }
    ]
  },
  {
    text: "¿En qué proyectos te sientes más motivado?",
    options: [
      { text: "Diseñar conceptos o productos innovadores", talent: "Creatividad" },
      { text: "Liderar iniciativas con impacto grupal", talent: "Liderazgo" },
      { text: "Resolver problemas técnicos o estratégicos", talent: "Análisis" },
      { text: "Crear contenido inspirador o educativo", talent: "Comunicación" },
      { text: "Persistir en tareas largas y desafiantes", talent: "Resiliencia" },
      { text: "Colaborar para mejorar el bienestar de otros", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué temas investigas por curiosidad?",
    options: [
      { text: "Nuevas formas de arte o innovación", talent: "Creatividad" },
      { text: "Estrategias de liderazgo o gestión", talent: "Liderazgo" },
      { text: "Ciencia, datos o tecnología", talent: "Análisis" },
      { text: "Técnicas de comunicación o narrativa", talent: "Comunicación" },
      { text: "Historias de superación personal", talent: "Resiliencia" },
      { text: "Psicología o comportamiento humano", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué actividades te dan más energía?",
    options: [
      { text: "Explorar ideas originales", talent: "Creatividad" },
      { text: "Motivar a un grupo hacia el éxito", talent: "Liderazgo" },
      { text: "Resolver problemas complejos", talent: "Análisis" },
      { text: "Contar historias o dar discursos", talent: "Comunicación" },
      { text: "Enfrentar retos con determinación", talent: "Resiliencia" },
      { text: "Apoyar a otros en momentos difíciles", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué logros te llenan de orgullo?",
    options: [
      { text: "Crear algo único y reconocido", talent: "Creatividad" },
      { text: "Liderar un equipo al éxito", talent: "Liderazgo" },
      { text: "Resolver un problema difícil", talent: "Análisis" },
      { text: "Inspirar a otros con mis palabras", talent: "Comunicación" },
      { text: "Superar una gran adversidad", talent: "Resiliencia" },
      { text: "Ayudar a alguien a crecer", talent: "Empatía" }
    ]
  },
  {
    text: "¿Cómo abordas un problema complejo?",
    options: [
      { text: "Busco soluciones fuera de lo común", talent: "Creatividad" },
      { text: "Organizo un plan y delego tareas", talent: "Liderazgo" },
      { text: "Analizo datos y encuentro patrones", talent: "Análisis" },
      { text: "Explico el problema claramente a otros", talent: "Comunicación" },
      { text: "Persisto hasta encontrar una solución", talent: "Resiliencia" },
      { text: "Considero el impacto en las personas", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué reconocen en ti tus amigos?",
    options: [
      { text: "Mi capacidad para innovar", talent: "Creatividad" },
      { text: "Mi habilidad para liderar", talent: "Liderazgo" },
      { text: "Mi pensamiento lógico", talent: "Análisis" },
      { text: "Mi claridad al expresarme", talent: "Comunicación" },
      { text: "Mi fuerza ante desafíos", talent: "Resiliencia" },
      { text: "Mi apoyo y comprensión", talent: "Empatía" }
    ]
  },
  {
    text: "¿Qué impacto disfrutas generar?",
    options: [
      { text: "Inspirar con ideas nuevas", talent: "Creatividad" },
      { text: "Guiar a otros al éxito", talent: "Liderazgo" },
      { text: "Resolver problemas prácticos", talent: "Análisis" },
      { text: "Motivar con mis palabras", talent: "Comunicación" },
      { text: "Dar fuerza en momentos duros", talent: "Resiliencia" },
      { text: "Crear conexiones humanas", talent: "Empatía" }
    ]
  },
  {
    text: "¿En qué áreas te sientes naturalmente competente?",
    options: [
      { text: "Generar ideas únicas", talent: "Creatividad" },
      { text: "Dirigir y organizar equipos", talent: "Liderazgo" },
      { text: "Descomponer problemas complejos", talent: "Análisis" },
      { text: "Comunicarme con impacto", talent: "Comunicación" },
      { text: "Manejar situaciones difíciles", talent: "Resiliencia" },
      { text: "Entender y apoyar a otros", talent: "Empatía" }
    ]
  }
];

const talents = {
  Creatividad: 0,
  Liderazgo: 0,
  Análisis: 0,
  Comunicación: 0,
  Resiliencia: 0,
  Empatía: 0
};

document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const quiz = document.getElementById("quiz");
  const results = document.getElementById("results");
  const form = document.getElementById("talentForm");
  const startBtn = document.getElementById("startBtn");
  const submitBtn = document.getElementById("submitBtn");
  const restartBtn = document.getElementById("restartBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const resultDiv = document.getElementById("talentResults");
  const progress = document.getElementById("progress");

  // Generar preguntas dinámicamente
  questions.forEach((q, idx) => {
    const div = document.createElement("div");
    div.classList.add("question");
    div.innerHTML = `<p><strong>${idx+1}. ${q.text}</strong></p>`;
    q.options.forEach((opt, i) => {
      div.innerHTML += `
        <label>
          <input type="radio" name="q${idx}" value="${opt.talent}" aria-label="${opt.text}">
          ${opt.text}
        </label>
      `;
    });
    form.appendChild(div);
  });

  // Actualizar barra de progreso
  const updateProgress = () => {
    const inputs = form.querySelectorAll("input[type=radio]:checked");
    const progressPercent = (inputs.length / questions.length) * 100;
    progress.style.width = `${progressPercent}%`;
    progress.setAttribute("aria-valuenow", Math.round(progressPercent));
    console.log(`Progreso actualizado: ${progressPercent}%`);
  };

  form.addEventListener("change", updateProgress);

  // Evento para comenzar evaluación
  startBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Prevenir comportamiento por defecto
    console.log("Botón 'Comenzar Evaluación' presionado");
    intro.classList.remove("active");
    intro.classList.add("hidden");
    quiz.classList.remove("hidden");
    quiz.classList.add("active");
    results.classList.add("hidden"); // Asegurar que resultados esté oculto
    results.classList.remove("active");
    form.reset(); // Reiniciar formulario
    progress.style.width = "0%"; // Reiniciar progreso
    progress.setAttribute("aria-valuenow", 0);
  });

  // Evento para enviar respuestas
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Botón 'Ver Resultados' presionado");
    const data = new FormData(form);
    let answers = [];
    for (let i = 0; i < questions.length; i++) {
      answers.push(data.get(`q${i}`));
    }

    if (answers.includes(null)) {
      alert("Por favor responde todas las preguntas");
      console.log("Faltan respuestas, mostrando alerta");
      return;
    }

    // Reiniciar talentos
    for (let key in talents) talents[key] = 0;

    // Calcular puntuaciones
    answers.forEach((talent, idx) => {
      if (talent) {
        talents[talent] += 3;
        console.log(`Pregunta ${idx + 1}: ${talent} +3 puntos`);
      }
    });

    const maxScore = questions.length * 3;
    const sorted = Object.entries(talents).sort((a, b) => b[1] - a[1]);
    resultDiv.innerHTML = "";

    // Mostrar resultados con íconos
    sorted.forEach(([talent, val]) => {
      const percentage = ((val / maxScore) * 100).toFixed(1);
      const icon = val >= maxScore * 0.7 ? '⭐⭐⭐' : val >= maxScore * 0.4 ? '⭐⭐' : '⭐';
      resultDiv.innerHTML += `
        <div>
          <h3>${talent} ${icon}</h3>
          <p>Puntuación: ${val} (${percentage}%)</p>
          <p>${getTalentInsight(talent, val)}</p>
        </div>
      `;
    });

    // Generar gráfico
    const ctx = document.getElementById("talentChart").getContext("2d");
    if (ctx) {
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: Object.keys(talents),
          datasets: [{
            label: "Puntuación de Talentos",
            data: Object.values(talents),
            backgroundColor: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeead", "#d4a5a5"],
            borderColor: ["#ff4b4b", "#2eada4", "#2597b1", "#76ae94", "#dfce8d", "#b48585"],
            borderWidth: 1
          }]
        },
        options: {
          scales: {
            y: { beginAtZero: true, max: maxScore }
          },
          plugins: {
            legend: { display: false },
            title: { display: true, text: "Tus Talentos" }
          }
        }
      });
      console.log("Gráfico generado");
    } else {
      console.error("No se encontró el canvas para el gráfico");
    }

    quiz.classList.remove("active");
    quiz.classList.add("hidden");
    results.classList.remove("hidden");
    results.classList.add("active");
  });

  // Reiniciar evaluación
  restartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Botón 'Reiniciar' presionado");
    results.classList.remove("active");
    results.classList.add("hidden");
    intro.classList.remove("hidden");
    intro.classList.add("active");
    form.reset();
    progress.style.width = "0%";
    progress.setAttribute("aria-valuenow", 0);
    resultDiv.innerHTML = "";
    const canvas = document.getElementById("talentChart");
    if (canvas) canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
  });

  // Descargar PDF
  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Botón 'Descargar PDF' presionado");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Informe de Talentos", 20, 20);
    doc.setFontSize(12);
    let y = 40;
    Object.entries(talents).forEach(([talent, val]) => {
      const percentage = ((val / (questions.length * 3)) * 100).toFixed(1);
      doc.text(`${talent}: ${val} puntos (${percentage}%)`, 20, y);
      doc.text(getTalentInsight(talent, val), 20, y + 10);
      y += 30;
    });
    doc.text("Recomendaciones Generales:", 20, y);
    doc.text("- Practica tus talentos top diariamente.", 20, y + 10);
    doc.text("- Lee 'StrengthsFinder 2.0' para más insights.", 20, y + 20);
    doc.save("informe_talentos.pdf");
  });
});

function getTalentInsight(talent, score) {
  const maxScore = questions.length * 3;
  const insights = {
    Creatividad: {
      high: "Eres un innovador nato. Tus ideas originales inspiran. Recomendación: Dedica 30 min diarios a un proyecto creativo (ej., escribir, dibujar).",
      mid: "Tienes un potencial creativo sólido. Recomendación: Lee 'Creativity, Inc.' de Ed Catmull para potenciar tus habilidades.",
      low: "Tu creatividad está en desarrollo. Recomendación: Únete a un taller de brainstorming para despertar ideas."
    },
    Liderazgo: {
      high: "Inspiras y guías con facilidad. Recomendación: Lidera un pequeño proyecto comunitario para crecer.",
      mid: "Tienes habilidades de liderazgo. Recomendación: Practica delegar tareas en tu próximo proyecto.",
      low: "El liderazgo es un área a explorar. Recomendación: Lee 'Leaders Eat Last' de Simon Sinek."
    },
    Análisis: {
      high: "Tu mente analítica resuelve problemas complejos. Recomendación: Aplica tu lógica en un proyecto de datos.",
      mid: "Tienes buen ojo para los detalles. Recomendación: Practica resolver puzzles lógicos semanalmente.",
      low: "El análisis es un área a fortalecer. Recomendación: Juega ajedrez o usa apps como Lumosity."
    },
    Comunicación: {
      high: "Tus palabras motivan e inspiran. Recomendación: Crea un blog o canal para compartir tus ideas.",
      mid: "Comunicas con claridad. Recomendación: Practica presentaciones en Toastmasters.",
      low: "La comunicación puede mejorar. Recomendación: Lee 'Talk Like TED' de Carmine Gallo."
    },
    Resiliencia: {
      high: "Enfrentas retos con fuerza. Recomendación: Establece metas SMART para superar obstáculos grandes.",
      mid: "Manejas bien la adversidad. Recomendación: Practica mindfulness con Headspace.",
      low: "La resiliencia es una oportunidad. Recomendación: Lee 'Grit' de Angela Duckworth."
    },
    Empatía: {
      high: "Conectas profundamente con otros. Recomendación: Únete a un grupo de voluntariado.",
      mid: "Tienes sensibilidad emocional. Recomendación: Practica la escucha activa diariamente.",
      low: "La empatía puede crecer. Recomendación: Lee 'Emotional Intelligence' de Daniel Goleman."
    }
  };
  if (score >= maxScore * 0.7) return insights[talent].high;
  if (score >= maxScore * 0.4) return insights[talent].mid;
  return insights[talent].low;
}