const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const SUPPORTED_LANGS = ["hr", "en", "es", "it", "fr", "ru"];

const profileCatalog = {
  lingvisticka: {
    hr: {
      title: "Lingvistička inteligencija",
      description:
        "S lakoćom barataš riječima, jasno oblikuješ misli i dobro pamtiš imena, pojmove i informacije.",
      jobs: ["Pisac", "Novinar", "Odvjetnik", "Učitelj", "Prevoditelj"],
    },
    en: {
      title: "Linguistic intelligence",
      description:
        "You work with words naturally, express ideas clearly, and remember names, concepts, and information with ease.",
      jobs: ["Writer", "Journalist", "Lawyer", "Teacher", "Translator"],
    },
    es: {
      title: "Inteligencia lingüística",
      description:
        "Manejas las palabras con soltura, expresas ideas con claridad y recuerdas nombres, conceptos e información con facilidad.",
      jobs: ["Escritor", "Periodista", "Abogado", "Profesor", "Traductor"],
    },
    it: {
      title: "Intelligenza linguistica",
      description:
        "Usi le parole con naturalezza, esprimi le idee con chiarezza e ricordi facilmente nomi, concetti e informazioni.",
      jobs: ["Scrittore", "Giornalista", "Avvocato", "Insegnante", "Traduttore"],
    },
    fr: {
      title: "Intelligence linguistique",
      description:
        "Tu manies facilement les mots, exprimes clairement tes idées et retiens aisément noms, notions et informations.",
      jobs: ["Écrivain", "Journaliste", "Avocat", "Enseignant", "Traducteur"],
    },
    ru: {
      title: "Лингвистический интеллект",
      description:
        "Ты легко работаешь со словами, ясно формулируешь мысли и хорошо запоминаешь имена, понятия и факты.",
      jobs: ["Писатель", "Журналист", "Юрист", "Учитель", "Переводчик"],
    },
  },
  "logicko-matematicka": {
    hr: {
      title: "Logičko-matematička inteligencija",
      description:
        "Prirodno te privlače obrasci, brojevi, strategije i analitičko rješavanje problema.",
      jobs: ["Znanstvenik", "Inženjer", "Programer", "Računovođa", "Detektiv"],
    },
    en: {
      title: "Logical-mathematical intelligence",
      description:
        "You are naturally drawn to patterns, numbers, strategy, and analytical problem-solving.",
      jobs: ["Scientist", "Engineer", "Programmer", "Accountant", "Detective"],
    },
    es: {
      title: "Inteligencia lógico-matemática",
      description:
        "Te atraen de forma natural los patrones, los números, la estrategia y la resolución analítica de problemas.",
      jobs: ["Científico", "Ingeniero", "Programador", "Contable", "Detective"],
    },
    it: {
      title: "Intelligenza logico-matematica",
      description:
        "Sei naturalmente attratto da schemi, numeri, strategie e dalla risoluzione analitica dei problemi.",
      jobs: ["Scienziato", "Ingegnere", "Programmatore", "Contabile", "Detective"],
    },
    fr: {
      title: "Intelligence logico-mathématique",
      description:
        "Tu es naturellement attiré par les schémas, les nombres, la stratégie et la résolution analytique des problèmes.",
      jobs: ["Scientifique", "Ingénieur", "Programmeur", "Comptable", "Détective"],
    },
    ru: {
      title: "Логико-математический интеллект",
      description:
        "Тебя естественно привлекают закономерности, числа, стратегии и аналитическое решение задач.",
      jobs: ["Учёный", "Инженер", "Программист", "Бухгалтер", "Детектив"],
    },
  },
  prostorna: {
    hr: {
      title: "Prostorna inteligencija",
      description:
        "Dobro zamišljaš oblike, prostor i strukture te uživaš u vizualnom stvaranju i dizajnu.",
      jobs: ["Arhitekt", "Grafički dizajner", "Pilot", "Kipar", "Mornar"],
    },
    en: {
      title: "Spatial intelligence",
      description:
        "You imagine shapes, space, and structures well, and you enjoy visual creation and design.",
      jobs: ["Architect", "Graphic designer", "Pilot", "Sculptor", "Sailor"],
    },
    es: {
      title: "Inteligencia espacial",
      description:
        "Imaginas bien formas, espacios y estructuras, y disfrutas de la creación visual y del diseño.",
      jobs: ["Arquitecto", "Diseñador gráfico", "Piloto", "Escultor", "Marinero"],
    },
    it: {
      title: "Intelligenza spaziale",
      description:
        "Immagini bene forme, spazi e strutture e ti piace creare e progettare in modo visivo.",
      jobs: ["Architetto", "Graphic designer", "Pilota", "Scultore", "Marinaio"],
    },
    fr: {
      title: "Intelligence spatiale",
      description:
        "Tu imagines bien les formes, l'espace et les structures, et tu apprécies la création visuelle et le design.",
      jobs: ["Architecte", "Graphiste", "Pilote", "Sculpteur", "Marin"],
    },
    ru: {
      title: "Пространственный интеллект",
      description:
        "Ты хорошо представляешь формы, пространство и структуры и любишь визуальное творчество и дизайн.",
      jobs: ["Архитектор", "Графический дизайнер", "Пилот", "Скульптор", "Моряк"],
    },
  },
  "tjelesno-kinesteticka": {
    hr: {
      title: "Tjelesno-kinestetička inteligencija",
      description:
        "Vješto koristiš tijelo i ruke, brzo učiš kroz pokret i dobro se snalaziš u praktičnim zadatcima.",
      jobs: ["Sportaš", "Kirurg", "Fizioterapeut", "Glumac", "Automehaničar"],
    },
    en: {
      title: "Bodily-kinesthetic intelligence",
      description:
        "You use your body and hands skillfully, learn quickly through movement, and handle practical tasks well.",
      jobs: ["Athlete", "Surgeon", "Physiotherapist", "Actor", "Auto mechanic"],
    },
    es: {
      title: "Inteligencia corporal-cinestésica",
      description:
        "Usas el cuerpo y las manos con destreza, aprendes rápido mediante el movimiento y te desenvuelves bien en tareas prácticas.",
      jobs: ["Deportista", "Cirujano", "Fisioterapeuta", "Actor", "Mecánico"],
    },
    it: {
      title: "Intelligenza corporeo-cinestetica",
      description:
        "Usi con abilità il corpo e le mani, impari rapidamente attraverso il movimento e ti orienti bene nei compiti pratici.",
      jobs: ["Sportivo", "Chirurgo", "Fisioterapista", "Attore", "Meccanico"],
    },
    fr: {
      title: "Intelligence corporelle-kinesthésique",
      description:
        "Tu utilises habilement ton corps et tes mains, apprends vite par le mouvement et réussis bien les tâches pratiques.",
      jobs: ["Sportif", "Chirurgien", "Kinésithérapeute", "Acteur", "Mécanicien"],
    },
    ru: {
      title: "Телесно-кинестетический интеллект",
      description:
        "Ты умело используешь тело и руки, быстро учишься через движение и хорошо справляешься с практическими задачами.",
      jobs: ["Спортсмен", "Хирург", "Физиотерапевт", "Актёр", "Автомеханик"],
    },
  },
  glazbena: {
    hr: {
      title: "Glazbena inteligencija",
      description:
        "Osjetljiv si na ritam, melodiju i tonske nijanse te lako prepoznaješ glazbene obrasce.",
      jobs: ["Glazbenik", "Kompozitor", "Ton-majstor", "DJ", "Dirigent"],
    },
    en: {
      title: "Musical intelligence",
      description:
        "You are sensitive to rhythm, melody, and tonal nuance, and you recognize musical patterns easily.",
      jobs: ["Musician", "Composer", "Sound engineer", "DJ", "Conductor"],
    },
    es: {
      title: "Inteligencia musical",
      description:
        "Eres sensible al ritmo, la melodía y los matices tonales, y reconoces con facilidad patrones musicales.",
      jobs: ["Músico", "Compositor", "Técnico de sonido", "DJ", "Director de orquesta"],
    },
    it: {
      title: "Intelligenza musicale",
      description:
        "Sei sensibile al ritmo, alla melodia e alle sfumature tonali, e riconosci facilmente gli schemi musicali.",
      jobs: ["Musicista", "Compositore", "Tecnico del suono", "DJ", "Direttore d'orchestra"],
    },
    fr: {
      title: "Intelligence musicale",
      description:
        "Tu es sensible au rythme, à la mélodie et aux nuances sonores, et tu repères facilement les structures musicales.",
      jobs: ["Musicien", "Compositeur", "Ingénieur du son", "DJ", "Chef d'orchestre"],
    },
    ru: {
      title: "Музыкальный интеллект",
      description:
        "Ты тонко чувствуешь ритм, мелодию и звуковые оттенки и легко распознаёшь музыкальные закономерности.",
      jobs: ["Музыкант", "Композитор", "Звукорежиссёр", "DJ", "Дирижёр"],
    },
  },
  interpersonalna: {
    hr: {
      title: "Interpersonalna inteligencija",
      description:
        "Dobro razumiješ druge ljude, njihove emocije i motive te se prirodno snalaziš u suradnji.",
      jobs: ["Psiholog", "Menadžer", "Prodavač", "Političar", "Socijalni radnik"],
    },
    en: {
      title: "Interpersonal intelligence",
      description:
        "You understand other people, their emotions, and motives well, and collaboration comes naturally to you.",
      jobs: ["Psychologist", "Manager", "Salesperson", "Politician", "Social worker"],
    },
    es: {
      title: "Inteligencia interpersonal",
      description:
        "Comprendes bien a otras personas, sus emociones y motivaciones, y te desenvuelves con naturalidad en la colaboración.",
      jobs: ["Psicólogo", "Gerente", "Vendedor", "Político", "Trabajador social"],
    },
    it: {
      title: "Intelligenza interpersonale",
      description:
        "Comprendi bene le altre persone, le loro emozioni e motivazioni e ti muovi con naturalezza nella collaborazione.",
      jobs: ["Psicologo", "Manager", "Venditore", "Politico", "Assistente sociale"],
    },
    fr: {
      title: "Intelligence interpersonnelle",
      description:
        "Tu comprends bien les autres, leurs émotions et leurs motivations, et la coopération te vient naturellement.",
      jobs: ["Psychologue", "Manager", "Commercial", "Politicien", "Travailleur social"],
    },
    ru: {
      title: "Межличностный интеллект",
      description:
        "Ты хорошо понимаешь других людей, их эмоции и мотивы, и взаимодействие с людьми даётся тебе естественно.",
      jobs: ["Психолог", "Менеджер", "Продавец", "Политик", "Социальный работник"],
    },
  },
  intrapersonalna: {
    hr: {
      title: "Intrapersonalna inteligencija",
      description:
        "Imaš snažnu sposobnost samopromatranja, osobne refleksije i postavljanja vlastitih ciljeva.",
      jobs: ["Filozof", "Poduzetnik", "Psihoterapeut", "Pisac autobiografija"],
    },
    en: {
      title: "Intrapersonal intelligence",
      description:
        "You have a strong capacity for self-reflection, inner observation, and setting your own goals.",
      jobs: ["Philosopher", "Entrepreneur", "Psychotherapist", "Memoir writer"],
    },
    es: {
      title: "Inteligencia intrapersonal",
      description:
        "Tienes una fuerte capacidad de autorreflexión, observación interior y establecimiento de metas personales.",
      jobs: ["Filósofo", "Emprendedor", "Psicoterapeuta", "Autor de memorias"],
    },
    it: {
      title: "Intelligenza intrapersonale",
      description:
        "Hai una forte capacità di autoriflessione, osservazione interiore e definizione dei tuoi obiettivi.",
      jobs: ["Filosofo", "Imprenditore", "Psicoterapeuta", "Autore autobiografico"],
    },
    fr: {
      title: "Intelligence intrapersonnelle",
      description:
        "Tu possèdes une forte capacité d'introspection, de réflexion personnelle et de définition de tes propres objectifs.",
      jobs: ["Philosophe", "Entrepreneur", "Psychothérapeute", "Auteur autobiographique"],
    },
    ru: {
      title: "Внутриличностный интеллект",
      description:
        "У тебя сильно развиты самоанализ, внутренняя рефлексия и умение ставить собственные цели.",
      jobs: ["Философ", "Предприниматель", "Психотерапевт", "Автор мемуаров"],
    },
  },
  prirodoslovna: {
    hr: {
      title: "Prirodoslovna inteligencija",
      description:
        "Lako uočavaš pojave u prirodi, razlike među živim bićima i promjene u okolišu.",
      jobs: ["Biolog", "Veterinar", "Ekolog", "Poljoprivrednik", "Meteorolog"],
    },
    en: {
      title: "Naturalistic intelligence",
      description:
        "You easily notice patterns in nature, differences among living beings, and changes in the environment.",
      jobs: ["Biologist", "Veterinarian", "Ecologist", "Farmer", "Meteorologist"],
    },
    es: {
      title: "Inteligencia naturalista",
      description:
        "Detectas con facilidad fenómenos de la naturaleza, diferencias entre seres vivos y cambios en el entorno.",
      jobs: ["Biólogo", "Veterinario", "Ecólogo", "Agricultor", "Meteorólogo"],
    },
    it: {
      title: "Intelligenza naturalistica",
      description:
        "Cogli facilmente i fenomeni naturali, le differenze tra gli esseri viventi e i cambiamenti nell'ambiente.",
      jobs: ["Biologo", "Veterinario", "Ecologo", "Agricoltore", "Meteorologo"],
    },
    fr: {
      title: "Intelligence naturaliste",
      description:
        "Tu repères facilement les phénomènes naturels, les différences entre les êtres vivants et les changements de l'environnement.",
      jobs: ["Biologiste", "Vétérinaire", "Écologue", "Agriculteur", "Météorologue"],
    },
    ru: {
      title: "Натуралистический интеллект",
      description:
        "Ты легко замечаешь явления природы, различия между живыми существами и изменения в окружающей среде.",
      jobs: ["Биолог", "Ветеринар", "Эколог", "Фермер", "Метеоролог"],
    },
  },
};

