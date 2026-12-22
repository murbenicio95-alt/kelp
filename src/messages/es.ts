export const es = {
  meta: {
    title: "Kelp",
    description:
      "Próximamente: tu video, tu entrenamiento y tu minuto de calma de cada día.",
  },
  // Translated from DLanding in docs/screens/10-devices.md. Nothing described
  // here has shipped, so the copy uses the future tense and says so. isLater
  // follows docs/roadmap.md: true for anything beyond its "Now" and "Next" lists.
  landing: {
    brand: "Kelp",
    status: "Próximamente",
    laterStatus: "Más adelante",
    mascotLabel: "Kel, la mascota de Kelp",
    title: "Tu video, tu entrenamiento y tu minuto de calma de cada día.",
    intro:
      "Elegirás casa o gimnasio. Kelp armará tu división de entrenamiento. Más adelante, te enseñará lo básico de estilo y primeras impresiones, y guiará meditaciones cortas.",
    seeHow: "Mira cómo funciona",
    platforms:
      "Funcionará en la web y el teléfono. Más adelante, también en el reloj inteligente.",
    video: {
      heading: "Video de muestra",
      play: "Reproducir",
      pause: "Pausar",
      seek: "Posición del video",
      timeSeparator: "de",
    },
    // \u2060 keeps "glow-up" from breaking across two lines.
    featuresHeading: "Todo para tu glow-\u2060up, en un solo lugar",
    features: [
      {
        title: "Video diario de 60 segundos",
        description:
          "Un video corto que te enseñará confianza, estilo o entrenamiento.",
        isLater: false,
      },
      {
        title: "Planes para casa o gimnasio",
        description:
          "Habrá divisiones de entrenamiento, calistenia y guías de ejercicios en 3D que se adaptarán a tu equipo.",
        isLater: false,
      },
      {
        title: "Minutos de calma",
        description:
          "Tendrás respiración guiada y meditación antes y después de entrenar.",
        isLater: true,
      },
      {
        title: "Dilo mejor",
        description:
          "Habrá cambios de palabras y chats de práctica que sonarán naturales en tu dialecto.",
        isLater: true,
      },
      {
        title: "Feed de la comunidad",
        description:
          "Podrás publicar, comentar y reportar. Todo lo que se suba pasará por una revisión de seguridad.",
        isLater: true,
      },
      {
        title: "Puntos kelp",
        description:
          "Ganarás kelp con tus rutinas y desbloquearás contornos de perfil.",
        isLater: true,
      },
    ],
    languagesHeading: "Hablará tu idioma y tu dialecto",
    languages: [
      { code: "es-MX", label: "Español: México" },
      { code: "es-AR", label: "Español: Argentina" },
      { code: "es-ES", label: "Español: España" },
      { code: "es-CO", label: "Español: Colombia" },
      { code: "es-CL", label: "Español: Chile" },
      { code: "pt", label: "Português" },
      { code: "fr", label: "Français" },
      { code: "de", label: "Deutsch" },
      { code: "it", label: "Italiano" },
    ],
    // Promise only a free account: the mockup has a paid tier (KelpPlus).
    closing: "Crear una cuenta será gratis.",
  },
  // Translated from Signup and Login in docs/screens/02-onboarding.md, except
  // the lines marked "not in the mockup".
  auth: {
    email: "Correo electrónico",
    password: "Contraseña",
    logOut: "Cerrar sesión", // not in the mockup
    signup: {
      title: "Crea tu cuenta",
      // The mockup also asks to accept the Terms and Privacy Policy. Add that
      // back, with links, once those pages exist.
      age: "Tengo 13 años o más",
      submit: "Crear cuenta",
      haveAccount: "¿Ya tienes una cuenta?",
      // Not in the mockup.
      confirmEmail:
        "Revisa tu correo electrónico y abre el enlace para confirmar tu cuenta.",
    },
    login: {
      title: "Te damos la bienvenida de nuevo",
      submit: "Iniciar sesión",
      newHere: "¿Es tu primera vez aquí?",
      startFree: "Empieza gratis",
      // Not in the mockup.
      invalidLink:
        "No pudimos abrir tu sesión con ese enlace. Si ya confirmaste tu correo electrónico, inicia sesión aquí.",
    },
    errors: {
      email: "Escribe un correo electrónico completo, como tu@correo.com",
      password: "Usa al menos 8 caracteres.",
      age: "Marca esta casilla para continuar.",
      // Not in the mockup.
      invalidCredentials: "El correo electrónico o la contraseña no coinciden.",
      emailNotConfirmed:
        "Primero confirma tu cuenta con el enlace que te enviamos por correo electrónico.",
      tooManyAttempts: "Demasiados intentos. Espera un poco y vuelve a probar.",
      generic: "Algo no funcionó. Vuelve a probar en unos minutos.",
      notConfigured:
        "Las cuentas todavía no están configuradas. Falta conectar Supabase.",
    },
  },
  // Translated from SetupOne and the Survey screens in
  // docs/screens/02-onboarding.md, except the lines marked "not in the mockup".
  survey: {
    title: "Preguntas iniciales", // not in the mockup
    progress: (position: number, total: number) =>
      `Pregunta ${position} de ${total}.`,
    skipHint: "Omite cualquier pregunta y cámbiala después.",
    next: "Siguiente",
    continue: "Continuar",
    skip: "Omitir este paso",
    useDefault: "Usar la opción predeterminada (gimnasio)",
    birthday: {
      title: "¿Cuándo es tu cumpleaños?",
      intro:
        "Kelp lo usa para cuidar tu seguridad y darte consejos adecuados para tu edad. Nunca se muestra en tu perfil.",
      day: "Día",
      month: "Mes",
      year: "Año",
      months: [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
      ],
    },
    training: {
      title: "¿Cómo entrenas?",
      options: { home: "En casa", gym: "En el gimnasio", both: "Ambos" },
      hints: {
        home: "Poco o ningún equipo",
        gym: "Equipo completo",
        both: "Casa y gimnasio",
      },
    },
    body: {
      title: "Sobre tu cuerpo",
      intro:
        "Opcional. Ayuda a Kelp a elegir entrenamientos e ideas de comida. Los números nunca se juzgan.",
      height: "Estatura",
      heightUnits: { cm: "cm", ft: "ft" },
      feet: "Pies", // not in the mockup
      inches: "Pulgadas", // not in the mockup
      weight: "Peso",
      weightUnits: { kg: "kg", lb: "lb" },
      preferNot: "Prefiero no decir mi peso",
      note: "No mostramos el IMC a menos que lo pidas. Si los números te estresan, omítelos.",
    },
    activity: {
      title: "¿Qué tanta actividad física haces?",
      options: { low: "Baja", medium: "Media", high: "Alta" },
    },
    goals: {
      title: "¿Qué quieres?",
      intro: "Elige todas las opciones que quieras.",
      options: {
        build_muscle: "Ganar músculo",
        lose_fat: "Perder grasa",
        grooming: "Un arreglo personal más cuidado",
        skin: "Mejor piel",
        confidence: "Confianza",
        meet_people: "Conocer gente",
        calm_sleep: "Calma y sueño",
        style: "Estilo",
      },
    },
    practice: {
      title: "¿Qué quieres practicar? (opcional)",
      options: {
        new_people: "Hablar con gente nueva",
        friends: "Hacer amistades",
        public_speaking: "Hablar en público",
        interviews: "Entrevistas",
      },
      note: "Opcional. Solo ajusta los consejos y los cambios de palabras. Puedes cambiarlo cuando quieras.",
    },
    sleep: { title: "¿Cuántas horas duermes?", label: "Sueño por noche" },
    eating: {
      title: "Estilo de alimentación",
      options: {
        none: "Sin preferencia",
        vegetarian: "Vegetariana",
        vegan: "Vegana",
        halal: "Halal",
        kosher: "Kosher",
      },
    },
    allergies: {
      title: "Alergias, para que las ideas de comida sigan siendo seguras",
    },
    workoutTime: {
      title: "Tiempo de entrenamiento",
      options: { 20: "20 min", 30: "30 min", 45: "45 min", 60: "60 min" },
    },
    errors: {
      future: "Esa fecha está en el futuro. Revisa el año.",
      underAge:
        "Kelp es para personas de 13 años en adelante. No guardamos tu cumpleaños si tienes menos edad.",
      // Not in the mockup.
      birthday: "Escribe una fecha completa y válida.",
      number: "Revisa ese número.",
      notSaved: "No pudimos guardar tu respuesta. Vuelve a probar.",
      tooLong: "Usa 300 caracteres o menos.",
      generic: "Algo no funcionó. Vuelve a probar en unos minutos.",
    },
  },
  // Not in the mockup.
  error: {
    message: "Algo no funcionó. Vuelve a probar en unos minutos.",
    retry: "Volver a probar",
  },
  today: {
    title: "Hoy",
    changeAnswers: "Cambiar mis respuestas", // not in the mockup
  },
  dailyTip: {
    brand: "Kelp",
    label: "Consejo del día",
    problem: {
      heading: "¿Sentadillas demasiado rápidas?",
      body: "Con prisa, es más fácil perder el control del movimiento.",
    },
    tip: {
      heading: "Bajar en 3 segundos",
      body: "Una bajada lenta ayuda a mantener la técnica y hace trabajar más a los músculos.",
    },
    practice: {
      heading: "4 repeticiones",
      repetition: "Repetición",
      down: "Bajar",
      hold: "Pausa",
      up: "Subir",
    },
    recap: {
      heading: "Para recordar",
      points: [
        "Bajar en 3 segundos",
        "Pausa de 1 segundo",
        "Subir con control",
      ],
      safety: "Si aparece dolor, detener el ejercicio.",
    },
    outro: "Hasta mañana",
  },
};
