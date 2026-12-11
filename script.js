/**
 * PORTFOLIO — script.js
 * Author: Abdelaziz BOUGRICH Portfolio
 */

// Flag that JS is running, so CSS only hides reveal-animated content when it can be revealed again
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================
  // 1. THEME TOGGLE (Dark / Light Mode)
  // ==========================================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  // Theme Toggle Button Text updater (depends on language & theme)
  const updateThemeToggleText = () => {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    const currentLang = localStorage.getItem('preferred_lang') || 'en';
    const textEl = document.querySelector('.theme-btn-text');
    if (!textEl) return;
    
    const themeTexts = {
      en: { day: 'Day mode', night: 'Night mode' },
      fr: { day: 'Mode Jour', night: 'Mode Nuit' },
      it: { day: 'Modo Giorno', night: 'Modo Notte' }
    };
    
    const langTexts = themeTexts[currentLang] || themeTexts['en'];
    textEl.textContent = currentTheme === 'light' ? langTexts.night : langTexts.day;
  };

  // Check for saved theme in localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else {
    // Check system preference if no saved theme
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    if (prefersLight) {
      htmlElement.setAttribute('data-theme', 'light');
    }
  }
  
  // Initial call to set text correctly on load
  updateThemeToggleText();

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggleText();
  });

  // ==========================================================
  // 2. MOBILE NAVIGATION
  // ==========================================================
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  const toggleNav = () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;
    navToggle.setAttribute('aria-expanded', String(nextExpanded));
    navToggle.classList.toggle('open', nextExpanded);
    navLinks.classList.toggle('open', nextExpanded);
    if (nextExpanded) {
      const langMenu = document.getElementById('lang-dropdown-menu');
      const langBtn = document.getElementById('lang-toggle-btn');
      if (langMenu) langMenu.classList.remove('open');
      if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    }
  };

  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleNav();
  });

  // Close mobile menu when a link is clicked
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleNav();
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && 
        !navToggle.contains(e.target) && 
        !navLinks.contains(e.target)) {
      toggleNav();
    }
  });

  // Close mobile menu on Escape or desktop resize
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      toggleNav();
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ==========================================================
  // 3. LANGUAGE SWITCHER & FULL i18n TRANSLATION ENGINE
  // ==========================================================
  const translations = {
    en: {
      // NAV
      'nav.about': 'About',
      'nav.experience': 'Work',
      'nav.education': 'Education',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      // HERO
      'hero.greeting': "Hello, I'm",
      'hero.badge_open': 'Available for Opportunities',
      'hero.badge_avail': 'Available Immediately',
      'hero.badge_location': 'Bologna, Italy',
      'hero.role': 'Technical Sales Professional',
      'hero.role_sub': 'B2B Sales · Negotiation · CRM Excellence',
      'hero.subtitle': 'Driving revenue through relationships &amp; CRM excellence',
      'hero.desc': '5+ years driving B2B revenue through deep client relationships, strategic negotiation, and CRM excellence — based in Bologna, Italy.',
      'hero.tagline': '5+ years driving revenue through client relationships,<br />negotiation mastery &amp; CRM excellence.',
      'hero.cta_work': 'View My Work',
      'hero.cta_cv': 'Download CV / Résumé',
      'hero.stat_exp': 'Years Exp.',
      'hero.stat_exp_sub': 'B2B Sales & Negotiation',
      'hero.stat_lang': 'Languages',
      'hero.stat_lang_sub': 'Arabic, English, French, Italian',
      'hero.stat_skills': 'Accounts',
      'hero.stat_skills_sub': 'CRM & Client Retention',
      'hero.stat_lic': 'Licences',
      'hero.stat_lic_sub': 'Categories B, C, D, E, EB, EC, ED',
      'hero.stat_countries': 'Countries',
      'hero.stat_commit': 'Committed',
      // ABOUT
      'about.label': 'Who I Am',
      'about.title': 'About Me',
      'about.lead': 'Motivated and results-oriented professional with <strong>over five years of experience</strong> in technical sales and customer service. I combine excellent communication and negotiation skills with solid expertise in sales management and store operations.',
      'about.body': 'I thrive in dynamic, fast-paced environments, consistently delivering dedication, creative problem-solving, and outstanding client support. Currently based in <strong>Bologna, Italy</strong>, and open to new opportunities across Europe and beyond.',
      'about.badge_available': '✦ Available Immediately',
      'about.badge_open': 'Open to Work',
      'about.info_location_label': 'Location',
      'about.info_location_value': 'Bologna, Italy',
      'about.info_email_label': 'Email',
      'about.info_phone_label': 'Phone',
      'about.stat_exp': 'Years Experience',
      'about.stat_lang': 'Languages Spoken',
      'about.stat_countries': 'Countries Worked',
      'about.stat_commit': 'Commitment',
      // EXPERIENCE
      'exp.label': 'Career Path',
      'exp.title': 'Work Experience',
      'exp.eglo_role': 'Technical Sales Representative',
      'exp.eglo_date': 'Nov 2019 — Apr 2025',
      'exp.eglo_b1': 'Spearheaded comprehensive sales management strategies and successfully expanded the active client portfolio across the Moroccan region through targeted B2B initiatives.',
      'exp.eglo_b2': 'Orchestrated high-stakes negotiations with major stakeholders, successfully closing key commercial contracts and securing long-term partnerships.',
      'exp.eglo_b3': 'Directed end-to-end after-sales service operations, quickly resolving technical issues to maintain exceptional customer satisfaction and retention rates.',
      'exp.eglo_b4': 'Diligently managed CRM databases to maintain accurate client records, actively tracking order pipelines to forecast revenue and ensure timely deliveries.',
      'exp.eglo_b5': 'Optimized inventory management and stock control processes, reducing discrepancies and ensuring a highly efficient product turnover rate.',
      'exp.bim_role': 'Store Associate / Cashier',
      'exp.bim_date': 'Mar 2018 — Oct 2018',
      'exp.bim_b1': 'Coordinated daily product receiving, executed dynamic store displays, and organized stock to maximize accessibility and visual appeal for customers.',
      'exp.bim_b2': 'Executed fast and precise cashiering operations, handling daily transactions securely while minimizing wait times during peak hours.',
      'exp.bim_b3': 'Provided proactive and consistent support to store visitors, addressing inquiries and resolving issues to enhance the overall shopping experience.',
      'exp.bim_b4': 'Conducted regular inventory audits and warehouse tracking to maintain optimal stock levels and prevent product shortages.',
      'exp.onee_role': 'Intern — Final Year Project',
      'exp.onee_date': 'March 2017',
      'exp.onee_b1': 'Assisted the finance team with comprehensive accounting management, ensuring accurate budget tracking and financial data entry.',
      'exp.onee_b2': 'Supported the purchasing department by coordinating with external suppliers to verify orders, delivery schedules, and invoicing details.',
      'exp.onee_b3': 'Streamlined inventory records and maintained detailed warehouse documentation to support transparent and efficient logistical operations.',
      'exp.tf_role': 'Accounting Intern',
      'exp.tf_date': 'July 2016',
      'exp.tf_b1': 'Facilitated the preparation of monthly financial reports and ensured the accurate registration of incoming and outgoing invoices.',
      'exp.tf_b2': 'Managed essential administrative documentation, improving the organization of physical and digital filings for quick retrieval and compliance.',
      // EDUCATION
      'edu.label': 'Academic Background',
      'edu.title': 'Education',
      'edu.ista_degree': 'Diploma in Business Management',
      'edu.ista_level': 'Bac+2',
      'edu.ista_school': 'ISTA',
      'edu.ibnzohr_degree': "Bachelor's in English Studies",
      'edu.ibnzohr_level': 'Licence Bac+3',
      'edu.ibnzohr_school': 'University Ibn Zohr',
      'edu.bac_degree': 'High School Diploma',
      'edu.bac_level': 'Modern Literature',
      'edu.bac_school': 'Lycée Moulay Rachid',
      // SKILLS
      'skills.label': 'What I Bring',
      'skills.title': 'Skills &amp; Languages',
      'skills.tech_title': 'Technical Skills',
      'skills.hard_title': 'Hard Skills',
      'skills.soft_title': 'Soft Skills',
      'skills.cat_sales': 'Sales & Negotiation',
      'skills.cat_crm': 'CRM & Reporting',
      'skills.cat_tools': 'Office & Digital Tools',
      'skills.cat_ops': 'Operations & Logistics',
      'skills.lang_section_title': 'Languages',
      'skills.crm': 'CRM Systems',
      'skills.tech_sales': 'Technical Sales',
      'skills.negotiation': 'Negotiation',
      'skills.inventory': 'Inventory Management',
      'skills.warehouse': 'Warehouse Management',
      'skills.accounting': 'Accounting &amp; Reporting',
      'skills.cashier': 'Cashiering Operations',
      'skills.order_tracking': 'Order Tracking',
      'skills.after_sales': 'After-Sales Service',
      'skills.ms_office': 'Microsoft Office Suite',
      'skills.driving': 'Driving Licences',
      'skills.driving_sub': 'Full Light, Heavy & Passenger Fleet Qualification',
      'licence.b': 'Passenger & Light Commercial',
      'licence.c': 'Heavy Goods Vehicles (>3.5t)',
      'licence.d': 'Passenger Transit Buses',
      'licence.e': 'Heavy Coupled Trailers (>750kg)',
      'licence.eb': 'Vehicle + Heavy Trailer',
      'licence.ec': 'Heavy Articulated Cargo',
      'licence.ed': 'Articulated Passenger Coaches',
      'skills.sales_mgmt': 'Sales Management',
      'skills.customer_svc': 'Customer Service Excellence',
      'skills.leadership': 'Leadership',
      'skills.teamwork': 'Teamwork',
      'skills.problem_solving': 'Creative Problem Solving',
      'skills.persuasion': 'Persuasion',
      'skills.adaptability': 'Adaptability',
      'skills.soft_desc_1': 'Guiding commercial initiatives, motivating cross-functional teams, and taking decisive ownership of regional B2B targets.',
      'skills.soft_desc_2': 'Collaborating seamlessly across sales, warehouse, finance, and logistics teams to deliver unified operational excellence.',
      'skills.soft_desc_3': 'Diagnosing complex technical, inventory, and after-sales challenges rapidly and turning obstacles into client loyalty.',
      'skills.soft_desc_4': 'Thriving in fast-paced multicultural markets across four languages while adjusting swiftly to shifting commercial priorities.',
      'skills.soft_desc_5': 'Building lasting B2B and retail relationships through attentive listening, proactive follow-up, and dependable after-sales care.',
      'skills.soft_desc_6': 'Presenting clear value propositions, negotiating win-win commercial terms, and closing high-value contracts with confidence.',
      // LANG CARDS
      'lang.arabic': 'Arabic',
      'lang.arabic_level': 'Native · C2',
      'lang.arabic_desc': 'Native',
      'lang.english': 'English',
      'lang.english_level': 'Professional · C1',
      'lang.english_desc': 'Professional',
      'lang.french': 'French',
      'lang.french_level': 'Advanced · B2',
      'lang.french_desc': 'Advanced',
      'lang.italian': 'Italian',
      'lang.italian_level': 'Intermediate · B1',
      'lang.italian_desc': 'Intermediate',
      // CONTACT
      'contact.label': 'Get In Touch',
      'contact.title': 'Contact Me',
      'contact.subtitle': "I'm currently open to new opportunities. Whether you have a question or just want to say hi, my inbox is always open.",
      'contact.email_label': 'Email',
      'contact.phone_label': 'Phone',
      'contact.location_label': 'Location',
      'contact.location_value': 'Bologna, Italy',
      'contact.form_name': 'Full Name',
      'contact.form_name_ph': 'Your full name',
      'contact.form_email': 'Email Address',
      'contact.form_subject': 'Subject',
      'contact.form_subject_ph': "What's this about?",
      'contact.form_message': 'Message',
      'contact.form_message_ph': 'Tell me more...',
      'contact.form_send': 'Send Message',
      'contact.form_success': 'Thank you! Your message has been sent successfully.',
      // FOOTER
      'footer.copy': '© 2025 Abdelaziz BOUGRICH. All rights reserved.',
      'footer.sub': 'Technical Sales Professional · Bologna, Italy',
    },

    fr: {
      // NAV
      'nav.about': 'À propos',
      'nav.experience': 'Expérience',
      'nav.education': 'Formation',
      'nav.skills': 'Compétences',
      'nav.contact': 'Contact',
      // HERO
      'hero.greeting': 'Bonjour, je suis',
      'hero.badge_open': 'Disponible pour opportunités',
      'hero.badge_avail': 'Disponible immédiatement',
      'hero.badge_location': 'Bologne, Italie',
      'hero.role': 'Professionnel Technico-Commercial',
      'hero.role_sub': 'Ventes B2B · Négociation · Maîtrise CRM',
      'hero.subtitle': "Générer du chiffre d'affaires par les relations clients &amp; l'excellence CRM",
      'hero.desc': "Plus de 5 ans d'expérience dans le développement des ventes B2B, la négociation stratégique et l'excellence CRM — basé à Bologne, Italie.",
      'hero.tagline': "5+ ans à générer du chiffre d'affaires grâce aux relations clients,<br />à la maîtrise de la négociation &amp; à l'excellence CRM.",
      'hero.cta_work': 'Voir mes réalisations',
      'hero.cta_cv': 'Télécharger CV / Résumé',
      'hero.stat_exp': 'Années Exp.',
      'hero.stat_exp_sub': 'Vente B2B & Négociation',
      'hero.stat_lang': 'Langues',
      'hero.stat_lang_sub': 'Arabe, Anglais, Français, Italien',
      'hero.stat_skills': 'Comptes',
      'hero.stat_skills_sub': 'CRM & Fidélisation Client',
      'hero.stat_lic': 'Permis',
      'hero.stat_lic_sub': 'Catégories B, C, D, E, EB, EC, ED',
      'hero.stat_countries': 'Pays',
      'hero.stat_commit': 'Engagé',
      // ABOUT
      'about.label': 'Qui je suis',
      'about.title': 'À propos de moi',
      'about.lead': "Professionnel motivé et orienté résultats avec <strong>plus de cinq ans d'expérience</strong> dans la vente technique et le service client. Je combine d'excellentes compétences en communication et en négociation avec une solide expertise en gestion commerciale et en opérations de vente.",
      'about.body': "Je m'épanouis dans des environnements dynamiques, apportant constamment dévouement, résolution créative de problèmes et un excellent soutien client. Actuellement basé à <strong>Bologne, Italie</strong>, et ouvert aux nouvelles opportunités en Europe et au-delà.",
      'about.badge_available': '✦ Disponible immédiatement',
      'about.badge_open': 'Ouvert aux opportunités',
      'about.info_location_label': 'Localisation',
      'about.info_location_value': 'Bologne, Italie',
      'about.info_email_label': 'E-mail',
      'about.info_phone_label': 'Téléphone',
      'about.stat_exp': "Ans d'expérience",
      'about.stat_lang': 'Langues parlées',
      'about.stat_countries': 'Pays travaillés',
      'about.stat_commit': 'Engagement',
      // EXPERIENCE
      'exp.label': 'Parcours professionnel',
      'exp.title': 'Expériences professionnelles',
      'exp.eglo_role': 'Représentant commercial technique',
      'exp.eglo_date': 'Nov 2019 — Avr 2025',
      'exp.eglo_b1': 'Dirigé des stratégies globales de gestion commerciale et étendu avec succès le portefeuille de clients actifs sur la région marocaine grâce à des initiatives B2B ciblées.',
      'exp.eglo_b2': 'Orchestré des négociations à fort enjeu avec des partenaires majeurs, concluant avec succès des contrats commerciaux clés et sécurisant des partenariats à long terme.',
      'exp.eglo_b3': 'Dirigé les opérations du service après-vente de bout en bout, résolvant rapidement les problèmes techniques pour maintenir des taux de satisfaction et de fidélisation exceptionnels.',
      'exp.eglo_b4': 'Géré rigoureusement les bases de données CRM pour maintenir des dossiers clients précis, assurant un suivi actif des pipelines de commandes pour prévoir les revenus et garantir des livraisons ponctuelles.',
      'exp.eglo_b5': "Optimisé les processus de gestion des stocks et de contrôle d'inventaire, réduisant les écarts et assurant un taux de rotation des produits hautement efficace.",
      'exp.bim_role': 'Employé de magasin / Caissier',
      'exp.bim_date': 'Mars 2018 — Oct 2018',
      'exp.bim_b1': "Coordonné la réception quotidienne des produits, organisé des présentations dynamiques en magasin et optimisé l'organisation des stocks pour maximiser l'accessibilité pour les clients.",
      'exp.bim_b2': "Effectué des opérations de caisse rapides et précises, gérant les transactions quotidiennes en toute sécurité tout en minimisant les temps d'attente lors des pics d'affluence.",
      'exp.bim_b3': "Fourni un soutien constant et proactif aux visiteurs du magasin, répondant aux demandes et résolvant les problèmes pour améliorer l'expérience d'achat globale.",
      'exp.bim_b4': "Réalisé des audits d'inventaire réguliers et assuré le suivi de l'entrepôt pour maintenir des niveaux de stock optimaux et prévenir les ruptures de produits.",
      'exp.onee_role': "Stagiaire — Projet de fin d'études",
      'exp.onee_date': 'Mars 2017',
      'exp.onee_b1': "Assisté l'équipe financière dans la gestion comptable globale, garantissant un suivi budgétaire précis et une saisie rigoureuse des données financières.",
      'exp.onee_b2': 'Soutenu le département des achats en se coordonnant avec les fournisseurs externes pour vérifier les commandes, les calendriers de livraison et les détails de facturation.',
      'exp.onee_b3': "Rationalisé les registres d'inventaire et maintenu une documentation détaillée de l'entrepôt pour soutenir des opérations logistiques transparentes et efficaces.",
      'exp.tf_role': 'Stagiaire en comptabilité',
      'exp.tf_date': 'Juillet 2016',
      'exp.tf_b1': "Facilité la préparation des rapports financiers mensuels et assuré l'enregistrement précis des factures entrantes et sortantes.",
      'exp.tf_b2': "Géré la documentation administrative essentielle, améliorant l'organisation des archives physiques et numériques pour une recherche rapide et garantir la conformité.",
      // EDUCATION
      'edu.label': 'Parcours académique',
      'edu.title': 'Formation',
      'edu.ista_degree': 'Diplôme en Gestion des Entreprises',
      'edu.ista_level': 'Bac+2',
      'edu.ista_school': 'ISTA',
      'edu.ibnzohr_degree': 'Licence en Études Anglaises',
      'edu.ibnzohr_level': 'Licence Bac+3',
      'edu.ibnzohr_school': 'Université Ibn Zohr',
      'edu.bac_degree': 'Baccalauréat',
      'edu.bac_level': 'Littérature Moderne',
      'edu.bac_school': 'Lycée Moulay Rachid',
      // SKILLS
      'skills.label': 'Mes atouts',
      'skills.title': 'Compétences &amp; Langues',
      'skills.tech_title': 'Compétences techniques',
      'skills.hard_title': 'Compétences techniques',
      'skills.soft_title': 'Compétences relationnelles',
      'skills.cat_sales': 'Vente & Négociation',
      'skills.cat_crm': 'CRM & Reporting',
      'skills.cat_tools': 'Bureautique & Outils Numériques',
      'skills.cat_ops': 'Opérations & Logistique',
      'skills.lang_section_title': 'Langues',
      'skills.crm': 'Systèmes CRM',
      'skills.tech_sales': 'Vente technique',
      'skills.negotiation': 'Négociation',
      'skills.inventory': 'Gestion des stocks',
      'skills.warehouse': "Gestion d'entrepôt",
      'skills.accounting': 'Comptabilité &amp; Reporting',
      'skills.cashier': 'Opérations de caisse',
      'skills.order_tracking': 'Suivi des commandes',
      'skills.after_sales': 'Service après-vente',
      'skills.ms_office': 'Suite Microsoft Office',
      'skills.driving': 'Permis de conduire',
      'skills.driving_sub': 'Qualification Complète Véhicules Légers & Lourds',
      'licence.b': 'Voitures & Véhicules Légers',
      'licence.c': 'Poids Lourds & Camions (>3.5t)',
      'licence.d': 'Autocars & Autobus de Voyageurs',
      'licence.e': 'Remorques Lourdes Attelées (>750kg)',
      'licence.eb': 'Véhicule avec Remorque Lourde',
      'licence.ec': 'Ensembles Articulés & Semi-Remorques',
      'licence.ed': 'Autobus & Cars Articulés',
      'skills.sales_mgmt': 'Management commercial',
      'skills.customer_svc': 'Excellence du service client',
      'skills.leadership': 'Leadership',
      'skills.teamwork': 'Travail en équipe',
      'skills.problem_solving': 'Résolution créative de problèmes',
      'skills.persuasion': 'Persuasion',
      'skills.adaptability': 'Adaptabilité',
      'skills.soft_desc_1': 'Pilotage des initiatives commerciales, motivation des équipes pluridisciplinaires et prise en charge décisive des objectifs B2B régionaux.',
      'skills.soft_desc_2': 'Collaboration fluide entre les équipes commerciales, logistiques, financières et entrepôt pour garantir une exécution sans faille.',
      'skills.soft_desc_3': 'Diagnostic rapide des défis techniques, logistiques et SAV complexes pour transformer chaque obstacle en fidélisation client.',
      'skills.soft_desc_4': 'Aisance dans des environnements multiculturels exigeants en quatre langues, avec une adaptation rapide aux priorités du marché.',
      'skills.soft_desc_5': 'Construction de relations B2B et retail durables grâce à une écoute active, un suivi proactif et un service après-vente fiable.',
      'skills.soft_desc_6': 'Présentation claire de propositions de valeur, négociation gagnant-gagnant et conclusion de contrats stratégiques avec assurance.',
      // LANG CARDS
      'lang.arabic': 'Arabe',
      'lang.arabic_level': 'Natif · C2',
      'lang.arabic_desc': 'Natif',
      'lang.english': 'Anglais',
      'lang.english_level': 'Professionnel · C1',
      'lang.english_desc': 'Professionnel',
      'lang.french': 'Français',
      'lang.french_level': 'Avancé · B2',
      'lang.french_desc': 'Avancé',
      'lang.italian': 'Italien',
      'lang.italian_level': 'Intermédiaire · B1',
      'lang.italian_desc': 'Intermédiaire',
      // CONTACT
      'contact.label': 'Me contacter',
      'contact.title': 'Contactez-moi',
      'contact.subtitle': 'Je suis actuellement ouvert à de nouvelles opportunités. Que vous ayez une question ou simplement envie de discuter, ma boîte mail est toujours ouverte.',
      'contact.email_label': 'E-mail',
      'contact.phone_label': 'Téléphone',
      'contact.location_label': 'Localisation',
      'contact.location_value': 'Bologne, Italie',
      'contact.form_name': 'Nom complet',
      'contact.form_name_ph': 'Votre nom complet',
      'contact.form_email': 'Adresse e-mail',
      'contact.form_subject': 'Sujet',
      'contact.form_subject_ph': "De quoi s'agit-il ?",
      'contact.form_message': 'Message',
      'contact.form_message_ph': "Dites-m'en plus...",
      'contact.form_send': 'Envoyer le message',
      'contact.form_success': 'Merci ! Votre message a été envoyé avec succès.',
      // FOOTER
      'footer.copy': '© 2025 Abdelaziz BOUGRICH. Tous droits réservés.',
      'footer.sub': 'Professionnel Technico-Commercial · Bologne, Italie',
    },

    it: {
      // NAV
      'nav.about': 'Chi sono',
      'nav.experience': 'Esperienza',
      'nav.education': 'Formazione',
      'nav.skills': 'Competenze',
      'nav.contact': 'Contatti',
      // HERO
      'hero.greeting': 'Ciao, sono',
      'hero.badge_open': 'Disponibile per Opportunità',
      'hero.badge_avail': 'Disponibile immediatamente',
      'hero.badge_location': 'Bologna, Italia',
      'hero.role': 'Professionista Tecnico-Commerciale',
      'hero.role_sub': 'Vendite B2B · Negoziazione · Eccellenza CRM',
      'hero.subtitle': "Generare fatturato attraverso le relazioni con i clienti &amp; l'eccellenza CRM",
      'hero.desc': 'Oltre 5 anni di esperienza nello sviluppo vendite B2B, gestione relazioni con i clienti e negoziazione strategica — con sede a Bologna, Italia.',
      'hero.tagline': "Oltre 5 anni a generare fatturato grazie alle relazioni con i clienti,<br />alla padronanza della negoziazione &amp; all'eccellenza CRM.",
      'hero.cta_work': 'Scopri il mio lavoro',
      'hero.cta_cv': 'Scarica CV / Résumé',
      'hero.stat_exp': 'Anni Exp.',
      'hero.stat_exp_sub': 'Vendite B2B & Negoziazione',
      'hero.stat_lang': 'Lingue',
      'hero.stat_lang_sub': 'Arabo, Inglese, Francese, Italiano',
      'hero.stat_skills': 'Clienti',
      'hero.stat_skills_sub': 'CRM & Fidelizzazione Clientela',
      'hero.stat_lic': 'Patenti',
      'hero.stat_lic_sub': 'Categorie B, C, D, E, EB, EC, ED',
      'hero.stat_countries': 'Paesi',
      'hero.stat_commit': 'Impegno',
      // ABOUT
      'about.label': 'Chi sono',
      'about.title': 'Su di me',
      'about.lead': 'Professionista motivato e orientato ai risultati con <strong>oltre cinque anni di esperienza</strong> nelle vendite tecniche e nel servizio clienti. Combino eccellenti capacità comunicative e di negoziazione con una solida esperienza nella gestione delle vendite e nelle operazioni di negozio.',
      'about.body': 'Prospere in ambienti dinamici e frenetici, offrendo costantemente dedizione, risoluzione creativa dei problemi e un supporto clienti eccezionale. Attualmente basato a <strong>Bologna, Italia</strong>, e aperto a nuove opportunità in Europa e oltre.',
      'about.badge_available': '✦ Disponibile immediatamente',
      'about.badge_open': 'Aperto alle opportunità',
      'about.info_location_label': 'Posizione',
      'about.info_location_value': 'Bologna, Italia',
      'about.info_email_label': 'Email',
      'about.info_phone_label': 'Telefono',
      'about.stat_exp': 'Anni di esperienza',
      'about.stat_lang': 'Lingue parlate',
      'about.stat_countries': 'Paesi lavorati',
      'about.stat_commit': 'Impegno',
      // EXPERIENCE
      'exp.label': 'Percorso professionale',
      'exp.title': 'Esperienza lavorativa',
      'exp.eglo_role': 'Rappresentante vendite tecnico',
      'exp.eglo_date': 'Nov 2019 — Apr 2025',
      'exp.eglo_b1': 'Guidato strategie di gestione delle vendite ad ampio raggio e ampliato con successo il portafoglio di clienti attivi nella regione marocchina attraverso iniziative B2B mirate.',
      'exp.eglo_b2': 'Orchestrato negoziazioni ad alto rischio con i principali stakeholder, concludendo con successo contratti commerciali chiave e garantendo partnership a lungo termine.',
      'exp.eglo_b3': 'Diretto le operazioni del servizio post-vendita end-to-end, risolvendo rapidamente i problemi tecnici per mantenere tassi eccezionali di soddisfazione e fidelizzazione dei clienti.',
      'exp.eglo_b4': 'Gestito diligentemente i database CRM per mantenere registri clienti accurati, tracciando attivamente le pipeline degli ordini per prevedere i ricavi e garantire consegne puntuali.',
      'exp.eglo_b5': "Ottimizzato i processi di gestione dell'inventario e controllo delle scorte, riducendo le discrepanze e garantendo un tasso di rotazione dei prodotti altamente efficiente.",
      'exp.bim_role': 'Addetto vendite / Cassiere',
      'exp.bim_date': 'Mar 2018 — Ott 2018',
      'exp.bim_b1': "Coordinato la ricezione quotidiana dei prodotti, eseguito esposizioni dinamiche in negozio e organizzato le scorte per massimizzare l'accessibilità e l'attrattiva visiva per i clienti.",
      'exp.bim_b2': 'Eseguito operazioni di cassa rapide e precise, gestendo le transazioni quotidiane in modo sicuro e riducendo al minimo i tempi di attesa durante le ore di punta.',
      'exp.bim_b3': "Fornito un supporto coerente e proattivo ai visitatori del negozio, affrontando le richieste e risolvendo tempestivamente i problemi per migliorare l'esperienza di acquisto complessiva.",
      'exp.bim_b4': "Condotto regolari controlli dell'inventario e tracciamento del magazzino per mantenere livelli di scorte ottimali e prevenire l'esaurimento dei prodotti.",
      'exp.onee_role': 'Stagista — Progetto di fine anno',
      'exp.onee_date': 'Marzo 2017',
      'exp.onee_b1': "Assistito il team finanziario con una gestione contabile completa, garantendo un tracciamento accurato del budget e l'inserimento preciso dei dati finanziari.",
      'exp.onee_b2': 'Supportato il dipartimento acquisti coordinandosi con fornitori esterni per verificare ordini, tempistiche di consegna e dettagli di fatturazione.',
      'exp.onee_b3': 'Semplificato i registri di inventario e mantenuto una documentazione di magazzino dettagliata per supportare operazioni logistiche trasparenti ed efficienti.',
      'exp.tf_role': 'Stagista in contabilità',
      'exp.tf_date': 'Luglio 2016',
      'exp.tf_b1': "Facilitato la preparazione dei report finanziari mensili e garantito l'accurata registrazione delle fatture in entrata e in uscita.",
      'exp.tf_b2': "Gestito la documentazione amministrativa essenziale, migliorando l'organizzazione degli archivi fisici e digitali per un rapido recupero e per garantire la conformità.",
      // EDUCATION
      'edu.label': 'Percorso accademico',
      'edu.title': 'Formazione',
      'edu.ista_degree': 'Diploma in Gestione Aziendale',
      'edu.ista_level': 'Bac+2',
      'edu.ista_school': 'ISTA',
      'edu.ibnzohr_degree': 'Laurea in Studi di Lingua Inglese',
      'edu.ibnzohr_level': 'Laurea Bac+3',
      'edu.ibnzohr_school': 'Università Ibn Zohr',
      'edu.bac_degree': 'Diploma di Maturità',
      'edu.bac_level': 'Letteratura Moderna',
      'edu.bac_school': 'Liceo Moulay Rachid',
      // SKILLS
      'skills.label': 'I miei punti di forza',
      'skills.title': 'Competenze &amp; Lingue',
      'skills.tech_title': 'Competenze tecniche',
      'skills.hard_title': 'Competenze tecniche',
      'skills.soft_title': 'Competenze trasversali',
      'skills.cat_sales': 'Vendita & Negoziazione',
      'skills.cat_crm': 'CRM & Reportistica',
      'skills.cat_tools': 'Strumenti Office & Digitali',
      'skills.cat_ops': 'Operazioni & Logistica',
      'skills.lang_section_title': 'Lingue',
      'skills.crm': 'Sistemi CRM',
      'skills.tech_sales': 'Vendita tecnica',
      'skills.negotiation': 'Negoziazione',
      'skills.inventory': 'Gestione inventario',
      'skills.warehouse': 'Gestione magazzino',
      'skills.accounting': 'Contabilità &amp; Reportistica',
      'skills.cashier': 'Operazioni di cassa',
      'skills.order_tracking': 'Tracciamento ordini',
      'skills.after_sales': 'Servizio post-vendita',
      'skills.ms_office': 'Pacchetto Microsoft Office',
      'skills.driving': 'Patenti di guida',
      'skills.driving_sub': 'Abilitazione Completa Veicoli Leggeri & Pesanti',
      'licence.b': 'Autovetture & Veicoli Commerciali Leggeri',
      'licence.c': 'Autocarri & Mezzi Pesanti (>3.5t)',
      'licence.d': 'Autobus & Trasporto Persone',
      'licence.e': 'Rimorchi Pesanti Accoppiati (>750kg)',
      'licence.eb': 'Auto con Rimorchio Pesante',
      'licence.ec': 'Autoarticolati & Mezzi Combinati Pesanti',
      'licence.ed': 'Autosnodati & Autobus Doppi',
      'skills.sales_mgmt': 'Gestione commerciale',
      'skills.customer_svc': 'Eccellenza nel servizio clienti',
      'skills.leadership': 'Leadership',
      'skills.teamwork': 'Lavoro di squadra',
      'skills.problem_solving': 'Risoluzione creativa dei problemi',
      'skills.persuasion': 'Persuasione',
      'skills.adaptability': 'Adattabilità',
      'skills.soft_desc_1': 'Guida delle iniziative commerciali, motivazione di team interfunzionali e piena responsabilità sugli obiettivi B2B regionali.',
      'skills.soft_desc_2': 'Collaborazione sinergica tra vendite, magazzino, amministrazione e logistica per garantire eccellenza operativa.',
      'skills.soft_desc_3': 'Diagnosi rapida di criticità tecniche, di scorte e post-vendita, trasformando ogni imprevisto in fidelizzazione del cliente.',
      'skills.soft_desc_4': 'Massima efficacia in contesti dinamici e multiculturali in quattro lingue, con rapido adattamento alle priorità commerciali.',
      'skills.soft_desc_5': 'Costruzione di relazioni B2B e retail durature tramite ascolto attivo, follow-up costante e assistenza post-vendita puntuale.',
      'skills.soft_desc_6': 'Presentazione efficace del valore tecnico, negoziazione di accordi win-win e chiusura di contratti strategici con sicurezza.',
      // LANG CARDS
      'lang.arabic': 'Arabo',
      'lang.arabic_level': 'Madrelingua · C2',
      'lang.arabic_desc': 'Madrelingua',
      'lang.english': 'Inglese',
      'lang.english_level': 'Professionale · C1',
      'lang.english_desc': 'Professionale',
      'lang.french': 'Francese',
      'lang.french_level': 'Avanzato · B2',
      'lang.french_desc': 'Avanzato',
      'lang.italian': 'Italiano',
      'lang.italian_level': 'Intermedio · B1',
      'lang.italian_desc': 'Intermedio',
      // CONTACT
      'contact.label': 'Contattami',
      'contact.title': 'Contattami',
      'contact.subtitle': 'Sono attualmente aperto a nuove opportunità. Che tu abbia una domanda o voglia semplicemente salutarmi, la mia casella di posta è sempre aperta.',
      'contact.email_label': 'Email',
      'contact.phone_label': 'Telefono',
      'contact.location_label': 'Posizione',
      'contact.location_value': 'Bologna, Italia',
      'contact.form_name': 'Nome completo',
      'contact.form_name_ph': 'Il tuo nome completo',
      'contact.form_email': 'Indirizzo email',
      'contact.form_subject': 'Oggetto',
      'contact.form_subject_ph': 'Di cosa si tratta?',
      'contact.form_message': 'Messaggio',
      'contact.form_message_ph': 'Dimmi di più...',
      'contact.form_send': 'Invia messaggio',
      'contact.form_success': 'Grazie! Il tuo messaggio è stato inviato con successo.',
      // FOOTER
      'footer.copy': '© 2025 Abdelaziz BOUGRICH. Tutti i diritti riservati.',
      'footer.sub': 'Tecnico Commerciale · Bologna, Italia',
    }
  };

  const applyTranslation = (lang) => {
    const dict = translations[lang] || translations['en'];

    // Translate all [data-i18n] elements safely preserving SVG icons
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        const svgs = el.querySelectorAll('svg');
        if (svgs.length > 0) {
          const textSpan = el.querySelector('.badge-text, .pill-text, [data-i18n-text]');
          if (textSpan) {
            textSpan.innerHTML = dict[key];
          } else {
            // Find child text node to replace safely without blowing away SVGs
            let replaced = false;
            for (let node of el.childNodes) {
              if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim().length > 0) {
                node.nodeValue = ' ' + dict[key].replace(/&amp;/g, '&') + ' ';
                replaced = true;
                break;
              }
            }
            if (!replaced) {
              el.innerHTML = dict[key];
            }
          }
        } else {
          el.innerHTML = dict[key];
        }
      }
    });

    // Translate all [data-i18n-placeholder] input/textarea elements
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // Update <html lang=""> attribute
    document.documentElement.setAttribute('lang', lang);

    // Also update theme toggle button text for language change
    updateThemeToggleText();
  };

  const setLanguage = (lang) => {
    localStorage.setItem('preferred_lang', lang);

    // Update active dropdown option style
    document.querySelectorAll('.lang-option').forEach(btn => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
    });

    // Update the button text indicator
    const display = document.getElementById('current-lang-display');
    if (display) {
      display.textContent = lang.toUpperCase();
    }

    applyTranslation(lang);
  };

  // Initialize on load
  const savedLang = localStorage.getItem('preferred_lang') || 'en';
  setLanguage(savedLang);

  // ── Language Dropdown: direct listeners (avoids conflict with nav's document handler) ──
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const langDropdownMenu = document.getElementById('lang-dropdown-menu');

  // Helper: close mobile nav cleanly
  const closeMobileNav = () => {
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  };

  // Helper: open/close the dropdown
  const openLangMenu = () => {
    closeMobileNav();
    langDropdownMenu.classList.add('open');
    langToggleBtn.setAttribute('aria-expanded', 'true');
  };

  const closeLangMenu = () => {
    langDropdownMenu.classList.remove('open');
    langToggleBtn.setAttribute('aria-expanded', 'false');
  };

  // Toggle on button click
  if (langToggleBtn && langDropdownMenu) {
    langToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent this from immediately closing via the outside-click handler
      const isOpen = langDropdownMenu.classList.contains('open');
      isOpen ? closeLangMenu() : openLangMenu();
    });

    // Select a language option
    langDropdownMenu.addEventListener('click', (e) => {
      const option = e.target.closest('.lang-option');
      if (!option) return;
      e.stopPropagation();
      setLanguage(option.getAttribute('data-lang'));
      closeLangMenu();
      option.blur();
    });

    // Close when clicking anywhere outside the wrapper
    document.addEventListener('click', (e) => {
      if (!langDropdownMenu.classList.contains('open')) return;
      const wrapper = document.getElementById('lang-dropdown-wrapper');
      if (wrapper && !wrapper.contains(e.target)) {
        closeLangMenu();
      }
    });

    // Close on orientation change / resize
    window.addEventListener('resize', () => {
      if (langDropdownMenu.classList.contains('open')) { closeLangMenu(); }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && langDropdownMenu.classList.contains('open')) {
        closeLangMenu();
        langToggleBtn.focus();
      }
    });
  }

  // ==========================================================
  // 4 & 5. SCROLL PERFORMANCE OPTIMIZATION (Header, To-Top, Nav)
  // ==========================================================
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scroll-top');
  const sections = document.querySelectorAll('section[id]');

  let isScrolling   = false;
  let lastScrollY   = window.scrollY;
  let scrollTicking = false;

  const handleScrollEvents = () => {
    // Clamp: iOS/Android rubber-banding reports negative values at the edges
    const scrollY = Math.max(0, window.scrollY);
    const delta   = scrollY - lastScrollY;

    // 1. Header hide/show on scroll direction (ignores jitter < 6px so touch
    //    momentum scrolling doesn't make the bar flicker)
    if (header) {
      if (scrollY <= 120) {
        header.classList.remove('header--hidden');
      } else if (delta > 6) {
        header.classList.add('header--hidden');
        // Auto-close the mobile nav & language menu when header hides
        closeMobileNav();
        if (langDropdownMenu) closeLangMenu();
      } else if (delta < -6) {
        header.classList.remove('header--hidden');
      }

      // Shrink effect
      header.classList.toggle('scrolled', scrollY > 40);
    }

    // Clear active nav highlight when user returns to Hero top
    if (scrollY < 180) {
      document.querySelectorAll('.nav-link.active').forEach(l => l.classList.remove('active'));
    }

    // 2. Back-to-top button: only show once the user has scrolled a screen or so
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', scrollY > Math.min(600, window.innerHeight * 0.8));
    }

    // 3. Auto-close mobile nav & language menu on a real scroll gesture (UX: prevents lost menu)
    if (Math.abs(delta) > 8) {
      closeMobileNav();
      if (langDropdownMenu && langDropdownMenu.classList.contains('open')) {
        closeLangMenu();
      }
    }

    // Only remember the position when it moved enough, so slow scrolls still accumulate
    if (Math.abs(delta) > 6 || scrollY <= 120) {
      lastScrollY = scrollY;
    }
    isScrolling   = false;
    scrollTicking = false;
  };

  // Initial state (page may load already scrolled, e.g. on refresh)
  handleScrollEvents();

  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(handleScrollEvents);
      isScrolling = true;
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  }

  // ==========================================================
  // 6. INTERSECTION OBSERVER (Scroll Animations)
  // ==========================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealOptions = {
    // Low threshold + positive bottom margin so elements reveal smoothly right as they enter the screen
    threshold: 0.01,
    rootMargin: "0px 0px 50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const target = entry.target;
      
      // Standard reveal
      if (target.classList.contains('reveal')) {
        target.classList.add('is-visible');
        observer.unobserve(target); // Only animate once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // Redesigned Skill progress bar animation (sv2)
  // Inject one shared SVG gradient definition into <body> for ring fills
  const sv2Defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sv2Defs.setAttribute('class', 'sv2-ring-defs');
  sv2Defs.setAttribute('aria-hidden', 'true');
  sv2Defs.innerHTML = `<defs>
    <linearGradient id="sv2-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0ea5e9"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    </linearGradient>
  </defs>`;
  document.body.appendChild(sv2Defs);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const getThreshold = (desktop, mobile) => window.innerWidth <= 768 ? mobile : desktop;
  const CIRCUMFERENCE = 2 * Math.PI * 58; // r=58 → ≈ 364.42

  // ── Animate progress bars ──
  const barsContainer = document.getElementById('sv2-bars');
  if (barsContainer) {
    const barsObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const fills = entry.target.querySelectorAll('.sv2-fill');
        fills.forEach((fill, i) => {
          const target = parseFloat(fill.dataset.target) || 0;
          if (prefersReducedMotion) {
            fill.style.width = target + '%';
          } else {
            const stagger = isTouch ? i * 55 : i * 80;
            setTimeout(() => { fill.style.width = target + '%'; }, stagger);
          }
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 50px 0px" });
    barsObserver.observe(barsContainer);
  }

  // ── Language rings + drop-in animations + micro bars ──
  const langBlock = document.getElementById('sv2-lang-block');
  if (langBlock) {
    const langObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const cards   = entry.target.querySelectorAll('.sv2-lang-card');
        const rings   = entry.target.querySelectorAll('.sv2-ring-fill');
        const micros  = entry.target.querySelectorAll('.sv2-micro-fill');
        const legend  = entry.target.querySelector('.sv2-cefr-legend');

        // 1. Drop-in animation for each card
        cards.forEach(card => {
          card.classList.add('lang-animated');
        });
        if (legend) legend.classList.add('lang-animated');

        // 2. Animate ring fills
        rings.forEach((ring, i) => {
          const pct    = parseFloat(ring.dataset.pct) || 0;
          const filled = (pct / 100) * CIRCUMFERENCE;
          const gap    = CIRCUMFERENCE - filled;
          const animate = () => { ring.style.strokeDasharray = filled + ' ' + gap; };
          if (prefersReducedMotion) {
            animate();
          } else {
            // Delay ring fill to sync roughly with drop-in landing
            const stagger = isTouch ? (i * 105 + 280) : (i * 150 + 400);
            setTimeout(animate, stagger);
          }
        });

        // 3. Animate micro bars
        micros.forEach((micro, i) => {
          const pct = parseFloat(micro.dataset.microPct) || 0;
          const animate = () => { micro.style.width = pct + '%'; };
          if (prefersReducedMotion) {
            animate();
          } else {
            const stagger = isTouch ? (i * 105 + 350) : (i * 150 + 500);
            setTimeout(animate, stagger);
          }
        });

        obs.unobserve(entry.target);
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 50px 0px" });

    langObserver.observe(langBlock);
  }

  // ----------------------------------------------------------
  // Bullet slide-in animation for Work Experience (VTL + legacy)
  // ----------------------------------------------------------
  const bulletObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      // VTL bullets + legacy CVT selectors
      const bullets = card.querySelectorAll('.vtl-bullets li, .cvt-bullets li, .exp-cinema-bullets li, .exp-card-bullets li');
      bullets.forEach((li, i) => {
          const stagger = isTouch ? (i * 90 + 30) : (i * 120 + 50);
          setTimeout(() => {
            li.classList.remove('bullet-hidden');
            li.classList.add('bullet-visible');
          }, stagger);
      });
      observer.unobserve(card);
    });
  }, { threshold: getThreshold(0.12, 0.08) });

  // Target VTL cards + legacy CVT cards
  const expBlocks = document.querySelectorAll('.vtl-card, .cvt-card, .exp-cinema, .exp-card');
  expBlocks.forEach(card => {
    const bullets = card.querySelectorAll('.vtl-bullets li, .cvt-bullets li, .exp-cinema-bullets li, .exp-card-bullets li');
    bullets.forEach(li => li.classList.add('bullet-hidden'));
    bulletObserver.observe(card);
  });

  // ----------------------------------------------------------
  // CVT Parallax — shift .cvt-img on scroll for depth effect
  // ----------------------------------------------------------
  if (!isTouch && !prefersReducedMotion) {
    const cvtImgs = document.querySelectorAll('.cvt-img');
    if (cvtImgs.length) {
      let rafPending = false;
      const updateParallax = () => {
        cvtImgs.forEach(img => {
          const card = img.closest('.cvt-card');
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const vh = window.innerHeight;
          // Only move when card is in view
          if (rect.bottom < 0 || rect.top > vh) return;
          // Center-relative offset: 0 at center, ±1 at edges
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
          // Parallax magnitude: ±40px max
          const shift = progress * 40;
          img.style.transform = `translateY(${shift}px)`;
        });
        rafPending = false;
      };

      window.addEventListener('scroll', () => {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateParallax);
        }
      }, { passive: true });

      // Initial call so images are positioned correctly on load
      updateParallax();
    }
  }

  // ----------------------------------------------------------
  // Ghost Year Parallax — shift .vtl-ghost-year at 0.3x scroll
  // Disabled on touch devices and prefers-reduced-motion
  // ----------------------------------------------------------
  if (!isTouch && !prefersReducedMotion) {
    const ghostYears = document.querySelectorAll('.vtl-ghost-year');
    if (ghostYears.length) {
      let ghostRafPending = false;
      const updateGhostParallax = () => {
        const vh = window.innerHeight;
        ghostYears.forEach(ghost => {
          const card = ghost.closest('.vtl-card');
          if (!card) return;
          const rect = card.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > vh + 100) return;
          // Progress relative to viewport center; 0.3x speed = 60px max drift
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
          ghost.style.transform = `translateY(${progress * 60}px)`;
        });
        ghostRafPending = false;
      };
      window.addEventListener('scroll', () => {
        if (!ghostRafPending) {
          ghostRafPending = true;
          requestAnimationFrame(updateGhostParallax);
        }
      }, { passive: true });
      updateGhostParallax();
    }
  }
  // ----------------------------------------------------------
  // Image Panel Scroll Reveal — .exp-image-panel
  // ----------------------------------------------------------
  const imagePanels = document.querySelectorAll('.exp-image-panel');
  if (imagePanels.length) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('img-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 50px 0px" });
    imagePanels.forEach(panel => imageObserver.observe(panel));
  }

  // ==========================================================
  // EXPERIENCE ELEGANCE: Duration labels + Tenure progress bars
  // ==========================================================
  (function initExpElegance() {
    /** Parse "YYYY-MM" → { year, month }. Falls back to today if absent. */
    const parseDate = (str) => {
      if (!str) { const n = new Date(); return { year: n.getFullYear(), month: n.getMonth() + 1 }; }
      const [y, m] = str.split('-').map(Number);
      return { year: y || new Date().getFullYear(), month: m || 1 };
    };

    /** Inclusive month count between two dates */
    const monthsBetween = (s, e) => Math.max(1, (e.year - s.year) * 12 + (e.month - s.month) + 1);

    /** "X yr Y mo" formatter */
    const fmt = (total) => {
      const yrs = Math.floor(total / 12), mos = total % 12;
      if (yrs === 0) return `${mos} mo`;
      if (mos === 0) return `${yrs} yr`;
      return `${yrs} yr ${mos} mo`;
    };

    const blocks = Array.from(document.querySelectorAll('[data-start]'));
    if (!blocks.length) return;

    // Compute month counts for every block
    const counts = blocks.map(block => {
      const s = parseDate(block.dataset.start);
      const e = parseDate(block.dataset.end);
      return monthsBetween(s, e);
    });

    // Inject duration text & store relative % on fill elements
    const maxMonths = Math.max(...counts);
    blocks.forEach((block, i) => {
      const durEl = block.querySelector('.exp-duration');
      if (durEl) durEl.textContent = fmt(counts[i]);
      const fill = block.querySelector('.exp-tenure-fill');
      if (fill) fill.dataset.tenurePct = Math.round((counts[i] / maxMonths) * 100);
    });

    // Animate bars in on scroll
    const tenureObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const fill = entry.target.querySelector('.exp-tenure-fill');
        if (fill) {
          const pct = fill.dataset.tenurePct || 0;
          const apply = () => { fill.style.width = pct + '%'; };
          prefersReducedMotion ? apply() : setTimeout(apply, 350);
        }
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 50px 0px" });

    blocks.forEach(b => tenureObs.observe(b));
  })();

  // ==========================================================
  // 8. CONTACT EMAIL REDIRECT (Mobile/Desktop)
  // ==========================================================
  const contactEmailLink = document.getElementById('contact-icon-email');
  if (contactEmailLink) {
    // Use touch capability + small viewport for reliable mobile detection
    const isMobile = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      // Changing the link to mailto: which triggers the default native mail app (e.g. Gmail) on mobile devices
      contactEmailLink.href = 'mailto:abdellaziz.bougrich@gmail.com';
      contactEmailLink.removeAttribute('target'); // Removing target="_blank" since it's unnecessary for app links
    }
  }

  // ==========================================================
  // 9. LOCAL FILE RENDER FIX (Hash Links Intercept)
  // ==========================================================
  // Fixes "Unsafe attempt to load URL... from frame" local security error
  // intercepting native hash-anchors to use smooth JS scrolling instead 
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      // Prevent the browser's default exact URL navigation modification
      e.preventDefault(); 
      const targetId = this.getAttribute('href').substring(1);
      const targetEl = document.getElementById(targetId);
      
      if (targetEl) {
        // Find correct header offset for elegant visual positioning
        const headerOffset = header ? header.offsetHeight : 80;
        const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({
          top: Math.max(0, targetPos),
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
        
        // Ensure mobile nav menu closes on selection automatically
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          const toggle = document.getElementById('nav-toggle');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // ==========================================================
  // 10. DIPLOMA MODAL / LIGHTBOX
  // ==========================================================
  const diplomaBtns = document.querySelectorAll('.btn-diploma');
  const diplomaModal = document.getElementById('diploma-modal');
  const diplomaImg = document.getElementById('diploma-modal-img');
  const diplomaClose = document.getElementById('diploma-modal-close');

  if (diplomaModal) {
    const openModal = (src) => {
      diplomaImg.src = src;
      diplomaModal.classList.add('open');
      diplomaModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeModal = () => {
      diplomaModal.classList.remove('open');
      diplomaModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!diplomaModal.classList.contains('open')) {
          diplomaImg.src = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='; // Prevents local file frame error
        }
      }, 300);
    };

    diplomaBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const src = btn.getAttribute('data-diploma');
        if (src) {
          openModal(src);
        }
      });
    });

    diplomaClose.addEventListener('click', closeModal);

    // Close on click outside
    diplomaModal.addEventListener('click', (e) => {
      if (e.target === diplomaModal || e.target.classList.contains('diploma-modal-overlay')) {
        closeModal();
      }
    });

    // Close on orientation change / resize
    window.addEventListener('resize', () => {
      if (diplomaModal.classList.contains('open')) { closeModal(); }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && diplomaModal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // ==========================================================
  // 11. EXPERIENCE IMAGE GALLERY — 3D Tilt + Cross-Fade Engine
  // ==========================================================
  const expGalleries = document.querySelectorAll('.exp-image-gallery');

  if (expGalleries.length) {

    // ── Preload secondary (popup) images for seamless cross-fade ──
    expGalleries.forEach(gallery => {
      const popupImg = gallery.querySelector('.exp-img-popup img');
      if (popupImg && popupImg.src && !popupImg.complete) {
        const preloader = new Image();
        preloader.src = popupImg.src;
      }
    });

    // ── 3D Tilt effect (desktop/pointer only) ──
    if (!isTouch && !prefersReducedMotion) {
      const TILT_AMOUNT = 7;   // max degrees of rotation

      expGalleries.forEach(gallery => {
        let rafId = null;
        let isHovering = false;

        // Cache rect on enter (avoids repeated getBoundingClientRect in mousemove)
        let rect = null;

        gallery.addEventListener('mouseenter', () => {
          isHovering = true;
          rect = gallery.getBoundingClientRect();
          gallery.classList.add('tilt-active');
        });

        gallery.addEventListener('mousemove', (e) => {
          if (!isHovering || !rect) return;

          // Cancel pending frame
          if (rafId) cancelAnimationFrame(rafId);

          rafId = requestAnimationFrame(() => {
            // Normalised offsets: -1 (left/top) to +1 (right/bottom)
            const dx = ((e.clientX - rect.left)  / rect.width  - 0.5) * 2;
            const dy = ((e.clientY - rect.top)   / rect.height - 0.5) * 2;

            // Tilt: rotateX is inverted (mouse up → top tilts toward viewer)
            const tiltX = -(dy * TILT_AMOUNT).toFixed(2);
            const tiltY =  (dx * TILT_AMOUNT).toFixed(2);

            // Mouse position as percentage (for glare radial-gradient)
            const pctX = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
            const pctY = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);

            gallery.style.setProperty('--tilt-x', `${tiltX}deg`);
            gallery.style.setProperty('--tilt-y', `${tiltY}deg`);
            gallery.style.setProperty('--mouse-x', `${pctX}%`);
            gallery.style.setProperty('--mouse-y', `${pctY}%`);
          });
        });

        gallery.addEventListener('mouseleave', () => {
          isHovering = false;
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }

          // Animate back to flat using CSS transition (set in .tilt-active → removed)
          gallery.classList.remove('tilt-active');
          gallery.style.setProperty('--tilt-x', '0deg');
          gallery.style.setProperty('--tilt-y', '0deg');
          gallery.style.setProperty('--mouse-x', '50%');
          gallery.style.setProperty('--mouse-y', '50%');
        });

        // Re-measure rect on scroll/resize (debounced)
        window.addEventListener('resize', () => {
          if (isHovering) rect = gallery.getBoundingClientRect();
        }, { passive: true });
      });
    }
  }

  // ==========================================================
  // 12. ACTIVE NAV LINK — Intersection Observer highlight
  // ==========================================================
  const navLinkEls = document.querySelectorAll('.nav-link[href^="#"]');
  const sectionEls = document.querySelectorAll('section[id]');

  if (navLinkEls.length && sectionEls.length) {
    const activeLinkMap = new Map(
      Array.from(navLinkEls).map(link => [
        link.getAttribute('href').substring(1),
        link
      ])
    );

    const navHighlightObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinkEls.forEach(l => l.classList.remove('active'));
          const active = activeLinkMap.get(entry.target.id);
          if (active) active.classList.add('active');
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });

    sectionEls.forEach(sec => navHighlightObserver.observe(sec));
  }

  // ==========================================================
  // 13. EDUCATION TIMELINE ANIMATIONS
  // ==========================================================
  const eduSection = document.getElementById('education');
  if (eduSection) {
    // Split text for title
    const eduTitle = document.querySelector('.edu-split-text');
    if (eduTitle) {
      // Don't duplicate if already split
      if (!eduTitle.querySelector('.edu-char')) {
        const text = eduTitle.textContent;
        eduTitle.textContent = '';
        [...text].forEach((char, i) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.className = 'edu-char';
          span.style.transitionDelay = `${i * 0.05}s`;
          eduTitle.appendChild(span);
        });
        
        const titleObserver = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            document.querySelectorAll('.edu-char').forEach(c => c.classList.add('is-visible'));
            titleObserver.disconnect();
          }
        }, { threshold: 0.5 });
        titleObserver.observe(eduTitle);
      }
    }

    // Mousemove tilt effect on grid cards
    if (!isTouch && !prefersReducedMotion) {
      const gridCards = document.querySelectorAll('.edu-grid-card');
      gridCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const dx = e.clientX - rect.left - rect.width / 2;
          const dy = e.clientY - rect.top - rect.height / 2;
          
          const maxTilt = 6;
          const tiltX = (dy / (rect.height / 2)) * -maxTilt;
          const tiltY = (dx / (rect.width / 2)) * maxTilt;
          
          card.style.transform = `translateY(-4px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.transform = `translateY(0px) rotateX(0deg) rotateY(0deg)`;
        });
      });
    }

    // Stat bar countUp
    const statTiles = document.querySelectorAll('.edu-stat-num');
    const statsObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-stat'), 10);
          let current = 0;
          const duration = 2000;
          const stepTime = Math.abs(Math.floor(duration / target));
          
          const timer = setInterval(() => {
            current++;
            el.textContent = current;
            if (current >= target) {
              clearInterval(timer);
              el.textContent = target;
            }
          }, stepTime);
          
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    
    statTiles.forEach(tile => statsObserver.observe(tile));
  }

  // ==========================================================
  // 14. SOFT SKILLS SPOTLIGHT SLIDER & PROJECT-WIDE SLIDES EFFECT
  // ==========================================================
  (function initSoftSkillsSliderAndSlidesEffect() {
    // 1. Add directional slide-in classes across sections for a cohesive slides effect
    const isPhoneView = window.matchMedia('(max-width: 900px)').matches;
    document.querySelectorAll('.vtl-entry--left .vtl-card, .about-text').forEach(el => {
      el.classList.remove('reveal-left', 'reveal-right');
      el.classList.add('reveal', isPhoneView ? 'reveal-up' : 'reveal-left');
      revealObserver.observe(el);
    });
    document.querySelectorAll('.vtl-entry--right .vtl-card, .about-stats').forEach(el => {
      el.classList.remove('reveal-left', 'reveal-right');
      el.classList.add('reveal', isPhoneView ? 'reveal-up' : 'reveal-right');
      revealObserver.observe(el);
    });
    document.querySelectorAll('.sv2-block').forEach((el, idx) => {
      el.classList.remove('reveal-left', 'reveal-right');
      el.classList.add('reveal', isPhoneView ? 'reveal-up' : (idx % 2 === 0 ? 'reveal-left' : 'reveal-right'));
      revealObserver.observe(el);
    });

    // Observe Soft Skills & Driving Licences block for staggered tile entrance
    const softBlock = document.getElementById('sv2-soft-block');
    if (softBlock) {
      const licObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('soft-block-animated');
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });
      licObserver.observe(softBlock);
    }

    // 2. Interactive Soft Skills Carousel Slider
    const slider = document.getElementById('portSoftSlider');
    const track = document.getElementById('portSoftTrack');
    if (!slider || !track) return;

    const slides = Array.from(track.querySelectorAll('.port-soft-slide'));
    const dots = Array.from(slider.querySelectorAll('.port-soft-dot'));
    const pills = Array.from(document.querySelectorAll('.sv2-pill[data-slide-idx]'));
    const prevBtn = document.getElementById('portSoftPrev');
    const nextBtn = document.getElementById('portSoftNext');
    const progressBar = document.getElementById('portSoftProgress');
    const counterEl = document.getElementById('portSoftCounter');
    const count = slides.length;
    if (!count) return;

    let currentIndex = 0;
    let lockUntil = 0;
    let scrollRaf = 0;

    const offsetOf = (i) => {
      const raw = slides[i].offsetLeft - slides[0].offsetLeft;
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      return Math.min(raw, max);
    };

    const closestSlideIndex = (scrollLeft) => {
      let best = 0;
      let bestDist = Infinity;
      for (let n = 0; n < count; n++) {
        const dist = Math.abs(scrollLeft - offsetOf(n));
        if (dist < bestDist) {
          bestDist = dist;
          best = n;
        }
      }
      return best;
    };

    const restartProgress = () => {
      if (prefersReducedMotion || !progressBar) return;
      progressBar.classList.remove('run');
      void progressBar.offsetWidth;
      progressBar.classList.add('run');
    };

    const setActive = (i) => {
      currentIndex = i;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
      dots.forEach((d, n) => {
        d.classList.toggle('is-active', n === i);
        d.setAttribute('aria-selected', n === i ? 'true' : 'false');
      });
      pills.forEach((p, n) => {
        p.classList.toggle('is-active', n === i);
        p.setAttribute('aria-selected', n === i ? 'true' : 'false');
      });
      if (counterEl) {
        counterEl.textContent = `0${i + 1} / 0${count}`;
      }
      restartProgress();
    };

    const goTo = (i) => {
      const next = (i + count) % count;
      lockUntil = Date.now() + 950;
      track.scrollTo({
        left: offsetOf(next),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
      if (next !== currentIndex) {
        setActive(next);
      } else {
        restartProgress();
      }
    };

    track.addEventListener('scroll', () => {
      if (Date.now() < lockUntil) return;
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => {
        const idx = closestSlideIndex(track.scrollLeft);
        if (idx !== currentIndex) setActive(idx);
      });
    }, { passive: true });

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goTo(i));
    });

    pills.forEach((pill, i) => {
      pill.addEventListener('click', () => goTo(i));
      pill.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goTo(i);
        }
      });
    });

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1); }
    });

    window.addEventListener('resize', () => {
      track.scrollTo({ left: offsetOf(currentIndex), behavior: 'auto' });
    }, { passive: true });

    if (prefersReducedMotion || !progressBar) return;

    const paused = { hover: false, focus: false, touch: false, hidden: false };
    const syncPause = () => {
      const isPaused = paused.hover || paused.focus || paused.touch || paused.hidden;
      slider.classList.toggle('is-paused', isPaused);
    };

    progressBar.addEventListener('animationend', () => goTo(currentIndex + 1));
    slider.addEventListener('mouseenter', () => { paused.hover = true; syncPause(); });
    slider.addEventListener('mouseleave', () => { paused.hover = false; syncPause(); });
    slider.addEventListener('focusin', () => { paused.focus = true; syncPause(); });
    slider.addEventListener('focusout', () => { paused.focus = false; syncPause(); });
    slider.addEventListener('touchstart', () => { paused.touch = true; syncPause(); }, { passive: true });
    slider.addEventListener('touchend', () => {
      setTimeout(() => { paused.touch = false; syncPause(); }, 1800);
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      paused.hidden = true;
      syncPause();
      new IntersectionObserver((entries) => {
        paused.hidden = !entries[0].isIntersecting;
        syncPause();
      }, { threshold: 0.25 }).observe(slider);
    }

    restartProgress();
  })();

});
