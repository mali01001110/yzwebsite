/**
 * English → French. Keyed by the LITERAL English string passed to `t()`.
 * Rewording English copy silently drops its French unless the key changes too;
 * `translations.test.ts` fails the build when a string used in the source or
 * the data files has no entry here.
 *
 * Territory names (ORIGIN, NEXUS…) and proper nouns are deliberately absent:
 * they are names, identical in both languages, and `t()` falls back to them.
 */
export const TRANSLATIONS: Record<string, string> = {
  // — Chrome & navigation —
  'Skip to content': 'Passer au contenu',
  'Main navigation': 'Navigation principale',
  'Territory shortcuts': 'Raccourcis des territoires',
  'Exploration progress': 'Progression de l’exploration',
  'Current territory': 'Territoire actuel',
  'Open navigation': 'Ouvrir la navigation',
  'Close navigation': 'Fermer la navigation',
  'Switch language to French': 'Passer en français',
  'Switch language to English': 'Passer en anglais',
  'Explore Universe': 'Explorer l’univers',
  Close: 'Fermer',
  'opens in a new tab': 's’ouvre dans un nouvel onglet',
  'Built by': 'Conçu par',

  // — Territory labels —
  Home: 'Accueil',
  About: 'À propos',
  Skills: 'Compétences',
  Projects: 'Projets',
  Experience: 'Expérience',
  Certifications: 'Certifications',
  Contact: 'Contact',

  // — Territory blurbs —
  'The heart of my universe. Discover my journey and professional identity.':
    'Le cœur de mon univers. Découvrez mon parcours et mon identité professionnelle.',
  'Mountain ranges and lit valleys where the record is kept. Background and dossier.':
    'Chaînes de montagnes et vallées illuminées où le dossier est conservé. Parcours et documents.',
  'A lit metropolis of towers and relays. The working technical stack.':
    'Une métropole illuminée de tours et de relais. Les technologies que j’utilise.',
  'Districts built and shipped. Deployed work, with the source behind it.':
    'Des quartiers bâtis et livrés. Des réalisations, avec leur code source.',
  'Industrial country of towers and lit facilities. Roles held, in order.':
    'Une région industrielle de tours et d’installations illuminées. Les postes occupés, dans l’ordre.',
  'Crystalline highlands holding the credentials. Training and qualifications.':
    'Des hauts plateaux cristallins qui gardent les diplômes. Formations et qualifications.',
  'A coastal relay station at the edge of the map. Open channel.':
    'Une station relais côtière au bord de la carte. Canal ouvert.',

  // — Territory landmark alt text —
  'An illuminated purple coastal city of glowing spires beside a violet ocean':
    'Une ville côtière violette illuminée, aux flèches lumineuses, au bord d’un océan violet',
  'Purple mountain ranges and stone arches above a glowing cyan river valley':
    'Des chaînes de montagnes violettes et des arches de pierre au-dessus d’une vallée traversée par une rivière cyan lumineuse',
  'A futuristic purple metropolis of skyscrapers and communication towers with cyan beacons':
    'Une métropole violette futuriste de gratte-ciel et de tours de communication aux balises cyan',
  'Aerial view of glowing purple city districts with holographic construction cranes':
    'Vue aérienne de quartiers violets illuminés et de grues de construction holographiques',
  'An industrial region of radio dishes, communication towers and illuminated facilities':
    'Une région industrielle de paraboles, de tours de communication et d’installations illuminées',
  'Luminous violet crystal formations rising around an ancient archive structure':
    'Des formations de cristaux violets lumineux autour d’un ancien bâtiment d’archives',
  'A communication station on a purple coastal cliff beaming cyan signals into the sky':
    'Une station de communication sur une falaise côtière violette envoyant des signaux cyan vers le ciel',

  // — ORIGIN (hero) —
  '// Welcome to my portfolio': '// Bienvenue sur mon portfolio',
  'Full-Stack Web Developer & IT Professional.': 'Développeur web full-stack et professionnel de l’informatique.',
  'I build digital experiences, develop modern web applications and explore the intersection of software engineering and technology.':
    'Je crée des expériences numériques, développe des applications web modernes et explore la rencontre entre génie logiciel et technologie.',
  'Explore My Universe': 'Explorer mon univers',
  'View My Projects': 'Voir mes projets',
  'Scroll to explore the planet': 'Défilez pour explorer la planète',
  'Planet status': 'État de la planète',
  Online: 'En ligne',

  // — NEXUS (about) —
  'About me': 'À propos de moi',
  'Trained IT professional and software developer.': 'Professionnel de l’informatique et développeur logiciel de formation.',
  'Full-stack software developer.': 'Développeur logiciel full-stack.',
  'Computer scientist and IT technician profile — certified in computer science, python programming and cybersecurity.':
    'Profil d’informaticien et de technicien informatique — certifié en informatique, programmation Python et cybersécurité.',
  'Also holds an undergraduate degree in Law.': 'Titulaire également d’un diplôme universitaire en droit.',
  'Bilingual French / English with strong computer literacy.':
    'Bilingue français / anglais, avec une excellente maîtrise des outils informatiques.',
  'Passionate about technology, aiming to make a meaningful contribution to society.':
    'Passionné par la technologie, je souhaite contribuer concrètement à la société.',
  'An IT person by vocation, seeking a position to grow and fulfil myself socially.':
    'Passionné d’informatique, je recherche un poste pour progresser et m’épanouir professionnellement.',
  Background: 'Parcours',
  Objectives: 'Objectifs',
  Profile: 'Profil',
  Role: 'Rôle',
  'Full-stack developer': 'Développeur full-stack',
  Discipline: 'Domaine',
  'IT Support / Programming': 'Support informatique / Programmation',
  Languages: 'Langues',
  'French / English': 'Français / Anglais',
  Education: 'Formation',
  'CS + Python Certified': 'Certifié en informatique et Python',
  Location: 'Lieu',
  'Abidjan, Côte d’Ivoire': 'Abidjan, Côte d’Ivoire',
  Status: 'Statut',
  'Open to opportunities': 'À l’écoute d’opportunités',
  Resume: 'CV',
  'Open resume': 'Ouvrir le CV',
  'Open the resume scan to view the complete education, certifications and professional experience details.':
    'Ouvrez la numérisation du CV pour consulter le détail de la formation, des certifications et de l’expérience professionnelle.',
  'Scanned image of resume showing work experience and skills':
    'Numérisation du CV présentant l’expérience professionnelle et les compétences',
  'Cover letter': 'Lettre de motivation',
  'Read letter': 'Lire la lettre',
  'Hide letter': 'Masquer la lettre',
  'Dear Hiring Manager,': 'Madame, Monsieur,',
  'I have a year of experience in the field of commerce plus a professional certification in cybersecurity and also certified in computer science and python programming.':
    'Je possède un an d’expérience dans le commerce, une certification professionnelle en cybersécurité ainsi que des certifications en informatique et en programmation Python.',
  'Therefore, i am hereby applying for a job in the field of software development.':
    'Je vous adresse donc ma candidature pour un poste dans le domaine du développement logiciel.',
  'I have received a fairly complete training and i am indeed a trained computer scientist and IT technician.':
    'J’ai suivi une formation approfondie en informatique et je suis également technicien informatique.',
  'I am skilled in computer programming especially full-stack software development.':
    'Je maîtrise la programmation, en particulier le développement logiciel full-stack.',
  'In addition to my training in IT and proficiency in computer science, i also hold an undergraduate degree in law with a good computer literacy in addition to being bilingual French/English.':
    'En plus de ma formation en informatique, je suis titulaire d’un diplôme universitaire en droit. Je maîtrise les outils informatiques et je suis bilingue français/anglais.',
  'I am attaching my resume with a hyperlink to my LinkedIn profile for more details.':
    'Vous trouverez ci-joint mon CV ainsi qu’un lien vers mon profil LinkedIn pour plus de détails.',
  'I am able to help your company achieve its goals, so please consider my job application. Rest assured that I am competent, willing to work, and to help others.':
    'Je suis prêt à contribuer aux objectifs de votre entreprise et vous prie d’étudier ma candidature. Je suis compétent, motivé et disposé à travailler et à aider les autres.',
  'Thank You !': 'Je vous remercie.',

  // — CYBERIA (skills) —
  'Technical skills': 'Compétences techniques',
  'The languages, frameworks and tools I build and support systems with.':
    'Les langages, frameworks et outils avec lesquels je développe et maintiens des systèmes.',
  'Skill categories': 'Catégories de compétences',
  Frontend: 'Frontend',
  Backend: 'Backend',
  Databases: 'Bases de données',
  Additional: 'Complémentaires',
  'IT Support': 'Support informatique',
  'Soft Skills': 'Compétences personnelles',
  'Interfaces and the browser.': 'Les interfaces et le navigateur.',
  'Servers, APIs and business logic.': 'Serveurs, API et logique métier.',
  'Where the data lives.': 'Là où vivent les données.',
  'Tooling, design and infrastructure.': 'Outillage, design et infrastructure.',
  'Keeping machines, networks and systems healthy and secure.': 'Garder les machines, les réseaux et les systèmes sains et sécurisés.',
  'How I work with problems and people.': 'Ma façon d’aborder les problèmes et de travailler avec les autres.',
  'REST APIs': 'API REST',
  Networking: 'Réseaux',
  Cybersecurity: 'Cybersécurité',
  'Computer Maintenance': 'Maintenance informatique',
  'PC Assembly': 'Assemblage de PC',
  'Windows 11 Hardening': 'Durcissement de Windows 11',
  'Blue Team Specialist': 'Spécialiste Blue Team',
  Troubleshooting: 'Dépannage',
  Virtualisation: 'Virtualisation',
  'AI assistants': 'Assistants IA',
  Resilience: 'Résilience',
  'Critical thinking': 'Esprit critique',
  'Problem-solving': 'Résolution de problèmes',
  'Solo work': 'Travail en autonomie',
  'Team work': 'Travail en équipe',
  'Bilingual FR / EN': 'Bilingue FR / EN',

  // — PROJECTIA (projects) —
  "Here are some of the projects I've been working on. Check out the repositories below on GitHub to explore the code.":
    'Voici quelques projets sur lesquels j’ai travaillé. Consultez les dépôts GitHub ci-dessous pour découvrir le code.',
  Featured: 'À la une',
  Technologies: 'Technologies',
  'Source on GitHub': 'Code source sur GitHub',
  'Live demo': 'Démo en ligne',
  'All repositories on GitHub': 'Tous les dépôts sur GitHub',
  'Video game discovery application': 'Application de découverte de jeux vidéo',
  'PC hardware marketplace': 'Marketplace de matériel informatique',
  'Planetary atlas': 'Atlas planétaire',
  'This planet': 'Cette planète',
  'Family photo gallery': 'Galerie photo familiale',
  'Retro desktop portfolio': 'Portfolio façon bureau rétro',
  'Browser arcade game': 'Jeu d’arcade pour navigateur',
  'Desktop utility': 'Utilitaire de bureau',
  'A basic download manager': 'Un gestionnaire de téléchargements simple',
  'A standalone text editor': 'Un éditeur de texte autonome',
  'A whack-a-mole game built with PixiJS': 'Un jeu de tape-taupe créé avec PixiJS',
  'A monochrome video game library browser powered by RAWG':
    'Une bibliothèque de jeux vidéo monochrome, propulsée par RAWG',
  'A portfolio design inspired by retro Windows and Y2K':
    'Un portfolio inspiré de Windows rétro et de l’esthétique Y2K',
  'Professional portfolio website': 'Site web de portfolio professionnel',
  'A cinematic atlas of a fictional planetary system': 'Un atlas cinématographique d’un système planétaire fictif',
  'A PC hardware and gaming marketplace for Côte d’Ivoire':
    'Une marketplace de matériel informatique et de jeux vidéo en Côte d’Ivoire',
  'Family Photo Gallery React Web App': 'Application web de galerie photo familiale avec React',

  // — NEXORA (experience) —
  'Roles held, in the order they happened.': 'Les postes occupés, dans l’ordre chronologique.',
  Current: 'Actuel',
  'Focus areas': 'Domaines',
  'Software Developer + IT Technician': 'Développeur logiciel + technicien informatique',
  'Software development': 'Développement logiciel',
  'IT support': 'Support informatique',
  'December 2026 – Present': 'Décembre 2026 – présent',
  'Freelance Web Developer': 'Développeur web freelance',
  'Self-employed': 'Indépendant',
  'September 2026 – Present': 'Septembre 2026 – présent',
  'Web development': 'Développement web',
  'IT Specialist': 'Informaticien',
  'July 2026': 'Juillet 2026',
  'E-commerce website content management': 'Gestion du contenu d’un site web e-commerce',
  'E-commerce': 'E-commerce',
  'Web content': 'Contenu web',
  'IT Technician': 'Technicien IT',
  'May 2026 – June 2026': 'Mai 2026 – juin 2026',
  'IT support intern': 'Stagiaire support informatique',
  'Customer Advisor': 'Conseiller client',
  'December 2024 – January 2025': 'Décembre 2024 – janvier 2025',
  'Customer service': 'Service client',

  // — ARCHIVIA (credentials) —
  'Certifications & education': 'Certifications et formation',
  'Verified credentials and academic record, each with the original document.':
    'Diplômes et certifications vérifiés, chacun accompagné du document original.',
  Issuer: 'Organisme émetteur',
  Year: 'Année',
  'View document': 'Voir le document',
  'CS50’s Introduction to Computer Science': 'Introduction à l’informatique de CS50',
  'CS50’s Introduction to Programming with Python': 'Introduction à la programmation Python de CS50',
  'Certificate Of Completion For CS50x': 'Certificat de réussite CS50x',
  'Certificate Of Completion For CS50P': 'Certificat de réussite CS50P',
  'Information Security Certificate': 'Certificat de sécurité informatique',
  'Professional training certificate in cybersecurity': 'Certificat de formation professionnelle en cybersécurité',
  'Baccalaureate Diploma': 'Diplôme du baccalauréat',
  'Baccalaureate In Litterature': 'Baccalauréat littéraire',
  'Undergraduate Degree': 'Diplôme universitaire',
  'Undergaduate Degree In Law': 'Diplôme universitaire en droit',

  // — CONTACTUS (contact) —
  "Let's Build Something Extraordinary.": 'Construisons quelque chose d’extraordinaire.',
  'Have a project, a role or a question? Send a message and I will get back to you.':
    'Un projet, un poste ou une question ? Envoyez-moi un message et je vous répondrai.',
  'Send a message': 'Envoyer un message',
  'Direct channels': 'Canaux directs',
  'Find me online': 'Retrouvez-moi en ligne',
  Email: 'E-mail',
  Phone: 'Téléphone',
  'Follow my Facebook page': 'Suivez ma page Facebook',
  'Follow my Instagram profile': 'Suivez mon profil Instagram',
  'Check out my TikTok videos': 'Découvrez mes vidéos TikTok',
  Name: 'Nom',
  Message: 'Message',
  'Your name': 'Votre nom',
  'you@domain.com': 'vous@domaine.com',
  'Type your message…': 'Saisissez votre message…',
  'Send message': 'Envoyer le message',
  'Sending…': 'Envoi en cours…',
  'Transmission received. I will get back to you shortly.': 'Message reçu. Je vous répondrai dès que possible.',
  'Transmission failed. Please try again, or email me directly.':
    'Échec de l’envoi. Réessayez ou contactez-moi directement par e-mail.',
  'Too many messages in a short time. Please try again later, or email me directly.':
    'Trop de messages en peu de temps. Réessayez plus tard ou contactez-moi directement par e-mail.',
  'Please check the form and try again.': 'Vérifiez le formulaire et réessayez.',
  'Please enter your name.': 'Veuillez indiquer votre nom.',
  'Name is too long.': 'Le nom est trop long.',
  'Please enter your email.': 'Veuillez indiquer votre e-mail.',
  'Email is too long.': 'L’e-mail est trop long.',
  'Please enter a valid email address.': 'Veuillez saisir une adresse e-mail valide.',
  'Please write a message.': 'Veuillez écrire un message.',
  'Message is too long.': 'Le message est trop long.',
}
