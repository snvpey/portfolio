import type { Lang } from './i18n'

// shortcut: static seed data until the Go API + admin exist (PORT-11/12). Same shape the API will return.
export type L = Record<Lang, string>
const l = (fr: string, de: string, en: string): L => ({ fr, de, en })

export type Kind = 'perso' | 'uni' | 'client'
export type Chapter = { title: L; body: L }
export type Project = {
  slug: string
  name: string
  kind: Kind
  featured?: boolean
  desc: L
  stack: string[]
  url?: string
  live?: string
  team?: string
  chapters: Chapter[]
}

export const projects: Project[] = [
  {
    slug: 'gymio',
    name: 'GymIo',
    kind: 'perso',
    featured: true,
    desc: l(
      'App mobile pour suivre sa progression en salle : workouts, séries, records et analyse musculaire.',
      'Mobile App, um den Fortschritt im Fitnessstudio zu verfolgen: Workouts, Sätze, Rekorde und Muskelanalyse.',
      'Mobile app to track your progress at the gym: workouts, sets, records and muscle analysis.',
    ),
    stack: ['Spring Boot', 'PostgreSQL', 'Redis', 'React Native', 'three.js'],
    url: 'https://github.com/snvpey/GymIo',
    chapters: [
      {
        title: l('Le produit', 'Das Produkt', 'The product'),
        body: l(
          "Simple pendant la séance, puissant après. Un débutant choisit un workout, enregistre ses séries et retrouve son historique sans aide ; les graphiques et records arrivent avec les données.",
          'Einfach während des Trainings, mächtig danach. Ein Anfänger wählt ein Workout, erfasst seine Sätze und findet seinen Verlauf ohne Hilfe; Diagramme und Rekorde kommen mit den Daten.',
          'Simple during the session, powerful afterwards. A beginner picks a workout, logs sets and finds their history unaided; charts and records grow with the data.',
        ),
      },
      {
        title: l("L'analyse musculaire", 'Die Muskelanalyse', 'Muscle analysis'),
        body: l(
          'Un corps 3D où chaque groupe musculaire est visible et sélectionnable : muscle principal en rouge, secondaire en orange, dans la recherche, les workouts et la performance.',
          'Ein 3D-Körper, auf dem jede Muskelgruppe sichtbar und auswählbar ist: Hauptmuskel rot, Nebenmuskel orange, in Suche, Workouts und Leistung.',
          'A 3D body where every muscle group is visible and selectable: primary muscle in red, secondary in orange, across search, workouts and performance.',
        ),
      },
      {
        title: l("L'architecture", 'Die Architektur', 'Architecture'),
        body: l(
          "Le backend Spring Boot est la source de vérité : moteurs d'entraînement, de performance, de recommandation et de statistiques. L'IA aide, mais ne décide jamais des règles métier.",
          'Das Spring-Boot-Backend ist die einzige Quelle der Wahrheit: Trainings-, Leistungs-, Empfehlungs- und Statistik-Engines. Die KI hilft, entscheidet aber nie über Geschäftsregeln.',
          'The Spring Boot backend is the source of truth: workout, performance, recommendation and statistics engines. AI helps, but never owns the business rules.',
        ),
      },
    ],
  },
  {
    slug: 'outlook-mcp',
    name: 'Outlook MCP lite',
    kind: 'perso',
    featured: true,
    desc: l(
      'Serveur MCP qui connecte un assistant IA à sa propre boîte Outlook : mails, To Do et calendrier.',
      'MCP-Server, der einen KI-Assistenten mit dem eigenen Outlook verbindet: Mails, To Do und Kalender.',
      'MCP server connecting an AI assistant to your own Outlook: mail, To Do and calendar.',
    ),
    stack: ['Node.js', 'MCP', 'Microsoft Graph'],
    url: 'https://github.com/snvpey/outlook-mcp-lite',
    chapters: [
      {
        title: l("Ce qu'il fait", 'Was er kann', 'What it does'),
        body: l(
          'Lire et chercher ses mails, préparer des brouillons, ranger et catégoriser, créer des tâches To Do liées au mail et bloquer du temps dans le calendrier.',
          'Mails lesen und durchsuchen, Entwürfe vorbereiten, ordnen und kategorisieren, mit der Mail verknüpfte To-Do-Aufgaben anlegen und Zeit im Kalender blocken.',
          'Read and search mail, prepare drafts, file and categorise, create To Do tasks linked to the mail and block time in the calendar.',
        ),
      },
      {
        title: l('Les garde-fous', 'Die Leitplanken', 'Guardrails'),
        body: l(
          "Il n'envoie jamais de mail et ne supprime rien : seulement des brouillons, pas d'invitations, pas de corbeille. L'assistant propose, l'humain envoie.",
          'Er sendet nie eine Mail und löscht nichts: nur Entwürfe, keine Einladungen, kein Papierkorb. Der Assistent schlägt vor, der Mensch sendet.',
          'It never sends mail and never deletes anything: drafts only, no invitations, no trash. The assistant proposes, the human sends.',
        ),
      },
    ],
  },
  {
    slug: 'tripboard',
    name: 'Tripboard',
    kind: 'uni',
    featured: true,
    desc: l(
      'Choisir où et quand partir, puis préparer son voyage : 250 pays, météo, budget, visa.',
      'Wählen, wohin und wann man reist, dann die Reise vorbereiten: 250 Länder, Wetter, Budget, Visum.',
      'Choose where and when to go, then prepare the trip: 250 countries, weather, budget, visa.',
    ),
    stack: ['Angular', 'Appwrite', 'globe.gl', 'Leaflet'],
    url: 'https://github.com/imad-aliaoui/projet-tripboard-alexis-imad',
    live: 'https://projet-tripboard-imad-alexis.vercel.app',
    team: 'Imad Aliaoui',
    chapters: [
      {
        title: l('Explorer', 'Entdecken', 'Explore'),
        body: l(
          "250 pays filtrés par mois, température, envies, budget, durée de vol depuis Paris, visa et décalage horaire. Les filtres vivent dans l'URL : un lien les partage.",
          '250 Länder, gefiltert nach Monat, Temperatur, Interessen, Budget, Flugdauer ab Paris, Visum und Zeitverschiebung. Die Filter stehen in der URL: ein Link teilt sie.',
          '250 countries filtered by month, temperature, interests, budget, flight time from Paris, visa and time difference. Filters live in the URL, so a link shares them.',
        ),
      },
      {
        title: l('Surprenez-moi', 'Überrasch mich', 'Surprise me'),
        body: l(
          'Une roulette sur un globe 3D, ou un quiz de six questions dont le résultat se partage par lien.',
          'Ein Roulette auf einem 3D-Globus oder ein Quiz mit sechs Fragen, dessen Ergebnis per Link geteilt wird.',
          'A roulette on a 3D globe, or a six-question quiz whose result is shared by link.',
        ),
      },
      {
        title: l('Mes billets', 'Meine Tickets', 'My trips'),
        body: l(
          'Voyages avec budget estimé, checklist pré-remplie, météo à l’arrivée et jours fériés, partageables en lecture seule.',
          'Reisen mit geschätztem Budget, vorausgefüllter Checkliste, Wetter bei Ankunft und Feiertagen, schreibgeschützt teilbar.',
          'Trips with estimated budget, prefilled checklist, arrival weather and public holidays, shareable read-only.',
        ),
      },
    ],
  },
  {
    slug: 'hooplab',
    name: 'HoopLab',
    kind: 'uni',
    desc: l(
      'Plateforme d’analyse NBA et de fantasy : stats live et historiques, draft et assistant IA local.',
      'NBA-Analyse- und Fantasy-Plattform: Live- und historische Statistiken, Draft und lokaler KI-Assistent.',
      'NBA analytics and fantasy platform: live and historical stats, drafts and a local AI assistant.',
    ),
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Ollama', 'Docker'],
    url: 'https://github.com/imad-aliaoui/projet_commun_miage',
    team: 'Imad Aliaoui',
    chapters: [
      {
        title: l('Les données', 'Die Daten', 'The data'),
        body: l(
          'Équipes, joueurs, calendrier, classements et playoffs, avec carrière, tendances et joueurs similaires. Les tâches de fond rafraîchissent les données.',
          'Teams, Spieler, Spielplan, Tabellen und Playoffs, mit Karriere, Trends und ähnlichen Spielern. Hintergrundjobs aktualisieren die Daten.',
          'Teams, players, schedule, standings and playoffs, with careers, trends and similar players. Background jobs keep the data fresh.',
        ),
      },
      {
        title: l('La fantasy', 'Fantasy', 'Fantasy'),
        body: l(
          'Création de ligues, draft en serpent, choix et recommandations par une IA qui tourne en local.',
          'Ligen erstellen, Snake-Draft, Picks und Empfehlungen durch eine lokal laufende KI.',
          'League creation, snake draft, picks and recommendations from a locally running AI.',
        ),
      },
    ],
  },
  {
    slug: 'spacewatch',
    name: 'SpaceWatch',
    kind: 'uni',
    desc: l(
      'Application web autour des données de la NASA : API Spring Boot, client Angular, événements asynchrones.',
      'Webanwendung rund um NASA-Daten: Spring-Boot-API, Angular-Client, asynchrone Events.',
      'Web app built on NASA data: Spring Boot API, Angular client, asynchronous events.',
    ),
    stack: ['Java', 'Spring Boot', 'Angular', 'JPA', 'Artemis'],
    url: 'https://github.com/snvpey/INF-2-NASA',
    chapters: [
      {
        title: l("L'architecture", 'Die Architektur', 'Architecture'),
        body: l(
          'Monorepo avec une API Spring Boot 4 (Java 25, JPA) et un client Angular 22. La clé NASA reste dans les variables d’environnement.',
          'Monorepo mit einer Spring-Boot-4-API (Java 25, JPA) und einem Angular-22-Client. Der NASA-Schlüssel bleibt in Umgebungsvariablen.',
          'Monorepo with a Spring Boot 4 API (Java 25, JPA) and an Angular 22 client. The NASA key stays in environment variables.',
        ),
      },
      {
        title: l('Les événements', 'Die Events', 'Events'),
        body: l(
          'Les événements métier partent sur une file JMS (Artemis) en JSON lisible, et un consommateur les traite à part de la requête.',
          'Fachliche Events gehen als lesbares JSON auf eine JMS-Queue (Artemis), ein Consumer verarbeitet sie getrennt von der Anfrage.',
          'Domain events go onto a JMS queue (Artemis) as readable JSON, and a consumer handles them outside the request.',
        ),
      },
    ],
  },
  {
    slug: 'maison-du-viager',
    name: 'La Maison du Viager',
    kind: 'client',
    desc: l(
      "Refonte d'un site d'agence : même contenu et mêmes URLs, design moderne et mobile, admin pour le gérant.",
      'Relaunch einer Agentur-Website: gleiche Inhalte und URLs, modernes mobiles Design, Admin für den Inhaber.',
      'Redesign of an agency site: same content and URLs, modern mobile design, admin for the manager.',
    ),
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
    url: 'https://github.com/snvpey/maisonDuViager',
    chapters: [
      {
        title: l("L'audit", 'Das Audit', 'The audit'),
        body: l(
          "Audit du site d'origine avant toute ligne de code, puis une direction graphique écrite.",
          'Audit der ursprünglichen Website vor der ersten Codezeile, dann eine schriftliche Designrichtung.',
          'An audit of the original site before any code, then a written design direction.',
        ),
      },
      {
        title: l('Le gérant', 'Der Inhaber', 'The manager'),
        body: l(
          "Une interface d'administration pour gérer les annonces et les images, et un import qui reprend les annonces du site actuel.",
          'Eine Admin-Oberfläche für Inserate und Bilder sowie ein Import, der die Inserate der aktuellen Website übernimmt.',
          'An admin interface for listings and images, and an importer that brings over the listings from the current site.',
        ),
      },
    ],
  },
  {
    slug: 'vpn',
    name: 'öonvpn',
    kind: 'perso',
    desc: l('Projet de VPN. Détails à venir.', 'VPN-Projekt. Details folgen.', 'VPN project. Details coming soon.'),
    stack: [],
    chapters: [],
  },
]