const summaryTexts = {
  hr: {
    emptyHeading: "Tvoj profil tek se nazire",
    emptyOverview:
      "Nijedna inteligencija nije izrazito dominirala u odabirima. To ne znači da nemaš talente, nego da tvoji interesi možda traže detaljnije ispitivanje.",
    emptyRecommendations: [
      "Pokušaj ponovno i odgovaraj prema onome što najčešće vrijedi za tebe.",
      "Razmisli o aktivnostima u kojima gubiš pojam o vremenu.",
      "Razgovaraj s nastavnikom, pedagogom ili mentorom o svojim sklonostima.",
    ],
    blendedJoiner: " te ",
    blendedPrefix: "Uz nju se ističu i ",
    blendedSuffix: ".",
    singleNote: "Tvoj odgovor pokazuje jasno izražen smjer interesa.",
    primaryHeading: (title) => `Najizraženija je ${title.toLowerCase()}`,
    error: "Neispravan zahtjev. Očekivan je JSON oblik s poljem answers.",
  },
  en: {
    emptyHeading: "Your profile is still taking shape",
    emptyOverview:
      "No intelligence stood out strongly in your choices. That does not mean you lack talent; it may simply mean your interests need a more detailed look.",
    emptyRecommendations: [
      "Try again and answer according to what is most often true for you.",
      "Think about activities in which you lose track of time.",
      "Talk with a teacher, counselor, or mentor about your strengths.",
    ],
    blendedJoiner: " and ",
    blendedPrefix: "Other strong areas include ",
    blendedSuffix: ".",
    singleNote: "Your answers show a clearly defined direction of interest.",
    primaryHeading: (title) => `Your strongest area is ${title.toLowerCase()}`,
    error: "Invalid request. Expected JSON with an answers field.",
  },
  es: {
    emptyHeading: "Tu perfil aún se está definiendo",
    emptyOverview:
      "Ninguna inteligencia dominó claramente en tus elecciones. Eso no significa que no tengas talento, sino que quizá tus intereses necesiten un análisis más profundo.",
    emptyRecommendations: [
      "Inténtalo de nuevo y responde según lo que suele ser cierto en ti.",
      "Piensa en actividades en las que pierdes la noción del tiempo.",
      "Habla con un profesor, orientador o mentor sobre tus fortalezas.",
    ],
    blendedJoiner: " y ",
    blendedPrefix: "También destacan ",
    blendedSuffix: ".",
    singleNote: "Tus respuestas muestran una dirección de interés claramente definida.",
    primaryHeading: (title) => `La más destacada es ${title.toLowerCase()}`,
    error: "Solicitud no válida. Se esperaba JSON con el campo answers.",
  },
  it: {
    emptyHeading: "Il tuo profilo è ancora in definizione",
    emptyOverview:
      "Nessuna intelligenza ha dominato chiaramente nelle tue scelte. Questo non significa che tu non abbia talento, ma che i tuoi interessi potrebbero richiedere un'analisi più approfondita.",
    emptyRecommendations: [
      "Prova di nuovo e rispondi in base a ciò che è più spesso vero per te.",
      "Pensa alle attività in cui perdi la cognizione del tempo.",
      "Parla con un insegnante, un orientatore o un mentore dei tuoi punti di forza.",
    ],
    blendedJoiner: " e ",
    blendedPrefix: "Si distinguono anche ",
    blendedSuffix: ".",
    singleNote: "Le tue risposte mostrano una direzione d'interesse ben definita.",
    primaryHeading: (title) => `La più evidente è ${title.toLowerCase()}`,
    error: "Richiesta non valida. Era atteso JSON con il campo answers.",
  },
  fr: {
    emptyHeading: "Ton profil se dessine encore",
    emptyOverview:
      "Aucune intelligence n'a dominé clairement dans tes choix. Cela ne signifie pas que tu manques de talent, mais que tes intérêts méritent peut-être une analyse plus approfondie.",
    emptyRecommendations: [
      "Essaie à nouveau et réponds selon ce qui est le plus souvent vrai pour toi.",
      "Pense aux activités dans lesquelles tu perds la notion du temps.",
      "Parle de tes points forts avec un enseignant, un conseiller ou un mentor.",
    ],
    blendedJoiner: " et ",
    blendedPrefix: "D'autres points forts sont ",
    blendedSuffix: ".",
    singleNote: "Tes réponses montrent une orientation d'intérêt clairement marquée.",
    primaryHeading: (title) => `La plus marquée est ${title.toLowerCase()}`,
    error: "Requête invalide. Un JSON avec le champ answers était attendu.",
  },
  ru: {
    emptyHeading: "Твой профиль ещё формируется",
    emptyOverview:
      "Ни один тип интеллекта не оказался явно доминирующим в твоих ответах. Это не значит, что у тебя нет талантов; возможно, твоим интересам нужен более глубокий анализ.",
    emptyRecommendations: [
      "Попробуй ещё раз и отвечай так, как это чаще всего бывает у тебя.",
      "Подумай о занятиях, в которых ты теряешь счёт времени.",
      "Поговори с учителем, наставником или консультантом о своих сильных сторонах.",
    ],
    blendedJoiner: " и ",
    blendedPrefix: "Также заметно выражены ",
    blendedSuffix: ".",
    singleNote: "Твои ответы показывают достаточно чёткое направление интересов.",
    primaryHeading: (title) => `Наиболее выражен ${title.toLowerCase()}`,
    error: "Некорректный запрос. Ожидался JSON с полем answers.",
  },
};

const profileOrder = Object.keys(profileCatalog);

function getLang(lang) {
  return SUPPORTED_LANGS.includes(lang) ? lang : "hr";
}

function localizeProfile(profileId, lang) {
  const localized = profileCatalog[profileId][lang] || profileCatalog[profileId].hr;
  return { id: profileId, ...localized };
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

function sendFile(response, filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
  };

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Datoteka nije pronađena.");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[extension] || "application/octet-stream",
    });
    response.end(content);
  });
}

function buildSummary(matchIds, lang) {
  const copy = summaryTexts[lang];

  if (matchIds.length === 0) {
    return {
      heading: copy.emptyHeading,
      overview: copy.emptyOverview,
      recommendations: copy.emptyRecommendations,
      matches: profileOrder.slice(0, 3).map((profileId) => localizeProfile(profileId, lang)),
    };
  }

  const topMatches = matchIds.slice(0, 3).map((profileId) => localizeProfile(profileId, lang));
  const primary = topMatches[0];
  const blendedNote =
    topMatches.length > 1
      ? `${copy.blendedPrefix}${topMatches
          .slice(1)
          .map((item) => item.title.toLowerCase())
          .join(copy.blendedJoiner)}${copy.blendedSuffix}`
      : copy.singleNote;

  return {
    heading: copy.primaryHeading(primary.title),
    overview: `${primary.description} ${blendedNote}`,
    recommendations: Array.from(new Set(topMatches.flatMap((item) => item.jobs))).slice(0, 8),
    matches: topMatches,
  };
}