export type Skill = { name: string; level: number }
export const skillGroups: { title: L; items: Skill[] }[] = [
  {
    title: l('Langages', 'Sprachen', 'Languages'),
    items: [
      { name: 'Java', level: 5 },
      { name: 'JavaScript', level: 4 },
      { name: 'Python', level: 4 },
      { name: 'HTML', level: 4 },
      { name: 'PHP', level: 3 },
      { name: 'CSS', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'Go', level: 2 },
    ],
  },
  {
    title: l('Frameworks', 'Frameworks', 'Frameworks'),
    items: [
      { name: 'Spring Boot', level: 5 },
      { name: 'JavaFX', level: 4 },
      { name: 'Hibernate', level: 4 },
      { name: 'Thymeleaf', level: 4 },
      { name: 'JSP', level: 4 },
      { name: 'Symfony', level: 3 },
    ],
  },
  {
    title: l('Données', 'Daten', 'Data'),
    items: [
      { name: 'SQL', level: 4 },
      { name: 'NoSQL', level: 3 },
    ],
  },
]
export const tools = ['Docker', 'Postman', 'Kubernetes', 'Git', 'IntelliJ IDEA']

export type Entry = { when: L; title: L; place: string; body?: L }
export const experience: Entry[] = [
  {
    when: l('Sept. 2025 – sept. 2028', 'Sept. 2025 – Sept. 2028', 'Sept 2025 – Sept 2028'),
    title: l('Développeur full-stack', 'Full-Stack-Entwickler', 'Full-stack developer'),
    place: 'CNP Assurances, Paris',
    body: l(
      "Front, middle et back sur des applications web, en Scrum : conception, maintenance et amélioration, revue de code et intégration continue.",
      'Front-, Middle- und Backend für Webanwendungen in Scrum: Konzeption, Wartung und Weiterentwicklung, Code-Reviews und Continuous Integration.',
      'Front, middle and back end on web applications in Scrum: design, maintenance and improvement, code review and continuous integration.',
    ),
  },
  {
    when: l('Oct. 2024 – janv. 2025', 'Okt. 2024 – Jan. 2025', 'Oct 2024 – Jan 2025'),
    title: l('Serveur (contrat étudiant)', 'Kellner (Studentenvertrag)', 'Waiter (student contract)'),
    place: 'PROST, Paris',
    body: l('Prise de commande, ponctualité, relation client.', 'Bestellungen, Pünktlichkeit, Kundenkontakt.', 'Taking orders, punctuality, customer contact.'),
  },
]