function analyzeAnswers(rawAnswers, lang) {
  const answers = Array.isArray(rawAnswers) ? rawAnswers : [];
  const matchIds = profileOrder.filter((profileId, index) => answers[index] === true);
  return buildSummary(matchIds, lang);
}

function handleApiAnalyze(request, response) {
  let body = "";

  request.on("data", (chunk) => {
    body += chunk;
    if (body.length > 1e6) {
      request.socket.destroy();
    }
  });

  request.on("end", () => {
    try {
      const parsed = JSON.parse(body || "{}");
      const lang = getLang(parsed.lang);
      const result = analyzeAnswers(parsed.answers, lang);
      sendJson(response, 200, result);
    } catch (error) {
      sendJson(response, 400, {
        error: summaryTexts.hr.error,
      });
    }
  });
}

function resolveStaticPath(pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const normalized = path.normalize(safePath).replace(/^(\.\.[\/\\])+/, "");
  return path.join(PUBLIC_DIR, normalized);
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "POST" && requestUrl.pathname === "/api/analyze") {
    handleApiAnalyze(request, response);
    return;
  }

  if (request.method === "GET") {
    const filePath = resolveStaticPath(requestUrl.pathname);
    sendFile(response, filePath);
    return;
  }

  response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Metoda nije dopuštena.");
});

server.listen(PORT, () => {
  console.log(`CareerGPS je pokrenut na http://localhost:${PORT}`);
});