export const education: Entry[] = [
  {
    when: l('Depuis 2026', 'Seit 2026', 'Since 2026'),
    title: l('Master MIAGE, parcours IBI', 'Master MIAGE, Schwerpunkt IBI', 'MIAGE master, IBI track'),
    place: 'Université Paris 1 Panthéon-Sorbonne',
  },
  {
    when: l('2025 – 2026', '2025 – 2026', '2025 – 2026'),
    title: l('Licence 3 MIAGE', 'Bachelor MIAGE (3. Jahr)', 'MIAGE bachelor (year 3)'),
    place: 'Université Paris 1 Panthéon-Sorbonne',
    body: l(
      'Ingénierie des systèmes, bases de données relationnelles, algorithmes dans les graphes, analyse de données, Java objet, programmation linéaire.',
      'Systems Engineering, relationale Datenbanken, Graphenalgorithmen, Datenanalyse, objektorientiertes Java, lineare Programmierung.',
      'Systems engineering, relational databases, graph algorithms, data analysis, object-oriented Java, linear programming.',
    ),
  },
  {
    when: l('2023 – 2025', '2023 – 2025', '2023 – 2025'),
    title: l('Licence MIASHS (L1, L2)', 'Bachelor MIASHS (1. und 2. Jahr)', 'MIASHS bachelor (years 1–2)'),
    place: 'Université Paris 1 Panthéon-Sorbonne',
  },
  {
    when: l('2023', '2023', '2023'),
    title: l('Baccalauréat HGGSP et maths, mention Très Bien', 'Französisches Abitur (HGGSP, Mathe), Note „sehr gut“', 'French baccalaureate (geopolitics, maths), highest honours'),
    place: 'Lycée Jean Renoir, Munich',
  },
]

export const EMAIL = 'alexis.hummel.pro@gmail.com'
export const socials = [
  { name: 'GitHub', url: 'https://github.com/snvpey', handle: 'snvpey' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahummel808', handle: 'ahummel808' },
  { name: 'Substack', url: 'https://substack.com/@snvpey', handle: '@snvpey' },
]

export type Cause = { name: string; url: string; body: L }
export const causes: Cause[] = [
  {
    name: 'The Zaynab Project',
    url: 'https://www.thezaynabproject.org',
    body: l(
      "Association de terrain qui soutient les enfants et les familles de Gaza : aide alimentaire, eau potable, prise en charge des orphelins, soutien médical et psychologique, éducation.",
      'Eine Basisorganisation, die Kinder und Familien in Gaza unterstützt: Lebensmittelhilfe, sauberes Wasser, Betreuung von Waisen, medizinische und psychologische Hilfe, Bildung.',
      'A grassroots nonprofit supporting children and families in Gaza: food aid, clean water, orphan care, medical and psychosocial support, education.',
    ),
  },
]

export const passions: { title: L; body: L }[] = [
  {
    title: l('Sport', 'Sport', 'Sport'),
    body: l('Six ans de football, la musculation, le basket.', 'Sechs Jahre Fußball, Krafttraining, Basketball.', 'Six years of football, weightlifting, basketball.'),
  },
  {
    title: l('Théâtre et littérature', 'Theater und Literatur', 'Theatre and literature'),
    body: l('Essais philosophiques, pièces de théâtre. Pièce préférée du moment : Faust, de Goethe.', 'Philosophische Essays, Theaterstücke. Aktuelles Lieblingsstück: Goethes Faust.', 'Philosophical essays, plays. Current favourite: Goethe’s Faust.'),
  },
  {
    title: l('Philosophie, histoire, politique', 'Philosophie, Geschichte, Politik', 'Philosophy, history, politics'),
    body: l("J'écris sur ces sujets sur Substack et dans la partie perso.", 'Ich schreibe darüber auf Substack und im persönlichen Bereich.', 'I write about them on Substack and in the personal section.'),
  },
  {
    title: l('Engagement', 'Engagement', 'Engagement'),
    body: l('Ambassadeur UNICEF de mon lycée à Munich.', 'UNICEF-Botschafter meiner Schule in München.', 'UNICEF ambassador at my high school in Munich.'),
  },
]

// Countries by ISO 3166 numeric id (world-atlas). full = main official language, partial = co-official or widely used.
export type Language = {
  code: 'fr' | 'de' | 'en' | 'el'
  name: L
  level: L
  speakers: number // millions, all speakers
  focus: [number, number] // [lon, lat] the globe turns to
  full: string[]
  partial: string[]
}
export const SPEAKERS_SOURCE = 'Ethnologue 2026'
export const languages: Language[] = [
  {
    code: 'fr',
    name: l('Français', 'Französisch', 'French'),
    level: l('C2, langue de mes études et de mon travail', 'C2, Sprache meines Studiums und meiner Arbeit', 'C2, the language I study and work in'),
    speakers: 334,
    focus: [2, 30],
    full: ['250', '492', '180', '686', '384', '466', '562', '854', '324', '204', '768', '266', '178'],
    partial: ['056', '756', '124', '442', '120', '450', '148', '332', '646', '108', '262', '140', '504', '012', '788', '422', '548', '174', '226', '478'],
  },
  {
    code: 'de',
    name: l('Allemand', 'Deutsch', 'German'),
    level: l('C1, DSD II. Quinze ans à Munich', 'C1, DSD II. Fünfzehn Jahre in München', 'C1, DSD II. Fifteen years in Munich'),
    speakers: 133,
    focus: [10, 48],
    full: ['276', '040', '438'],
    partial: ['756', '442', '056'],
  },
  {
    code: 'en',
    name: l('Anglais', 'Englisch', 'English'),
    level: l('C1, Cambridge 193', 'C1, Cambridge 193', 'C1, Cambridge 193'),
    speakers: 1493,
    focus: [-40, 35],
    full: ['840', '826', '372', '036', '554', '388', '430', '084', '328', '044', '780'],
    partial: ['124', '356', '710', '566', '404', '288', '608', '586', '702', '470', '800', '834', '894', '716', '072', '516', '120', '646', '694', '598', '242', '454', '729', '728'],
  },
  {
    code: 'el',
    name: l('Grec', 'Griechisch', 'Greek'),
    level: l('Langue maternelle', 'Muttersprache', 'Native language'),
    speakers: 13,
    focus: [24, 37],
    full: ['300'],
    partial: ['196'],
  },
]
