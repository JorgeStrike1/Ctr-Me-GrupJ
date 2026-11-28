import { LangCode, GlossaryEntry, GuideModule, ActionItemData } from '../types';

export const LOGO_SRC = '/assets/aistudio/image_0b1c9d94.png';

export const RESOURCE_URLS = {
  privacy: 'https://www.facebook.com/privacy/center/',
  footprint: 'https://www.incibe.es/ciudadania/tematicas/identidad-digital',
  security: 'https://safety.google/',
  ai: 'https://www.aepd.es/areas-de-actuacion/inteligencia-artificial',
  nick1: 'https://privacycenter.instagram.com/',
  nick2: 'https://www.incibe.es/ciudadania/tematicas/identidad-digital',
  fullname1: 'https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos',
  email1: 'https://safety.google/',
  email2: 'https://www.incibe.es/ciudadania/tematicas/contrasenas-seguras',
  domain1: 'https://www.aepd.es/guias-y-herramientas/guias',
};

export interface LocaleBundle {
  ui: {
    back: string;
    menu: string;
    glossary: string;
    glossaryEasy: string;
    settings: string;
    login: string;
    register: string;
    logout: string;
    guestMode: string;
    myResults: string;
    footerTagline: string;
    privacyLink: string;
    teamLink: string;
    a11yFooterLink: string;
    tabHome: string;
    tabGuide: string;
    tabTests: string;
    tabHistory: string;
    tabSettings: string;
    skipToContent: string;
    close: string;
    themeToDark: string;
    themeToLight: string;
  };
  nav: {
    home: string;
    guide: string;
    info: string;
    shortInfo: string;
    tg: string;
    shortTg: string;
    te: string;
    shortTe: string;
    history: string;
  };
  home: {
    eyebrow: string;
    title: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    showcaseCaption: string;
    showcasePoints: string[];
    card1Tag: string;
    card1Desc: string;
    card1Link: string;
    card2Tag: string;
    card2Desc: string;
    card2Link: string;
    card3Tag: string;
    card3Desc: string;
    card3Link: string;
    trustStrip: string;
  };
  glossary: GlossaryEntry[];
  guide: {
    title: string;
    sub: string;
    chapterPrefix: string;
    playingPrefix: string;
    closePlayer: string;
    playBtn: string;
    pauseBtn: string;
    listenBtn: string;
    stopListenBtn: string;
    captionLiveLabel: string;
    ccBtn: string;
    transcriptBtn: string;
    keyTermsLabel: string;
    modules: GuideModule[];
  };
  info: {
    title: string;
    sub: string;
    catTag: string;
    glossarySectionTitle: string;
    glossarySectionSub: string;
    bannerTitle: string;
    bannerDesc: string;
    columns: Array<{
      id: string;
      num: string;
      title: string;
      items: Array<{ label: string; desc: string }>;
    }>;
  };
  tg: {
    title: string;
    sub: string;
    stepLabel: string;
    completedLabel: string;
    steps: [string, string, string];
    q1: string;
    q1Opts: Array<{ val: 'poco' | 'moderado' | 'mucho'; label: string }>;
    q2: string;
    q3: string;
    q3Opts: Array<{ val: 'si' | 'no'; label: string }>;
    q4: string;
    q4Opts: Array<{ val: 'nunca' | 'aveces' | 'frecuente'; label: string }>;
    q5: string;
    q5Opts: Array<{ val: 'si' | 'no'; label: string }>;
    q6: string;
    q6Opts: Array<{ val: 'nunca' | 'algunas' | 'siempre'; label: string }>;
    q7: string;
    q7Opts: Array<{ val: 'todas' | 'algunas' | 'ninguna'; label: string }>;
    reviewNote: string;
    validationAlertTitle: string;
    missingOptionMsg: string;
    prevBtn: string;
    nextBtn: string;
    finishBtn: string;
    sideTitle: string;
    side1Title: string;
    side1Desc: string;
    side2Title: string;
    side2Desc: string;
    side3Title: string;
    side3Desc: string;
    zkTitle: string;
    zkDesc: string;
  };
  te: {
    title: string;
    sub: string;
    block1Tag: string;
    block1Title: string;
    block2Tag: string;
    block2Title: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    optionalTag: string;
    agePlaceholder: string;
    surnameLabel: string;
    surnamePlaceholder: string;
    emailsLabel: string;
    emailsHint: string;
    emailsValidMsg: string;
    emailsRequired: string;
    nameRequired: string;
    surnameRequired: string;
    ageInvalid: string;
    domainInvalid: string;
    linePrefix: string;
    errNoAt: string;
    errNoUser: string;
    errNoDot: string;
    errInvalidFormat: string;
    nickLabel: string;
    nickHelpAria: string;
    nickTooltip: string;
    nickPlaceholder: string;
    domainLabel: string;
    domainPlaceholder: string;
    privacyNoteTitle: string;
    privacyNoteDesc: string;
    submitBtn: string;
  };
  results: {
    tgHeader: string;
    teHeader: string;
    savedNote: string;
    updatedNote: string;
    guestNote: string;
    good: string;
    improvable: string;
    poor: string;
    notExposed: string;
    exposed: string;
    riskLow: string;
    riskMod: string;
    riskHigh: string;
    indicatorsSafe: string;
    auditTransparencyTitle: string;
    auditTransparencyDesc: string;
    recHeading: string;
    recSubTG: string;
    recSubTE: string;
    stepsProgress: string;
    pointsGainBadge: string;
    pointsEarnedBadge: string;
    bonusAppliedNote: string;
    showDetail: string;
    hideDetail: string;
    continueAudit: string;
    consultGuide: string;
    viewHistory: string;
    repeatTest: string;
    repeatAudit: string;
    backHome: string;
    pwdTitle: string;
    pwdLocal: string;
    pwdPlaceholder: string;
    pwdDefault: string;
    pwdLow: string;
    pwdMed: string;
    pwdHigh: string;
    pwdRuleLen: string;
    pwdRuleCase: string;
    pwdRuleNum: string;
    pwdRuleSym: string;
    catPrivacy: string;
    catFootprint: string;
    catSecurity: string;
    catAI: string;
    advicePrivacyGood: string;
    advicePrivacyBad: string;
    adviceFootprintGood: string;
    adviceFootprintBad: string;
    adviceSecurityGood: string;
    adviceSecurityBad: string;
    adviceAIGood: string;
    adviceAIBad: string;
    findNick: string;
    findFullname: string;
    findEmail: string;
    findDomain: string;
    notProvided: string;
    nickExposedSummary: string;
    nickSafeSummary: string;
    nameSafeSummary: string;
    emailExposedSummary: string;
    emailSafeSummary: string;
    domainExposedSummary: string;
    domainSafeSummary: string;
    resolvedActionSummary: string;
  };
  actions: {
    habits: {
      privacy: ActionItemData;
      footprint: ActionItemData;
      security: ActionItemData;
      ai: ActionItemData;
    };
    audit: {
      nick: ActionItemData[];
      fullname: ActionItemData[];
      email: ActionItemData[];
      domain: ActionItemData[];
    };
  };
  history: {
    guestTitle: string;
    guestDesc: string;
    createAccountBtn: string;
    title: string;
    activeAccount: string;
    savedCountOne: string;
    savedCountMany: string;
    newEvalBtn: string;
    newAuditBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    firstEvalBtn: string;
    evoTitle: string;
    evoLatest: string;
    evoBest: string;
    evoDeltaUp: string;
    evoDeltaDown: string;
    evoDeltaSame: string;
    evoSingleNote: string;
    tableEval: string;
    tableScore: string;
    tableSteps: string;
    tableDate: string;
    tableActions: string;
    reopenBtn: string;
    deleteBtn: string;
    confirmDeleteBtn: string;
    confirmBtn: string;
    cancelBtn: string;
  };
  settings: {
    badge: string;
    title: string;
    appearanceTitle: string;
    lightMode: string;
    darkMode: string;
    fontSizeLabel: string;
    font100: string;
    font115: string;
    font130: string;
    highContrastTitle: string;
    highContrastDesc: string;
    reducedMotionTitle: string;
    reducedMotionDesc: string;
    ttsTitle: string;
    ttsListen: string;
    ttsStop: string;
    shortcutsTitle: string;
    shortcutsHowTo: string;
    shortcutsToggleLabel: string;
    doneBtn: string;
    shortcutsList: Array<{ keys: string[]; desc: string }>;
  };
  auth: {
    loginHeroTitle: string;
    loginHeroSub: string;
    regHeroTitle: string;
    regHeroSub: string;
    pillar1: string;
    pillar2: string;
    pillar3: string;
    loginTitle: string;
    loginSub: string;
    emailLabel: string;
    emailErr: string;
    emailRequired: string;
    passLabel: string;
    passRequired: string;
    passTooShortLogin: string;
    passTooShortReg: string;
    show: string;
    hide: string;
    enterBtn: string;
    continueGuest: string;
    noAccount: string;
    regTitle: string;
    regSub: string;
    createPassLabel: string;
    passHintDefault: string;
    passHintStrong: string;
    gdprCheckPrefix: string;
    gdprCheckLink: string;
    gdprRequired: string;
    registerBtn: string;
    hasAccount: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    mainHeading: string;
    mainIntro: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    motto: string;
    gdprTitle: string;
    gdprDesc1: string;
    gdprDesc2: string;
    rememberTitle: string;
    rememberDesc: string;
  };
  team: {
    eyebrow: string;
    title: string;
    roles: [string, string, string, string];
  };
  guestGuard: {
    badge: string;
    title: string;
    desc: string;
    loginBtn: string;
    discardBtn: string;
    stayBtn: string;
  };
  glossaryModal: {
    badge: string;
    title: string;
    searchPlaceholder: string;
    exampleLabel: string;
    listenTerm: string;
    emptySearch: string;
  };
  toasts: {
    langUpdated: string;
    darkOn: string;
    lightOn: string;
    contrastOn: string;
    contrastOff: string;
    motionOn: string;
    motionOff: string;
    speechStart: string;
    speechStop: string;
    speechUnavailable: string;
    loggedInAs: string;
    loggedOut: string;
    recordDeleted: string;
    guestCleared: string;
    checkForm: string;
  };
}

export const CONTENT: Record<LangCode, LocaleBundle> = {
  ES: {
    ui: {
      back: 'Atrás',
      menu: 'Menú',
      glossary: 'Glosario',
      glossaryEasy: 'Glosario Fácil',
      settings: 'Ajustes',
      login: 'Iniciar sesión',
      register: 'Registrarse',
      logout: 'Cerrar sesión',
      guestMode: 'Modo invitado',
      myResults: 'Mis resultados',
      footerTagline: 'Tu identidad digital, bajo tu control',
      privacyLink: 'Protección de datos',
      teamLink: 'Equipo',
      a11yFooterLink: 'Accesibilidad y Atajos',
      tabHome: 'Inicio',
      tabGuide: 'Guía',
      tabTests: 'Tests',
      tabHistory: 'Historial',
      tabSettings: 'Ajustes',
      skipToContent: 'Saltar al contenido principal',
      close: 'Cerrar',
      themeToDark: 'Cambiar a modo oscuro',
      themeToLight: 'Cambiar a modo claro',
    },
    nav: {
      home: 'Inicio',
      guide: 'Guía Digital',
      info: 'Información y Riesgos',
      shortInfo: 'Información',
      tg: 'Evaluación de hábitos',
      shortTg: 'Diagnóstico',
      te: 'Auditoría de datos',
      shortTe: 'Escáner',
      history: 'Historial',
    },
    home: {
      eyebrow: 'Tu identidad digital, bajo tu control',
      title: 'Entiende y protege tu rastro en internet.',
      sub: 'Sin complicaciones. Conoce tu huella digital, descubre tus riesgos y aprende a proteger lo que compartes.',
      ctaPrimary: 'Evaluación de hábitos',
      ctaSecondary: 'Auditoría de datos',
      showcaseCaption: 'Diagnóstico en lectura fácil y 100% privado',
      showcasePoints: [
        'Comprobación instantánea sin registro obligatorio',
        'Pasos prácticos con puntuación en tiempo real',
        'Compatible con alto contraste y lectura por voz',
      ],
      card1Tag: '01 · Guía Digital',
      card1Desc: 'Cuatro videopíldoras para cuidarte en internet con subtítulos, transcripción y glosario fácil.',
      card1Link: 'Explorar la guía',
      card2Tag: '02 · Información y Riesgos',
      card2Desc: 'Entiende qué revela tu identidad digital y consulta términos técnicos explicados de forma sencilla.',
      card2Link: 'Consultar información',
      card3Tag: '03 · Tu privacidad importa',
      card3Desc: 'Descubre cómo tratamos tus datos obtenidos de los test. Tú decides si guardar los resultados. No compartimos nada con terceros.',
      card3Link: 'Sobre protección de datos',
      trustStrip: 'Empieza sin iniciar sesión · Aprende a tu ritmo · Información en lectura fácil · Atajos de teclado (?)',
    },
    glossary: [
      {
        key: 'huella_digital',
        term: 'Huella digital',
        plain: 'Es el rastro de información que dejas cuando usas internet: las fotos que subes, los comentarios que escribes y las páginas que visitas.',
        example: 'Si buscas tu nombre en Google y aparece un comentario antiguo en un foro, eso forma parte de tu huella digital.',
      },
      {
        key: 'huella_pasiva',
        term: 'Huella pasiva',
        plain: 'Son los datos que las páginas web y aplicaciones recogen sobre ti automáticamente sin que tú los escribas, como tu ubicación aproximada o el tipo de móvil que usas.',
        example: 'Cuando aceptas cookies sin configurarlas, las webs guardan qué páginas miras para mostrarte anuncios.',
      },
      {
        key: '2fa',
        term: '2FA (Doble factor de autenticación)',
        plain: 'Es una segunda cerradura para tus cuentas. Además de tu contraseña, te pide un código temporal que llega solo a tu teléfono.',
        example: 'Aunque alguien descubra tu contraseña, no podrá entrar en tu correo sin el código de 6 dígitos de tu móvil.',
      },
      {
        key: 'whois',
        term: 'WHOIS (Registro público de dominios)',
        plain: 'Es una guía pública en internet donde cualquiera puede consultar quién ha registrado una página web (nombre, correo o teléfono) si no se activa la privacidad.',
        example: 'Si compras "minombre.es" y no activas la privacidad WHOIS, tu correo personal puede quedar visible.',
      },
      {
        key: 'ia_generativa',
        term: 'IA Generativa',
        plain: 'Son programas de inteligencia artificial capaces de escribir textos, crear imágenes o imitar voces a partir de las instrucciones que les das.',
        example: 'Herramientas como ChatGPT o generadores de imágenes pueden guardar lo que escribes si no desactivas el historial.',
      },
      {
        key: 'anonimizar',
        term: 'Anonimizar datos',
        plain: 'Consiste en borrar o cambiar nombres reales, DNI, teléfonos o direcciones de un texto antes de compartirlo para que nadie sepa de quién se trata.',
        example: 'Escribir "Cliente A" en lugar de "María Gómez, DNI 12345678Z" antes de pedir un resumen a una IA.',
      },
      {
        key: 'phishing',
        term: 'Phishing (Suplantación)',
        plain: 'Es un engaño por correo, SMS o mensaje en el que alguien se hace pasar por tu banco o una empresa conocida para robar tus claves.',
        example: 'Un SMS falso que dice "Tu paquete está retenido, pulsa aquí y pon tu tarjeta".',
      },
      {
        key: 'rgpd',
        term: 'RGPD (Protección de Datos)',
        plain: 'Es la ley europea que protege tu intimidad y te da derecho a saber quién tiene tus datos, corregirlos o pedir que los borren.',
        example: 'Puedes pedir a una tienda online que elimine tu cuenta y tus datos personales cuando ya no la uses.',
      },
    ],
    guide: {
      title: 'Guía Digital',
      sub: 'Aprende a protegerte, paso a paso. Todos los vídeos incluyen subtítulos, transcripción y términos en lectura fácil.',
      chapterPrefix: 'Guía Digital · Capítulo',
      playingPrefix: 'Reproduciendo Capítulo',
      closePlayer: 'Cerrar reproductor',
      playBtn: 'Reproducir píldora',
      pauseBtn: 'Pausar vídeo',
      listenBtn: 'Escuchar narración',
      stopListenBtn: 'Detener narración',
      captionLiveLabel: 'Subtítulos en tiempo real',
      ccBtn: 'Subtítulos (CC)',
      transcriptBtn: 'Transcripción de texto',
      keyTermsLabel: 'Términos clave en lectura fácil:',
      modules: [
        {
          id: 1,
          chapter: '01',
          title: '1. Identidad y huella digital',
          duration: '01:45',
          summary: 'Lo que publicas y lo que internet recuerda de ti.',
          terms: ['huella_digital', 'huella_pasiva'],
          captions: [
            '[00:00] Cada registro, comentario o foto crea una huella permanente en internet.',
            '[00:35] Distinguimos entre datos activos (publicaciones) y huella pasiva (rastreo).',
            '[01:15] Busca tu nombre entre comillas en un navegador para comprobar tu visibilidad.',
          ],
          transcript: 'Tu identidad digital reúne tanto lo que compartes de forma consciente como los rastros de huella pasiva que dejan tus conexiones. Revisa periódicamente qué información aparece asociada a tu nombre y elimina perfiles antiguos.',
        },
        {
          id: 2,
          chapter: '02',
          title: '2. Riesgos de la IA Generativa',
          duration: '02:10',
          summary: 'Reconoce los contenidos falsos y protege tus datos personales.',
          terms: ['ia_generativa', 'anonimizar'],
          captions: [
            '[00:00] Nunca pegues contraseñas, DNI ni documentos privados en chats de IA.',
            '[00:45] Desactiva en configuración el uso de tu historial para entrenar modelos.',
            '[01:30] Verifica siempre la fuente de audios o vídeos antes de reenviarlos.',
          ],
          transcript: 'Las herramientas de IA generativa pueden almacenar tus consultas. Anonimiza siempre cualquier dato personal antes de procesarlo y contrasta audios o vídeos sospechosos antes de compartirlos.',
        },
        {
          id: 3,
          chapter: '03',
          title: '3. Contraseñas y doble factor (2FA)',
          duration: '01:55',
          summary: 'Añade una segunda barrera de seguridad a tus cuentas.',
          terms: ['2fa', 'phishing'],
          captions: [
            '[00:00] Reutilizar una contraseña pone en riesgo todas tus demás cuentas.',
            '[00:50] Utiliza claves únicas de al menos 12 caracteres con letras, números y símbolos.',
            '[01:25] Activa la verificación en dos pasos (2FA) en tu correo y banca.',
          ],
          transcript: 'Una contraseña filtrada en un servicio secundario permite acceder a otras cuentas si repites claves. Combina contraseñas largas y únicas con el doble factor de autenticación (2FA) y desconfía de mensajes de phishing.',
        },
        {
          id: 4,
          chapter: '04',
          title: '4. Privacidad en redes sociales',
          duration: '02:00',
          summary: 'Decide quién puede ver lo que compartes cada día.',
          terms: ['huella_digital', 'rgpd'],
          captions: [
            '[00:00] Configura tus perfiles sociales como privados para limitar el acceso.',
            '[00:40] Activa la aprobación manual de etiquetas en fotografías.',
            '[01:20] Revoca los permisos de aplicaciones de terceros que ya no uses.',
          ],
          transcript: 'Revisa los ajustes de visibilidad de tus redes sociales para que solo tus contactos aprobados accedan a tus publicaciones, controla quién puede etiquetarte y ejerce tus derechos RGPD para borrar cuentas antiguas.',
        },
      ],
    },
    info: {
      title: 'Información y Riesgos',
      sub: 'Tu identidad digital es el conjunto de datos que habla de ti en internet. Aprende a cuidarla.',
      catTag: 'Categoría',
      glossarySectionTitle: 'Glosario rápido en Lectura Fácil',
      glossarySectionSub: 'Pulsa sobre cualquier término técnico para escuchar o leer su explicación sencilla.',
      bannerTitle: 'Convierte la información en acción',
      bannerDesc: 'Realiza la Evaluación de hábitos para conocer tu nivel actual y encontrar tu próximo paso.',
      columns: [
        {
          id: 'personal',
          num: '01',
          title: 'Información personal',
          items: [
            { label: 'Nombre y apellidos', desc: 'Pueden ayudar a localizarte o suplantar tu identidad si aparecen en directorios abiertos.' },
            { label: 'Nombre del dominio web', desc: 'Puede relacionar una web con tu identidad real si no tiene privacidad WHOIS activa.' },
            { label: 'Correos y mensajería', desc: 'No publiques tu correo ni tu teléfono sin necesidad; comparte solo los datos imprescindibles.' },
          ],
        },
        {
          id: 'social',
          num: '02',
          title: 'Información social',
          items: [
            { label: 'Perfiles y contactos', desc: 'Revisa quién puede ver tus publicaciones y lista de conexiones en cada plataforma.' },
            { label: 'Fotos y etiquetas', desc: 'Pide permiso antes de compartir fotos de otras personas y activa la aprobación de etiquetas.' },
            { label: 'Publicaciones antiguas', desc: 'Pueden revelar información personal o laboral que ya no deseas mostrar públicamente.' },
          ],
        },
        {
          id: 'habits',
          num: '03',
          title: 'Hábitos y comportamientos',
          items: [
            { label: 'Ubicación y rutinas', desc: 'No compartas dónde estás en tiempo real ni publiques horarios habituales de desplazamiento.' },
            { label: 'Contraseñas y 2FA', desc: 'Configura tus perfiles como privados, usa una clave distinta por cuenta y activa el doble factor.' },
            { label: 'Inteligencia artificial', desc: 'No introduzcas datos personales sin anonimizar en herramientas de IA y revisa permisos.' },
          ],
        },
      ],
    },
    tg: {
      title: 'Evaluación de hábitos',
      sub: 'Conoce tus hábitos digitales. No necesitas indicar tu nombre ni tu correo.',
      stepLabel: 'Paso {step} de 3',
      completedLabel: '{pct}% completado',
      steps: ['1. Social', '2. IA', '3. Personal'],
      q1: '¿Con qué frecuencia utilizas las redes sociales? *',
      q1Opts: [
        { val: 'poco', label: 'Menos de 30 min/día' },
        { val: 'moderado', label: 'Entre 1 y 2 horas/día' },
        { val: 'mucho', label: 'Más de 3 horas/día' },
      ],
      q2: '¿Cuántas publicaciones visibles tienes aproximadamente? *',
      q3: '¿Tienes tus perfiles principales configurados como privados? *',
      q3Opts: [
        { val: 'si', label: 'Sí, solo contactos aprobados' },
        { val: 'no', label: 'No, son perfiles públicos' },
      ],
      q4: '¿Introduces datos personales o documentos privados en herramientas de IA? *',
      q4Opts: [
        { val: 'nunca', label: 'Nunca introduzco información personal o confidencial' },
        { val: 'aveces', label: 'Ocasionalmente subo textos sin anonimizar' },
        { val: 'frecuente', label: 'Frecuentemente comparto documentos o datos reales' },
      ],
      q5: '¿Verificas la autenticidad de imágenes, audios o noticias generadas por IA? *',
      q5Opts: [
        { val: 'si', label: 'Sí, contrasto siempre la fuente' },
        { val: 'no', label: 'No suelo comprobar su origen' },
      ],
      q6: '¿Reutilizas la misma contraseña en distintos servicios? *',
      q6Opts: [
        { val: 'nunca', label: 'Utilizo una contraseña única y larga para cada cuenta' },
        { val: 'algunas', label: 'Repito contraseña en cuentas secundarias' },
        { val: 'siempre', label: 'Uso la misma contraseña en la mayoría de servicios' },
      ],
      q7: '¿Tienes activada la verificación en dos pasos (2FA)? *',
      q7Opts: [
        { val: 'todas', label: 'Activada en correo principal, banca y redes' },
        { val: 'algunas', label: 'Solo en banca online' },
        { val: 'ninguna', label: 'Desactivada actualmente' },
      ],
      reviewNote: 'Puedes revisar tus respuestas antes de enviar.',
      validationAlertTitle: 'Responde las preguntas obligatorias antes de continuar:',
      missingOptionMsg: 'Debes seleccionar una opción para responder.',
      prevBtn: 'Anterior',
      nextBtn: 'Siguiente',
      finishBtn: 'Finalizar evaluación',
      sideTitle: 'Tu punto de partida',
      side1Title: '01 · Social',
      side1Desc: 'Lo que compartes y quién puede verlo.',
      side2Title: '02 · IA',
      side2Desc: 'Cómo utilizas la inteligencia artificial.',
      side3Title: '03 · Personal',
      side3Desc: 'Cómo proteges tu privacidad y tus cuentas.',
      zkTitle: 'Privacidad Zero-Knowledge',
      zkDesc: 'A menos que hayas iniciado sesión, no almacenamos ni vendemos los datos que introduces en la evaluación.',
    },
    te: {
      title: 'Auditoría de datos',
      sub: 'Revisa tu exposición digital. Los campos marcados con * son obligatorios.',
      block1Tag: 'Bloque 01',
      block1Title: '01 · Personal',
      block2Tag: 'Bloque 02',
      block2Title: '02 · Social',
      nameLabel: 'Nombre',
      namePlaceholder: 'Introduce tu nombre',
      ageLabel: 'Edad',
      optionalTag: '(opcional)',
      agePlaceholder: 'Edad (14-120)',
      surnameLabel: 'Apellidos',
      surnamePlaceholder: 'Introduce tus apellidos',
      emailsLabel: 'Correos electrónicos',
      emailsHint: 'Un correo por línea',
      emailsValidMsg: '{n} correo(s) electrónico(s) con formato válido.',
      emailsRequired: 'Introduce al menos un correo electrónico para analizar.',
      nameRequired: 'El nombre es obligatorio.',
      surnameRequired: 'Los apellidos son obligatorios.',
      ageInvalid: 'Introduce una edad válida entre 14 y 120 años.',
      domainInvalid: 'Introduce un dominio válido sin espacios (ej. ejemplo.com).',
      linePrefix: 'Línea',
      errNoAt: 'Falta el símbolo "@".',
      errNoUser: 'Falta el nombre de usuario antes de "@".',
      errNoDot: 'Falta la extensión del dominio (ej. .com o .es).',
      errInvalidFormat: 'El formato del dominio no es válido.',
      nickLabel: 'Nick o alias',
      nickHelpAria: 'Explicación sobre qué es el nick o alias',
      nickTooltip: 'El nick o alias es el nombre de usuario público que empleas en redes sociales, foros o plataformas digitales.',
      nickPlaceholder: 'Ej.: mi_alias',
      domainLabel: 'Nombre del dominio',
      domainPlaceholder: 'Ej.: ejemplo.com',
      privacyNoteTitle: 'Comparte solo los datos que quieras comprobar.',
      privacyNoteDesc: 'No introduzcas contraseñas ni información de terceras personas. Los datos se analizan al instante y no se venden.',
      submitBtn: 'Analizar exposición',
    },
    results: {
      tgHeader: 'Resultado de Evaluación de hábitos',
      teHeader: 'Tu exposición digital',
      savedNote: 'Guardado automáticamente en tu Historial.',
      updatedNote: 'Progreso actualizado en tu Historial.',
      guestNote: 'Resultado temporal de sesión. Inicia sesión si deseas conservar tu historial.',
      good: 'Buena',
      improvable: 'Mejorable',
      poor: 'Mediocre',
      notExposed: 'NO expuesto',
      exposed: 'Expuesto',
      riskLow: 'Riesgo Bajo',
      riskMod: 'Riesgo Moderado',
      riskHigh: 'Riesgo Alto',
      indicatorsSafe: '{safe} de {total} indicadores sin exposición',
      auditTransparencyTitle: 'Aviso de transparencia: auditoría local educativa (Zero-Knowledge)',
      auditTransparencyDesc: 'Este escáner realiza una evaluación educativa 100 % local en tu navegador sobre la exposición potencial de los indicadores introducidos. No envía tus datos a servidores externos ni consulta bases de datos de filtraciones en vivo, por lo que un resultado favorable no sustituye la verificación directa en servicios oficiales.',
      recHeading: 'Acciones recomendadas',
      recSubTG: 'Marca los pasos que completes para subir tu puntuación en tiempo real y despliega "Profundizar" para ver guías y tutoriales.',
      recSubTE: 'Marca cada paso completado para aumentar tu puntuación al instante y despliega "Profundizar" para acceder a guías detalladas.',
      stepsProgress: '{done} de {total} pasos completados',
      pointsGainBadge: '+{pts} pts',
      pointsEarnedBadge: '+{pts} pts conseguidos',
      bonusAppliedNote: '+{pts} pts sumados por pasos completados',
      showDetail: 'Profundizar',
      hideDetail: 'Ocultar detalle',
      continueAudit: 'Continuar con Auditoría de datos',
      consultGuide: 'Consultar Guía Digital',
      viewHistory: 'Ver Historial',
      repeatTest: 'Repetir evaluación',
      repeatAudit: 'Repetir auditoría',
      backHome: 'Volver al inicio',
      pwdTitle: 'Comprobador interactivo de contraseña segura',
      pwdLocal: 'Procesamiento local',
      pwdPlaceholder: 'Escribe una contraseña de prueba (+12 caracteres, mayúsculas, números y símbolos)',
      pwdDefault: 'Introduce una clave de ejemplo para comprobar su nivel de robustez al instante.',
      pwdLow: 'Nivel bajo: amplía la longitud a un mínimo de 12 caracteres.',
      pwdMed: 'Nivel medio: combina mayúsculas, minúsculas, números y símbolos.',
      pwdHigh: 'Nivel óptimo: contraseña robusta adecuada para cuentas críticas.',
      pwdRuleLen: '12+ caracteres',
      pwdRuleCase: 'Mayús. y minús.',
      pwdRuleNum: 'Números',
      pwdRuleSym: 'Símbolos',
      catPrivacy: 'Privacidad',
      catFootprint: 'Huella digital',
      catSecurity: 'Seguridad de la cuenta',
      catAI: 'Uso de la IA',
      advicePrivacyGood: 'Mantén tus perfiles y permisos revisados.',
      advicePrivacyBad: 'Configura tus perfiles sociales como privados.',
      adviceFootprintGood: 'Mantiene un volumen de publicaciones controlado.',
      adviceFootprintBad: 'Revisa y archiva las publicaciones antiguas.',
      adviceSecurityGood: 'Claves únicas y doble verificación (2FA) activas.',
      adviceSecurityBad: 'Activa la verificación en dos pasos (2FA).',
      adviceAIGood: 'No compartas información sensible.',
      adviceAIBad: 'Anonimiza tus datos antes de consultar herramientas de IA.',
      findNick: 'Nick o alias',
      findFullname: 'Nombre y apellidos',
      findEmail: 'Correo electrónico',
      findDomain: 'Nombre del dominio',
      notProvided: 'No indicado',
      nickExposedSummary: 'Revisa la visibilidad de tus perfiles asociados a este alias.',
      nickSafeSummary: 'Sin exposición pública detectada para este alias.',
      nameSafeSummary: 'Sin exposición crítica detectada en directorios públicos.',
      emailExposedSummary: 'Detectado en una filtración externa antigua; refuerza tus credenciales.',
      emailSafeSummary: 'Mantén activada la doble verificación en tu cuenta de correo.',
      domainExposedSummary: 'Evita publicar datos de contacto personales en el WHOIS de {domain}.',
      domainSafeSummary: 'Sin dominios web expuestos.',
      resolvedActionSummary: 'Todas las acciones recomendadas han sido completadas.',
    },
    actions: {
      habits: {
        privacy: {
          title: 'Configura tus perfiles sociales en modo privado',
          summary: 'Limita quién puede ver tus publicaciones, lista de seguidores y datos de contacto.',
          detail: 'Accede a Configuración > Privacidad en cada red social, activa el modo privado y desactiva la opción de que los motores de búsqueda externos indexen tu perfil.',
          resourceLabel: 'Centro de Privacidad de Meta (perfiles y visibilidad)',
          resourceType: 'guide',
        },
        footprint: {
          title: 'Revisa y archiva publicaciones antiguas',
          summary: 'Reduce tu exposición histórica eliminando o archivando contenido antiguo visible.',
          detail: 'Utiliza el registro de actividad de tus redes sociales para archivar publicaciones de años anteriores y activa la revisión manual antes de que te etiqueten en fotografías.',
          resourceLabel: 'Guía oficial sobre huella digital (INCIBE)',
          resourceType: 'guide',
        },
        security: {
          title: 'Activa el doble factor (2FA) y contraseñas únicas',
          summary: 'Añade una segunda barrera de verificación en tu correo principal y cuentas críticas.',
          detail: 'No reutilices la misma contraseña entre servicios. Crea frases contraseña de al menos 12 caracteres y vincula una aplicación autenticadora (2FA) en lugar de depender solo de SMS.',
          resourceLabel: 'Centro de Seguridad de Google (2FA y cuentas)',
          resourceType: 'guide',
        },
        ai: {
          title: 'Anonimiza información sensible antes de usar IA',
          summary: 'Evita introducir nombres reales, DNI, direcciones o documentos privados en chats de IA.',
          detail: 'Sustituye cualquier dato identificativo por etiquetas genéricas antes de realizar consultas y desactiva en los ajustes de privacidad el uso de tu historial para entrenar modelos.',
          resourceLabel: 'Guía de privacidad e IA (AEPD)',
          resourceType: 'guide',
        },
      },
      audit: {
        nick: [
          {
            title: 'Restringe la visibilidad de tu alias en perfiles públicos',
            summary: 'Evita que tu identificador habitual permita cruzar cuentas entre foros y redes.',
            detail: 'Revisa los ajustes de privacidad de las plataformas donde usas este alias y cambia el identificador en aquellas cuentas donde no desees vinculación pública.',
            resourceLabel: 'Centro de Privacidad de Meta e Instagram',
            resourceType: 'guide',
          },
          {
            title: 'Desvincula tu perfil de buscadores externos',
            summary: 'Impide que tu perfil aparezca directamente al buscar tu alias en Google o Bing.',
            detail: 'Desactiva la indexación en buscadores desde la configuración de privacidad de cada plataforma y solicita la retirada de enlaces obsoletos si cerraste la cuenta.',
            resourceLabel: 'Guía oficial sobre huella digital (INCIBE)',
            resourceType: 'guide',
          },
        ],
        fullname: [
          {
            title: 'Realiza búsquedas periódicas de tu nombre completo',
            summary: 'Supervisa qué directorios, boletines o perfiles muestran tu nombre real.',
            detail: 'Busca tu nombre y apellidos entre comillas en una ventana privada para detectar publicaciones indexadas y ejercer tu derecho de supresión (RGPD) si corresponde.',
            resourceLabel: 'Guía sobre derechos digitales (AEPD)',
            resourceType: 'guide',
          },
        ],
        email: [
          {
            title: 'Renueva la contraseña del correo afectado (+12 caracteres)',
            summary: 'Evita el acceso por relleno de credenciales si tu correo apareció en brechas.',
            detail: 'Cambia inmediatamente la clave del correo electrónico y de cualquier servicio donde hayas usado esa misma combinación, empleando una contraseña única y robusta.',
            resourceLabel: 'Protección de cuentas en Google Safety Center',
            resourceType: 'guide',
          },
          {
            title: 'Activa la verificación en dos pasos (2FA) en tu correo',
            summary: 'Protege la cuenta principal que sirve para recuperar el resto de tus servicios.',
            detail: 'Habilita la autenticación en dos pasos mediante app autenticadora o llave de seguridad para bloquear accesos no autorizados.',
            resourceLabel: 'Guía de contraseñas y 2FA (INCIBE)',
            resourceType: 'guide',
          },
        ],
        domain: [
          {
            title: 'Habilita la protección de privacidad WHOIS en tu dominio',
            summary: 'Oculta tu correo, teléfono y dirección en los registros públicos del dominio.',
            detail: 'Accede al panel de control de tu registrador de dominios y activa la privacidad WHOIS/RDAP para sustituir tus datos personales por los del agente registrador.',
            resourceLabel: 'Guías oficiales de protección de datos (AEPD)',
            resourceType: 'guide',
          },
        ],
      },
    },
    history: {
      guestTitle: 'Historial de Evaluaciones',
      guestDesc: 'Inicia sesión con tu cuenta para guardar automáticamente tus evaluaciones, seguir tu evolución y completar pasos de mejora en cualquier momento.',
      createAccountBtn: 'Crear cuenta',
      title: 'Historial y Seguimiento de Progreso',
      activeAccount: 'Cuenta activa:',
      savedCountOne: 'evaluación guardada',
      savedCountMany: 'evaluaciones guardadas',
      newEvalBtn: 'Nueva evaluación',
      newAuditBtn: 'Nueva auditoría',
      emptyTitle: 'Aún no tienes evaluaciones registradas',
      emptyDesc: 'Al completar una Evaluación de hábitos o una Auditoría de datos con tu sesión iniciada, el resultado aparecerá aquí automáticamente.',
      firstEvalBtn: 'Realizar primera evaluación',
      evoTitle: 'Evolución de tu puntuación',
      evoLatest: 'Última puntuación',
      evoBest: 'Mejor marca',
      evoDeltaUp: '+{delta} pts respecto a la anterior',
      evoDeltaDown: '{delta} pts respecto a la anterior',
      evoDeltaSame: 'Sin variación respecto a la anterior',
      evoSingleNote: 'Realiza una segunda evaluación para visualizar la comparativa de evolución.',
      tableEval: 'Evaluación realizada',
      tableScore: 'Puntuación',
      tableSteps: 'Mejoras',
      tableDate: 'Fecha',
      tableActions: 'Acciones',
      reopenBtn: 'Ver y mejorar',
      deleteBtn: 'Eliminar',
      confirmDeleteBtn: '¿Confirmar borrado?',
      confirmBtn: 'Confirmar',
      cancelBtn: 'Cancelar',
    },
    settings: {
      badge: 'WCAG 2.1 AA / AAA · Personalización',
      title: 'Accesibilidad, Ajustes y Atajos',
      appearanceTitle: 'Apariencia y Tema visual',
      lightMode: 'Modo Claro',
      darkMode: 'Modo Oscuro',
      fontSizeLabel: 'Tamaño de texto',
      font100: '100% Estándar',
      font115: '115% Grande',
      font130: '130% Muy grande',
      highContrastTitle: 'Alto contraste AAA',
      highContrastDesc: 'Bordes y texto de máxima visibilidad',
      reducedMotionTitle: 'Reducir movimiento',
      reducedMotionDesc: 'Sin animaciones ni confeti móvil',
      ttsTitle: 'Lectura en voz alta de la pantalla',
      ttsListen: 'Escuchar pantalla',
      ttsStop: 'Detener lectura',
      shortcutsTitle: 'Atajos de teclado y cómo funcionan',
      shortcutsHowTo: 'Pulsa la combinación indicada desde cualquier pantalla (no se activan mientras escribes dentro de un formulario). En Windows/Linux usa Alt; en macOS usa Option (⌥).',
      shortcutsToggleLabel: 'Activar atajos de teclado globales',
      doneBtn: 'Listo',
      shortcutsList: [
        { keys: ['Alt', '1'], desc: 'Ir a la pantalla de Inicio' },
        { keys: ['Alt', '2'], desc: 'Abrir la Guía Digital (videopíldoras)' },
        { keys: ['Alt', '3'], desc: 'Abrir Información y Riesgos' },
        { keys: ['Alt', '4'], desc: 'Iniciar Evaluación de hábitos' },
        { keys: ['Alt', '5'], desc: 'Iniciar Auditoría de datos' },
        { keys: ['Alt', '6'], desc: 'Consultar Historial y evolución' },
        { keys: ['Alt', 'G'], desc: 'Abrir Glosario de Lectura Fácil' },
        { keys: ['Alt', 'D'], desc: 'Alternar entre Modo Oscuro y Modo Claro' },
        { keys: ['Alt', 'C'], desc: 'Activar o desactivar Alto Contraste AAA' },
        { keys: ['Alt', 'L'], desc: 'Leer en voz alta la pantalla actual (Alt + S detiene)' },
        { keys: ['Alt', 'A'], desc: 'Abrir este panel de Ajustes y Atajos' },
        { keys: ['Alt', 'B'], desc: 'Volver a la pantalla anterior' },
        { keys: ['?'], desc: 'Mostrar rápidamente esta guía de atajos' },
        { keys: ['Esc'], desc: 'Cerrar ventanas emergentes, glosario o menú' },
      ],
    },
    auth: {
      loginHeroTitle: 'Vuelve a tomar el control de tu identidad digital.',
      loginHeroSub: 'Aprende, revisa tus hábitos y entiende los riesgos de lo que compartes en internet.',
      regHeroTitle: 'Da el primer paso hacia una vida digital más segura.',
      regHeroSub: 'Guarda tu historial de evaluaciones y haz seguimiento de tus mejoras de privacidad.',
      pillar1: 'Conoce tu huella digital',
      pillar2: 'Aprende con la Guía Digital',
      pillar3: 'Protege tus cuentas',
      loginTitle: 'Iniciar sesión',
      loginSub: 'Accede para guardar automáticamente tu historial de evaluaciones.',
      emailLabel: 'Correo electrónico',
      emailErr: 'Introduce un correo electrónico con formato válido (ej. nombre@dominio.com).',
      emailRequired: 'El correo electrónico es obligatorio.',
      passLabel: 'Contraseña',
      passRequired: 'Introduce tu contraseña para continuar.',
      passTooShortLogin: 'La contraseña debe tener al menos 6 caracteres.',
      passTooShortReg: 'La contraseña debe tener al menos 12 caracteres para ser segura.',
      show: 'Mostrar',
      hide: 'Ocultar',
      enterBtn: 'Entrar',
      continueGuest: 'Continuar sin iniciar sesión',
      noAccount: '¿No tienes cuenta? Registrarse',
      regTitle: 'Crear una cuenta',
      regSub: 'Únete a Ctrl+Me. Los campos marcados con * son obligatorios.',
      createPassLabel: 'Crea una contraseña',
      passHintDefault: 'Usa al menos 12 caracteres con letras, números y símbolos.',
      passHintStrong: 'Longitud segura alcanzada (+12 caracteres).',
      gdprCheckPrefix: 'He leído la información sobre',
      gdprCheckLink: 'protección de datos',
      gdprRequired: 'Debes aceptar la información sobre protección de datos para registrarte.',
      registerBtn: 'Registrarme',
      hasAccount: '¿Ya tienes cuenta? Iniciar sesión',
    },
    privacy: {
      eyebrow: 'Información en lectura fácil · Reglamento General de Protección de Datos (RGPD)',
      title: 'Sobre protección de datos',
      mainHeading: 'Tus datos son tuyos',
      mainIntro: 'Los datos que escribes en las evaluaciones se usan solo para realizar la comprobación y mostrarte el resultado.',
      p1Title: '1. No los almacenamos sin tu permiso',
      p1Desc: 'Los datos del test solo se guardan en tu historial local si tienes una sesión iniciada. Sin cuenta, cuando termina la comprobación, no conservamos esa información.',
      p2Title: '2. No los vendemos',
      p2Desc: 'No vendemos los datos de las evaluaciones a empresas ni los usamos para enviarte publicidad.',
      p3Title: '3. Tú decides qué compartir',
      p3Desc: 'Puedes usar todas las evaluaciones sin crear una cuenta. No introduzcas contraseñas ni datos de otras personas.',
      motto: 'Comparte lo mínimo. Protege lo importante.',
      gdprTitle: 'El RGPD te protege',
      gdprDesc1: 'Tienes derecho a saber para qué se usan tus datos y a recibir información clara y comprensible.',
      gdprDesc2: 'Cuando una entidad guarda datos personales, puedes pedir acceso, corregirlos o solicitar su eliminación en cualquier momento.',
      rememberTitle: 'Recuerda',
      rememberDesc: 'Esta explicación se refiere a los datos analizados en los tests. Crear una cuenta requiere un tratamiento local del correo electrónico para vincular tu historial.',
    },
    team: {
      eyebrow: 'Grupo J · Grado en Ingeniería Informática (URJC)',
      title: 'Equipo Ctrl+Me',
      roles: [
        'Arquitectura de Información',
        'Investigación de Usuarios',
        'Diseño de Interacción y Accesibilidad',
        'Desarrollo Frontend',
      ],
    },
    guestGuard: {
      badge: 'Modo Invitado',
      title: '¿Deseas descartar los resultados temporales?',
      desc: 'Al navegar sin cuenta iniciada, los datos analizados en esta sesión se eliminan al salir para proteger tu privacidad.',
      loginBtn: 'Iniciar sesión para guardar próximos tests',
      discardBtn: 'Salir y limpiar resultados',
      stayBtn: 'Permanecer en resultados',
    },
    glossaryModal: {
      badge: 'Accesibilidad Cognitiva · Lectura Fácil',
      title: 'Glosario de Términos Digitales',
      searchPlaceholder: 'Buscar término (ej. WHOIS, 2FA, huella pasiva...)',
      exampleLabel: 'Ejemplo práctico:',
      listenTerm: 'Escuchar definición',
      emptySearch: 'No se encontraron términos con esa búsqueda.',
    },
    toasts: {
      langUpdated: 'Idioma actualizado a',
      darkOn: 'Modo oscuro activado.',
      lightOn: 'Modo claro activado.',
      contrastOn: 'Modo Alto Contraste AAA activado.',
      contrastOff: 'Contraste estándar restaurado.',
      motionOn: 'Animaciones reducidas.',
      motionOff: 'Animaciones activadas.',
      speechStart: 'Reproduciendo lectura en voz alta.',
      speechStop: 'Lectura detenida.',
      speechUnavailable: 'La síntesis de voz no está disponible en este navegador.',
      loggedInAs: 'Sesión iniciada como',
      loggedOut: 'Has cerrado sesión correctamente.',
      recordDeleted: 'Registro eliminado del historial.',
      guestCleared: 'Resultados temporales eliminados.',
      checkForm: 'Revisa los campos obligatorios y corrige los correos marcados.',
    },
  },

  EN: {
    ui: {
      back: 'Back',
      menu: 'Menu',
      glossary: 'Glossary',
      glossaryEasy: 'Easy Glossary',
      settings: 'Settings',
      login: 'Sign in',
      register: 'Sign up',
      logout: 'Sign out',
      guestMode: 'Guest mode',
      myResults: 'My results',
      footerTagline: 'Your digital identity, under your control',
      privacyLink: 'Data protection',
      teamLink: 'Team',
      a11yFooterLink: 'Accessibility & Shortcuts',
      tabHome: 'Home',
      tabGuide: 'Guide',
      tabTests: 'Tests',
      tabHistory: 'History',
      tabSettings: 'Settings',
      skipToContent: 'Skip to main content',
      close: 'Close',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
    },
    nav: {
      home: 'Home',
      guide: 'Digital Guide',
      info: 'Info & Risks',
      shortInfo: 'Info & Risks',
      tg: 'Habits Assessment',
      shortTg: 'Habits Test',
      te: 'Data Audit',
      shortTe: 'Data Audit',
      history: 'History',
    },
    home: {
      eyebrow: 'Your digital identity, under your control',
      title: 'Understand and protect your online footprint.',
      sub: 'No jargon. Discover your digital footprint, identify exposure risks, and learn how to protect what you share.',
      ctaPrimary: 'Habits Assessment',
      ctaSecondary: 'Data Audit',
      showcaseCaption: 'Plain-language checkup, 100% private',
      showcasePoints: [
        'Instant checkup with no sign-up required',
        'Actionable checklist with real-time score updates',
        'High-contrast AAA & read-aloud ready',
      ],
      card1Tag: '01 · Digital Guide',
      card1Desc: 'Four short video modules with closed captions, full transcript, and plain-language glossary.',
      card1Link: 'Explore guide',
      card2Tag: '02 · Info & Risks',
      card2Desc: 'Understand what your digital identity reveals and check technical terms explained simply.',
      card2Link: 'View information',
      card3Tag: '03 · Your privacy matters',
      card3Desc: 'Learn how we process your test data. You decide whether to save results. Zero third-party sharing.',
      card3Link: 'About data protection',
      trustStrip: 'Start without signing in · Learn at your own pace · Plain-language content · Keyboard shortcuts (?)',
    },
    glossary: [
      {
        key: 'huella_digital',
        term: 'Digital footprint',
        plain: 'The trail of information you leave behind when using the internet: photos you upload, comments you post, and websites you visit.',
        example: 'If you search your name on Google and an old forum post shows up, that is part of your digital footprint.',
      },
      {
        key: 'huella_pasiva',
        term: 'Passive footprint',
        plain: 'Data that websites and apps collect about you automatically without you typing it, such as your approximate location or device type.',
        example: 'When you accept all cookies without configuring them, websites record what pages you browse to show ads.',
      },
      {
        key: '2fa',
        term: '2FA (Two-Factor Authentication)',
        plain: 'A second lock for your accounts. In addition to your password, it asks for a temporary code sent only to your phone.',
        example: 'Even if someone guesses your password, they cannot access your email without the 6-digit code on your phone.',
      },
      {
        key: 'whois',
        term: 'WHOIS (Public domain directory)',
        plain: 'A public internet directory where anyone can check who registered a website (name, email, or phone) unless privacy protection is turned on.',
        example: 'If you buy "myname.com" without WHOIS privacy, your personal email address may appear publicly.',
      },
      {
        key: 'ia_generativa',
        term: 'Generative AI',
        plain: 'Artificial intelligence programs capable of writing text, generating images, or cloning voices from prompts you type.',
        example: 'Chatbots and AI tools may store your prompts to train future models unless you disable chat history.',
      },
      {
        key: 'anonimizar',
        term: 'Anonymize data',
        plain: 'Removing or replacing real names, ID numbers, phone numbers, or addresses in a text before sharing it so nobody can identify the person.',
        example: 'Writing "Client A" instead of "Jane Doe, ID 12345678" before asking an AI tool to summarize a document.',
      },
      {
        key: 'phishing',
        term: 'Phishing',
        plain: 'A scam via email, SMS, or message pretending to be your bank or a trusted company to steal your passwords or card details.',
        example: 'A fake SMS saying "Your parcel is on hold, click here and enter your card details".',
      },
      {
        key: 'rgpd',
        term: 'GDPR (Data Protection)',
        plain: 'The European privacy law that protects your personal data and gives you the right to know who holds it, correct it, or ask for deletion.',
        example: 'You can ask an online store to delete your account and personal records whenever you stop using it.',
      },
    ],
    guide: {
      title: 'Digital Guide',
      sub: 'Learn how to protect yourself step by step. Every video includes closed captions, transcript, and Easy-Read terms.',
      chapterPrefix: 'Digital Guide · Chapter',
      playingPrefix: 'Playing Chapter',
      closePlayer: 'Close player',
      playBtn: 'Play module',
      pauseBtn: 'Pause video',
      listenBtn: 'Listen to narration',
      stopListenBtn: 'Stop narration',
      captionLiveLabel: 'Live captions',
      ccBtn: 'Captions (CC)',
      transcriptBtn: 'Text transcript',
      keyTermsLabel: 'Key terms in Easy Read:',
      modules: [
        {
          id: 1,
          chapter: '01',
          title: '1. Digital identity and footprint',
          duration: '01:45',
          summary: 'What you post and what the internet remembers about you.',
          terms: ['huella_digital', 'huella_pasiva'],
          captions: [
            '[00:00] Every registration, comment, or photo creates a lasting footprint online.',
            '[00:35] We distinguish between active posts and passive footprint tracking.',
            '[01:15] Search your full name in quotes to review your public visibility.',
          ],
          transcript: 'Your digital identity combines what you willingly share and the passive footprint left by your browsing sessions. Periodically search your name and remove outdated accounts.',
        },
        {
          id: 2,
          chapter: '02',
          title: '2. Generative AI risks',
          duration: '02:10',
          summary: 'Spot synthetic media and protect your private data.',
          terms: ['ia_generativa', 'anonimizar'],
          captions: [
            '[00:00] Never paste passwords, IDs, or private files into AI chatbots.',
            '[00:45] Turn off model training with your chat history in settings.',
            '[01:30] Always verify the source of suspicious audio or video clips.',
          ],
          transcript: 'Generative AI tools may retain prompts to train models. Always anonymize personal information before pasting text and verify unusual media before forwarding.',
        },
        {
          id: 3,
          chapter: '03',
          title: '3. Passwords and two-factor (2FA)',
          duration: '01:55',
          summary: 'Add a second security lock to your critical accounts.',
          terms: ['2fa', 'phishing'],
          captions: [
            '[00:00] Reusing a password puts all your other accounts at risk.',
            '[00:50] Use unique passphrases of at least 12 characters with numbers and symbols.',
            '[01:25] Enable two-factor authentication (2FA) on your email and banking.',
          ],
          transcript: 'A password leaked from one website compromises every other account sharing that password. Pair long unique passphrases with an authenticator app (2FA) and stay alert against phishing.',
        },
        {
          id: 4,
          chapter: '04',
          title: '4. Social media privacy',
          duration: '02:00',
          summary: 'Control who can view what you share online.',
          terms: ['huella_digital', 'rgpd'],
          captions: [
            '[00:00] Set your social profiles to private to restrict public access.',
            '[00:40] Enable manual approval before being tagged in photos.',
            '[01:20] Revoke permissions for third-party apps you no longer use.',
          ],
          transcript: 'Review privacy settings on social networks so only approved contacts see your posts, control photo tagging, and exercise your GDPR rights to erase unused accounts.',
        },
      ],
    },
    info: {
      title: 'Info & Risks',
      sub: 'Your digital identity is the collection of data that speaks about you online. Learn how to protect it.',
      catTag: 'Category',
      glossarySectionTitle: 'Quick Easy-Read Glossary',
      glossarySectionSub: 'Click any technical term to read or listen to its plain-language explanation.',
      bannerTitle: 'Turn knowledge into action',
      bannerDesc: 'Take the Habits Assessment to measure your current protection level and discover your next step.',
      columns: [
        {
          id: 'personal',
          num: '01',
          title: 'Personal information',
          items: [
            { label: 'Full name', desc: 'Can help strangers locate or impersonate you if listed in open public directories.' },
            { label: 'Web domain name', desc: 'Can link a website directly to your real identity unless WHOIS privacy is active.' },
            { label: 'Email & messaging', desc: 'Avoid publishing your email or phone number unnecessarily; share only essentials.' },
          ],
        },
        {
          id: 'social',
          num: '02',
          title: 'Social information',
          items: [
            { label: 'Profiles & contacts', desc: 'Review who can view your posts and follower lists on each platform.' },
            { label: 'Photos & tags', desc: 'Ask permission before posting photos of others and enable tag approval.' },
            { label: 'Old posts', desc: 'Past publications may reveal personal or work details you no longer wish to share.' },
          ],
        },
        {
          id: 'habits',
          num: '03',
          title: 'Habits & behaviors',
          items: [
            { label: 'Location & routines', desc: 'Avoid sharing real-time location or regular daily schedules publicly.' },
            { label: 'Passwords & 2FA', desc: 'Keep profiles private, use a unique password per account, and enable 2FA.' },
            { label: 'Artificial intelligence', desc: 'Never enter personal data into AI tools without anonymizing it first.' },
          ],
        },
      ],
    },
    tg: {
      title: 'Habits Assessment',
      sub: 'Evaluate your digital habits. No need to enter your name or email address.',
      stepLabel: 'Step {step} of 3',
      completedLabel: '{pct}% completed',
      steps: ['1. Social', '2. AI', '3. Personal'],
      q1: 'How often do you use social media? *',
      q1Opts: [
        { val: 'poco', label: 'Less than 30 min/day' },
        { val: 'moderado', label: '1 to 2 hours/day' },
        { val: 'mucho', label: 'More than 3 hours/day' },
      ],
      q2: 'Roughly how many public or visible posts do you have? *',
      q3: 'Are your main social profiles set to private? *',
      q3Opts: [
        { val: 'si', label: 'Yes, approved contacts only' },
        { val: 'no', label: 'No, they are public' },
      ],
      q4: 'Do you enter personal data or private documents into AI tools? *',
      q4Opts: [
        { val: 'nunca', label: 'Never enter personal or confidential data' },
        { val: 'aveces', label: 'Occasionally paste unredacted text' },
        { val: 'frecuente', label: 'Frequently upload real documents or data' },
      ],
      q5: 'Do you verify the authenticity of AI-generated images, audio, or news? *',
      q5Opts: [
        { val: 'si', label: 'Yes, I always check the source' },
        { val: 'no', label: 'I rarely check their origin' },
      ],
      q6: 'Do you reuse the same password across different services? *',
      q6Opts: [
        { val: 'nunca', label: 'I use a unique, long password for every account' },
        { val: 'algunas', label: 'I reuse passwords on secondary accounts' },
        { val: 'siempre', label: 'I use the same password on most services' },
      ],
      q7: 'Do you have Two-Factor Authentication (2FA) enabled? *',
      q7Opts: [
        { val: 'todas', label: 'Enabled on primary email, banking, and social' },
        { val: 'algunas', label: 'Only on online banking' },
        { val: 'ninguna', label: 'Currently disabled' },
      ],
      reviewNote: 'You can review your answers before submitting.',
      validationAlertTitle: 'Please answer the required questions before continuing:',
      missingOptionMsg: 'You must select an option to answer.',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      finishBtn: 'Finish assessment',
      sideTitle: 'Your starting point',
      side1Title: '01 · Social',
      side1Desc: 'What you share and who can view it.',
      side2Title: '02 · AI',
      side2Desc: 'How you interact with artificial intelligence.',
      side3Title: '03 · Personal',
      side3Desc: 'How you protect your privacy and accounts.',
      zkTitle: 'Zero-Knowledge Privacy',
      zkDesc: 'Unless you are signed in, we never store or sell any answers you enter in this assessment.',
    },
    te: {
      title: 'Data Audit',
      sub: 'Check your public digital exposure. Fields marked with * are required.',
      block1Tag: 'Section 01',
      block1Title: '01 · Personal',
      block2Tag: 'Section 02',
      block2Title: '02 · Social',
      nameLabel: 'First name',
      namePlaceholder: 'Enter your first name',
      ageLabel: 'Age',
      optionalTag: '(optional)',
      agePlaceholder: 'Age (14-120)',
      surnameLabel: 'Last name',
      surnamePlaceholder: 'Enter your last name',
      emailsLabel: 'Email addresses',
      emailsHint: 'One email per line',
      emailsValidMsg: '{n} email address(es) with valid format.',
      emailsRequired: 'Enter at least one email address to analyze.',
      nameRequired: 'First name is required.',
      surnameRequired: 'Last name is required.',
      ageInvalid: 'Enter a valid age between 14 and 120.',
      domainInvalid: 'Enter a valid domain without spaces (e.g., example.com).',
      linePrefix: 'Line',
      errNoAt: 'Missing "@" symbol.',
      errNoUser: 'Missing username before "@".',
      errNoDot: 'Missing domain extension (e.g., .com).',
      errInvalidFormat: 'Invalid domain format.',
      nickLabel: 'Nickname or alias',
      nickHelpAria: 'Explanation of nickname or alias',
      nickTooltip: 'A nickname or alias is the public username you use across social networks, forums, or online platforms.',
      nickPlaceholder: 'e.g., my_alias',
      domainLabel: 'Domain name',
      domainPlaceholder: 'e.g., example.com',
      privacyNoteTitle: 'Share only the data you want to check.',
      privacyNoteDesc: 'Do not enter passwords or third-party personal data. Inputs are analyzed locally and never sold.',
      submitBtn: 'Analyze exposure',
    },
    results: {
      tgHeader: 'Habits Assessment Result',
      teHeader: 'Your digital exposure',
      savedNote: 'Automatically saved to your History.',
      updatedNote: 'Progress updated in your History.',
      guestNote: 'Temporary session result. Sign in if you want to keep your history.',
      good: 'Good',
      improvable: 'Improvable',
      poor: 'At risk',
      notExposed: 'NOT exposed',
      exposed: 'Exposed',
      riskLow: 'Low Risk',
      riskMod: 'Moderate Risk',
      riskHigh: 'High Risk',
      indicatorsSafe: '{safe} of {total} indicators unexposed',
      auditTransparencyTitle: 'Transparency notice: local educational audit (Zero-Knowledge)',
      auditTransparencyDesc: 'This scanner runs a 100% local educational check in your browser on the potential exposure of the indicators you entered. It does not send your data to external servers or query live data-breach databases, so a favorable result does not replace checking official security services.',
      recHeading: 'Recommended actions',
      recSubTG: 'Check off completed steps to boost your score in real time and expand "Details" for guides and tutorials.',
      recSubTE: 'Check off each completed step to raise your score immediately and expand "Details" for step-by-step guides.',
      stepsProgress: '{done} of {total} steps completed',
      pointsGainBadge: '+{pts} pts',
      pointsEarnedBadge: '+{pts} pts earned',
      bonusAppliedNote: '+{pts} pts added from completed steps',
      showDetail: 'Details',
      hideDetail: 'Hide details',
      continueAudit: 'Continue to Data Audit',
      consultGuide: 'Open Digital Guide',
      viewHistory: 'View History',
      repeatTest: 'Retake assessment',
      repeatAudit: 'Retake audit',
      backHome: 'Back to home',
      pwdTitle: 'Interactive strong password checker',
      pwdLocal: 'Local processing',
      pwdPlaceholder: 'Type a test password (+12 chars, uppercase, numbers & symbols)',
      pwdDefault: 'Enter a sample password to test its strength right away.',
      pwdLow: 'Low strength: increase length to at least 12 characters.',
      pwdMed: 'Medium strength: combine uppercase, lowercase, numbers, and symbols.',
      pwdHigh: 'Optimal strength: strong password suitable for critical accounts.',
      pwdRuleLen: '12+ characters',
      pwdRuleCase: 'Upper & lower',
      pwdRuleNum: 'Numbers',
      pwdRuleSym: 'Symbols',
      catPrivacy: 'Privacy',
      catFootprint: 'Digital footprint',
      catSecurity: 'Account security',
      catAI: 'AI usage',
      advicePrivacyGood: 'Keep your profiles and permissions reviewed.',
      advicePrivacyBad: 'Set your social media profiles to private.',
      adviceFootprintGood: 'You maintain a controlled volume of public posts.',
      adviceFootprintBad: 'Review and archive outdated public posts.',
      adviceSecurityGood: 'Unique passwords and 2FA are active.',
      adviceSecurityBad: 'Enable Two-Factor Authentication (2FA).',
      adviceAIGood: 'You keep sensitive information out of AI chats.',
      adviceAIBad: 'Anonymize your data before using AI tools.',
      findNick: 'Nickname or alias',
      findFullname: 'Full name',
      findEmail: 'Email address',
      findDomain: 'Domain name',
      notProvided: 'Not provided',
      nickExposedSummary: 'Review visibility of profiles linked to this alias.',
      nickSafeSummary: 'No public exposure detected for this alias.',
      nameSafeSummary: 'No critical exposure detected in public directories.',
      emailExposedSummary: 'Detected in an older external data breach; update credentials.',
      emailSafeSummary: 'Keep two-factor authentication enabled on your email.',
      domainExposedSummary: 'Avoid publishing personal contact details in WHOIS for {domain}.',
      domainSafeSummary: 'No exposed web domains.',
      resolvedActionSummary: 'All recommended actions completed.',
    },
    actions: {
      habits: {
        privacy: {
          title: 'Set your social profiles to private mode',
          summary: 'Restrict who can view your posts, follower list, and contact details.',
          detail: 'Open Settings > Privacy on each social network, turn on private account mode, and disable external search engine indexing.',
          resourceLabel: 'Meta Privacy Center (profiles & visibility)',
          resourceType: 'guide',
        },
        footprint: {
          title: 'Review and archive old posts',
          summary: 'Reduce historical exposure by archiving or removing outdated public posts.',
          detail: 'Use your social network activity log to archive posts from previous years and turn on manual tag review.',
          resourceLabel: 'Official digital footprint guide (INCIBE)',
          resourceType: 'guide',
        },
        security: {
          title: 'Enable 2FA and unique passwords',
          summary: 'Add a second verification barrier to your main email and critical accounts.',
          detail: 'Never reuse passwords across sites. Create passphrases of 12+ characters and link an authenticator app (2FA).',
          resourceLabel: 'Google Safety Center (2FA & accounts)',
          resourceType: 'guide',
        },
        ai: {
          title: 'Anonymize sensitive data before using AI',
          summary: 'Avoid pasting real names, IDs, addresses, or private files into AI chats.',
          detail: 'Replace identifying details with generic placeholders before querying and opt out of model training in privacy settings.',
          resourceLabel: 'AI & Privacy guide (AEPD)',
          resourceType: 'guide',
        },
      },
      audit: {
        nick: [
          {
            title: 'Restrict alias visibility on public profiles',
            summary: 'Prevent your usual username from linking accounts across forums and networks.',
            detail: 'Review privacy settings where you use this alias and change the handle on accounts you prefer to keep separate.',
            resourceLabel: 'Instagram & Meta Privacy Center',
            resourceType: 'guide',
          },
          {
            title: 'Unlink your profile from external search engines',
            summary: 'Stop your profile from appearing directly when searching your alias on Google or Bing.',
            detail: 'Disable search engine indexing in platform privacy settings and request removal of outdated links.',
            resourceLabel: 'Official digital footprint guide (INCIBE)',
            resourceType: 'guide',
          },
        ],
        fullname: [
          {
            title: 'Periodically search your full name online',
            summary: 'Monitor which directories, bulletins, or profiles display your real name.',
            detail: 'Search your full name in quotes in a private browser window and exercise your GDPR erasure rights if needed.',
            resourceLabel: 'Digital rights guide (AEPD)',
            resourceType: 'guide',
          },
        ],
        email: [
          {
            title: 'Update the affected email password (+12 chars)',
            summary: 'Prevent credential stuffing attacks if your email appeared in past breaches.',
            detail: 'Immediately change your email password and any service sharing that password using a unique, strong passphrase.',
            resourceLabel: 'Account security at Google Safety Center',
            resourceType: 'guide',
          },
          {
            title: 'Enable Two-Factor Authentication (2FA) on your email',
            summary: 'Protect the primary inbox used to recover all your other accounts.',
            detail: 'Activate 2FA via an authenticator app or security key to block unauthorized sign-ins.',
            resourceLabel: 'Passwords & 2FA guide (INCIBE)',
            resourceType: 'guide',
          },
        ],
        domain: [
          {
            title: 'Enable WHOIS privacy protection on your domain',
            summary: 'Hide your email, phone, and address from public domain registration records.',
            detail: 'Open your domain registrar control panel and activate WHOIS/RDAP privacy protection.',
            resourceLabel: 'Official data protection guides (AEPD)',
            resourceType: 'guide',
          },
        ],
      },
    },
    history: {
      guestTitle: 'Assessment History',
      guestDesc: 'Sign in to automatically save your assessments, track your progress over time, and complete improvement steps anytime.',
      createAccountBtn: 'Create account',
      title: 'History & Progress Tracking',
      activeAccount: 'Active account:',
      savedCountOne: 'saved assessment',
      savedCountMany: 'saved assessments',
      newEvalBtn: 'New assessment',
      newAuditBtn: 'New audit',
      emptyTitle: 'No assessments recorded yet',
      emptyDesc: 'When you complete a Habits Assessment or Data Audit while signed in, your result appears here automatically.',
      firstEvalBtn: 'Take first assessment',
      evoTitle: 'Your score evolution',
      evoLatest: 'Latest score',
      evoBest: 'Best score',
      evoDeltaUp: '+{delta} pts vs previous',
      evoDeltaDown: '{delta} pts vs previous',
      evoDeltaSame: 'No change vs previous',
      evoSingleNote: 'Complete a second assessment to view your evolution comparison.',
      tableEval: 'Assessment',
      tableScore: 'Score',
      tableSteps: 'Steps',
      tableDate: 'Date',
      tableActions: 'Actions',
      reopenBtn: 'View & improve',
      deleteBtn: 'Delete',
      confirmDeleteBtn: 'Confirm deletion?',
      confirmBtn: 'Confirm',
      cancelBtn: 'Cancel',
    },
    settings: {
      badge: 'WCAG 2.1 AA / AAA · Personalization',
      title: 'Accessibility, Settings & Shortcuts',
      appearanceTitle: 'Appearance & Theme',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      fontSizeLabel: 'Text size',
      font100: '100% Standard',
      font115: '115% Large',
      font130: '130% Extra large',
      highContrastTitle: 'High Contrast AAA',
      highContrastDesc: 'Maximum visibility borders and text',
      reducedMotionTitle: 'Reduce motion',
      reducedMotionDesc: 'Disable animations and moving confetti',
      ttsTitle: 'Read screen aloud',
      ttsListen: 'Listen to screen',
      ttsStop: 'Stop reading',
      shortcutsTitle: 'Keyboard shortcuts & how they work',
      shortcutsHowTo: 'Press the shortcut combination from any screen (disabled automatically while typing inside a form input). Use Alt on Windows/Linux or Option (⌥) on macOS.',
      shortcutsToggleLabel: 'Enable global keyboard shortcuts',
      doneBtn: 'Done',
      shortcutsList: [
        { keys: ['Alt', '1'], desc: 'Go to Home screen' },
        { keys: ['Alt', '2'], desc: 'Open Digital Guide (video modules)' },
        { keys: ['Alt', '3'], desc: 'Open Info & Risks' },
        { keys: ['Alt', '4'], desc: 'Start Habits Assessment' },
        { keys: ['Alt', '5'], desc: 'Start Data Audit' },
        { keys: ['Alt', '6'], desc: 'Open History & Progress' },
        { keys: ['Alt', 'G'], desc: 'Open Easy-Read Glossary' },
        { keys: ['Alt', 'D'], desc: 'Toggle Dark Mode / Light Mode' },
        { keys: ['Alt', 'C'], desc: 'Toggle High Contrast AAA' },
        { keys: ['Alt', 'L'], desc: 'Read current screen aloud (Alt + S stops)' },
        { keys: ['Alt', 'A'], desc: 'Open Settings & Shortcuts panel' },
        { keys: ['Alt', 'B'], desc: 'Go back to previous screen' },
        { keys: ['?'], desc: 'Quickly open this shortcuts guide' },
        { keys: ['Esc'], desc: 'Close modals, glossary, or drawer' },
      ],
    },
    auth: {
      loginHeroTitle: 'Take back control of your digital identity.',
      loginHeroSub: 'Learn, review your habits, and understand the risks of what you share online.',
      regHeroTitle: 'Take the first step toward a safer digital life.',
      regHeroSub: 'Save your assessment history and track your privacy improvements.',
      pillar1: 'Discover your digital footprint',
      pillar2: 'Learn with the Digital Guide',
      pillar3: 'Protect your accounts',
      loginTitle: 'Sign in',
      loginSub: 'Sign in to automatically save your assessment history.',
      emailLabel: 'Email address',
      emailErr: 'Please enter a valid email address (e.g., name@domain.com).',
      emailRequired: 'Email address is required.',
      passLabel: 'Password',
      passRequired: 'Please enter your password to continue.',
      passTooShortLogin: 'Password must be at least 6 characters long.',
      passTooShortReg: 'Password must be at least 12 characters long for safety.',
      show: 'Show',
      hide: 'Hide',
      enterBtn: 'Sign in',
      continueGuest: 'Continue without signing in',
      noAccount: 'No account yet? Sign up',
      regTitle: 'Create an account',
      regSub: 'Join Ctrl+Me. Fields marked with * are required.',
      createPassLabel: 'Create a password',
      passHintDefault: 'Use at least 12 characters with letters, numbers, and symbols.',
      passHintStrong: 'Strong length reached (+12 characters).',
      gdprCheckPrefix: 'I have read the information on',
      gdprCheckLink: 'data protection',
      gdprRequired: 'You must accept the data protection notice to sign up.',
      registerBtn: 'Create account',
      hasAccount: 'Already have an account? Sign in',
    },
    privacy: {
      eyebrow: 'Plain-language information · General Data Protection Regulation (GDPR)',
      title: 'About data protection',
      mainHeading: 'Your data belongs to you',
      mainIntro: 'The data you enter in assessments is used solely to run the check and display your results.',
      p1Title: '1. Not stored without your consent',
      p1Desc: 'Test results are saved in your local history only if you are signed in. As a guest, nothing is retained once you leave.',
      p2Title: '2. Never sold',
      p2Desc: 'We never sell assessment data to third parties or use it for advertising.',
      p3Title: '3. You decide what to share',
      p3Desc: 'You can use all assessments without creating an account. Never enter passwords or third-party data.',
      motto: 'Share the minimum. Protect what matters.',
      gdprTitle: 'GDPR protects you',
      gdprDesc1: 'You have the right to know how your data is used and receive clear, understandable information.',
      gdprDesc2: 'Whenever an organization stores personal data, you can request access, correction, or deletion at any time.',
      rememberTitle: 'Remember',
      rememberDesc: 'This notice covers data analyzed in tests. Creating an account uses local email storage solely to link your history.',
    },
    team: {
      eyebrow: 'Group J · BSc in Computer Engineering (URJC)',
      title: 'Ctrl+Me Team',
      roles: [
        'Information Architecture',
        'User Research',
        'Interaction & Accessibility Design',
        'Frontend Development',
      ],
    },
    guestGuard: {
      badge: 'Guest Mode',
      title: 'Discard temporary session results?',
      desc: 'When browsing without an account, analyzed data is cleared upon leaving to protect your privacy.',
      loginBtn: 'Sign in to save future tests',
      discardBtn: 'Leave and clear results',
      stayBtn: 'Stay on results',
    },
    glossaryModal: {
      badge: 'Cognitive Accessibility · Easy Read',
      title: 'Digital Terms Glossary',
      searchPlaceholder: 'Search term (e.g., WHOIS, 2FA, passive footprint...)',
      exampleLabel: 'Practical example:',
      listenTerm: 'Listen to definition',
      emptySearch: 'No matching terms found.',
    },
    toasts: {
      langUpdated: 'Language updated to',
      darkOn: 'Dark mode enabled.',
      lightOn: 'Light mode enabled.',
      contrastOn: 'High Contrast AAA enabled.',
      contrastOff: 'Standard contrast restored.',
      motionOn: 'Reduced motion enabled.',
      motionOff: 'Animations enabled.',
      speechStart: 'Reading screen aloud.',
      speechStop: 'Speech stopped.',
      speechUnavailable: 'Speech synthesis is not available in this browser.',
      loggedInAs: 'Signed in as',
      loggedOut: 'Signed out successfully.',
      recordDeleted: 'Record removed from history.',
      guestCleared: 'Temporary results cleared.',
      checkForm: 'Please check required fields and fix highlighted emails.',
    },
  },

  CA: {
    ui: {
      back: 'Enrere',
      menu: 'Menú',
      glossary: 'Glossari',
      glossaryEasy: 'Glossari Fàcil',
      settings: 'Ajustos',
      login: 'Inicia sessió',
      register: 'Registra’t',
      logout: 'Tanca sessió',
      guestMode: 'Mode convidat',
      myResults: 'Els meus resultats',
      footerTagline: 'La teva identitat digital, sota el teu control',
      privacyLink: 'Protecció de dades',
      teamLink: 'Equip',
      a11yFooterLink: 'Accessibilitat i Dreceres',
      tabHome: 'Inici',
      tabGuide: 'Guia',
      tabTests: 'Tests',
      tabHistory: 'Historial',
      tabSettings: 'Ajustos',
      skipToContent: 'Salta al contingut principal',
      close: 'Tanca',
      themeToDark: 'Canviar a mode fosc',
      themeToLight: 'Canviar a mode clar',
    },
    nav: {
      home: 'Inici',
      guide: 'Guia Digital',
      info: 'Informació i Riscos',
      shortInfo: 'Informació',
      tg: 'Avaluació d’hàbits',
      shortTg: 'Diagnòstic',
      te: 'Auditoria de dades',
      shortTe: 'Escàner',
      history: 'Historial',
    },
    home: {
      eyebrow: 'La teva identitat digital, sota el teu control',
      title: 'Entén i protegeix el teu rastre a internet.',
      sub: 'Sense complicacions. Coneix la teva empremta digital, descobreix els teus riscos i aprèn a protegir el que comparteixes.',
      ctaPrimary: 'Avaluació d’hàbits',
      ctaSecondary: 'Auditoria de dades',
      showcaseCaption: 'Diagnòstic en lectura fàcil i 100% privat',
      showcasePoints: [
        'Comprovació instantània sense registre obligatori',
        'Passos pràctics amb puntuació en temps real',
        'Compatible amb alt contrast i lectura per veu',
      ],
      card1Tag: '01 · Guia Digital',
      card1Desc: 'Quatre videopíndoles per cuidar-te a internet amb subtítols, transcripció i glossari fàcil.',
      card1Link: 'Explorar la guia',
      card2Tag: '02 · Informació i Riscos',
      card2Desc: 'Entén què revela la teva identitat digital i consulta termes tècnics explicats de manera senzilla.',
      card2Link: 'Consultar informació',
      card3Tag: '03 · La teva privacitat importa',
      card3Desc: 'Descobreix com tractem les dades dels tests. Tu decideixes si desar els resultats. No compartim res amb tercers.',
      card3Link: 'Sobre protecció de dades',
      trustStrip: 'Comença sense iniciar sessió · Aprèn al teu ritme · Informació en lectura fàcil · Dreceres de teclat (?)',
    },
    glossary: [
      {
        key: 'huella_digital',
        term: 'Empremta digital',
        plain: 'És el rastre d’informació que deixes quan fas servir internet: les fotos que puges, els comentaris que escrius i les pàgines que visites.',
        example: 'Si cerques el teu nom a Google i apareix un comentari antic en un fòrum, això forma part de la teva empremta digital.',
      },
      {
        key: 'huella_pasiva',
        term: 'Empremta passiva',
        plain: 'Són les dades que les pàgines web i aplicacions recullen automàticament sense que les escriguis, com la ubicació aproximada o el dispositiu.',
        example: 'Quan acceptes galetes sense configurar-les, els webs desen quines pàgines mires per mostrar-te anuncis.',
      },
      {
        key: '2fa',
        term: '2FA (Doble factor d’autenticació)',
        plain: 'És un segon pany per als teus comptes. A més de la contrasenya, demana un codi temporal que arriba només al teu telèfon.',
        example: 'Encara que algú descobreixi la teva contrasenya, no podrà entrar al correu sense el codi de 6 dígits del mòbil.',
      },
      {
        key: 'whois',
        term: 'WHOIS (Registre públic de dominis)',
        plain: 'És una guia pública a internet on qualsevol pot consultar qui ha registrat una pàgina web si no s’activa la privacitat.',
        example: 'Si compres "elmeunom.cat" i no actives la privacitat WHOIS, el teu correu personal pot quedar visible.',
      },
      {
        key: 'ia_generativa',
        term: 'IA Generativa',
        plain: 'Són programes d’intel·ligència artificial capaços d’escriure textos, crear imatges o imitar veus a partir de les instruccions que els dones.',
        example: 'Eines com ChatGPT poden desar el que escrius si no desactives l’historial.',
      },
      {
        key: 'anonimizar',
        term: 'Anonimitzar dades',
        plain: 'Consisteix a esborrar o canviar noms reals, DNI, telèfons o adreces d’un text abans de compartir-lo perquè ningú sàpiga de qui es tracta.',
        example: 'Escriure "Client A" en lloc de "Maria Puig, DNI 12345678Z" abans de demanar un resum a una IA.',
      },
      {
        key: 'phishing',
        term: 'Phishing (Suplantació)',
        plain: 'És un engany per correu, SMS o missatge en què algú es fa passar pel teu banc o una empresa coneguda per robar-te les claus.',
        example: 'Un SMS fals que diu "El teu paquet està retingut, prem aquí i posa la targeta".',
      },
      {
        key: 'rgpd',
        term: 'RGPD (Protecció de Dades)',
        plain: 'És la llei europea que protegeix la teva intimitat i et dona dret a saber qui té les teves dades, corregir-les o demanar que les esborrin.',
        example: 'Pots demanar a una botiga en línia que elimini el teu compte i les dades personals quan ja no la facis servir.',
      },
    ],
    guide: {
      title: 'Guia Digital',
      sub: 'Aprèn a protegir-te, pas a pas. Tots els vídeos inclouen subtítols, transcripció i termes en lectura fàcil.',
      chapterPrefix: 'Guia Digital · Capítol',
      playingPrefix: 'Reproduint Capítol',
      closePlayer: 'Tanca reproductor',
      playBtn: 'Reproduir píndola',
      pauseBtn: 'Pausar vídeo',
      listenBtn: 'Escoltar narració',
      stopListenBtn: 'Aturar narració',
      captionLiveLabel: 'Subtítols en temps real',
      ccBtn: 'Subtítols (CC)',
      transcriptBtn: 'Transcripció de text',
      keyTermsLabel: 'Termes clau en lectura fàcil:',
      modules: [
        {
          id: 1,
          chapter: '01',
          title: '1. Identitat i empremta digital',
          duration: '01:45',
          summary: 'El que publiques i el que internet recorda de tu.',
          terms: ['huella_digital', 'huella_pasiva'],
          captions: [
            '[00:00] Cada registre, comentari o foto crea una empremta permanent a internet.',
            '[00:35] Distingim entre dades actives (publicacions) i empremta passiva (rastreig).',
            '[01:15] Cerca el teu nom entre cometes en un navegador per comprovar la teva visibilitat.',
          ],
          transcript: 'La teva identitat digital reuneix tant el que comparteixes conscientment com els rastres d’empremta passiva. Revisa periòdicament què apareix associat al teu nom.',
        },
        {
          id: 2,
          chapter: '02',
          title: '2. Riscos de la IA Generativa',
          duration: '02:10',
          summary: 'Reconeix els continguts falsos i protegeix les teves dades.',
          terms: ['ia_generativa', 'anonimizar'],
          captions: [
            '[00:00] No enganxis mai contrasenyes, DNI ni documents privats en xats d’IA.',
            '[00:45] Desactiva a la configuració l’ús del teu historial per entrenar models.',
            '[01:30] Verifica sempre la font d’àudios o vídeos abans de reenviar-los.',
          ],
          transcript: 'Les eines d’IA generativa poden emmagatzemar consultes. Anonimitza sempre qualsevol dada personal abans de processar-la.',
        },
        {
          id: 3,
          chapter: '03',
          title: '3. Contrasenyes i doble factor (2FA)',
          duration: '01:55',
          summary: 'Afegeix una segona barrera als teus comptes.',
          terms: ['2fa', 'phishing'],
          captions: [
            '[00:00] Reutilitzar una contrasenya posa en risc tots els teus altres comptes.',
            '[00:50] Utilitza claus úniques d’almenys 12 caràcters amb lletres, números i símbols.',
            '[01:25] Activa la verificació en dos passos (2FA) al teu correu i banca.',
          ],
          transcript: 'Combina contrasenyes llargues i úniques amb una aplicació autenticadora de doble factor (2FA) i desconfia de missatges de phishing.',
        },
        {
          id: 4,
          chapter: '04',
          title: '4. Privacitat a les xarxes',
          duration: '02:00',
          summary: 'Decideix qui pot veure el que comparteixes.',
          terms: ['huella_digital', 'rgpd'],
          captions: [
            '[00:00] Configura els teus perfils socials com a privats per limitar l’accés.',
            '[00:40] Activa l’aprovació manual d’etiquetes en fotografies.',
            '[01:20] Revoca els permisos d’aplicacions de tercers que ja no facis servir.',
          ],
          transcript: 'Revisa els ajustos de visibilitat de les teves xarxes socials i exerceix els teus drets RGPD per esborrar comptes antics.',
        },
      ],
    },
    info: {
      title: 'Informació i Riscos',
      sub: 'La teva identitat digital és el conjunt de dades que parla de tu a internet. Aprèn a cuidar-la.',
      catTag: 'Categoria',
      glossarySectionTitle: 'Glossari ràpid en Lectura Fàcil',
      glossarySectionSub: 'Prem sobre qualsevol terme tècnic per escoltar o llegir la seva explicació senzilla.',
      bannerTitle: 'Converteix la informació en acció',
      bannerDesc: 'Fes l’Avaluació d’hàbits per conèixer el teu nivell actual i trobar el teu pròxim pas.',
      columns: [
        {
          id: 'personal',
          num: '01',
          title: 'Informació personal',
          items: [
            { label: 'Nom i cognoms', desc: 'Poden ajudar a localitzar-te o suplantar la teva identitat si apareixen en directoris oberts.' },
            { label: 'Nom del domini web', desc: 'Pot relacionar un web amb la teva identitat real si no té privacitat WHOIS activa.' },
            { label: 'Correus i missatgeria', desc: 'No publiquis el teu correu ni telèfon sense necessitat; comparteix només les dades imprescindibles.' },
          ],
        },
        {
          id: 'social',
          num: '02',
          title: 'Informació social',
          items: [
            { label: 'Perfils i contactes', desc: 'Revisa qui pot veure les teves publicacions i llista de connexions a cada plataforma.' },
            { label: 'Fotos i etiquetes', desc: 'Demana permís abans de compartir fotos d’altres persones i activa l’aprovació d’etiquetes.' },
            { label: 'Publicacions antigues', desc: 'Poden revelar informació personal o laboral que ja no vols mostrar públicament.' },
          ],
        },
        {
          id: 'habits',
          num: '03',
          title: 'Hàbits i comportaments',
          items: [
            { label: 'Ubicació i rutines', desc: 'No comparteixis on ets en temps real ni publiquis horaris habituals de desplaçament.' },
            { label: 'Contrasenyes i 2FA', desc: 'Configura els perfils com a privats, usa una clau diferent per compte i activa el doble factor.' },
            { label: 'Intel·ligència artificial', desc: 'No introdueixis dades personals sense anonimitzar en eines d’IA.' },
          ],
        },
      ],
    },
    tg: {
      title: 'Avaluació d’hàbits',
      sub: 'Coneix els teus hàbits digitals. No cal indicar el teu nom ni el teu correu.',
      stepLabel: 'Pas {step} de 3',
      completedLabel: '{pct}% completat',
      steps: ['1. Social', '2. IA', '3. Personal'],
      q1: 'Amb quina freqüència fas servir les xarxes socials? *',
      q1Opts: [
        { val: 'poco', label: 'Menys de 30 min/dia' },
        { val: 'moderado', label: 'Entre 1 i 2 hores/dia' },
        { val: 'mucho', label: 'Més de 3 hores/dia' },
      ],
      q2: 'Quantes publicacions visibles tens aproximadament? *',
      q3: 'Tens els teus perfils principals configurats com a privats? *',
      q3Opts: [
        { val: 'si', label: 'Sí, només contactes aprovats' },
        { val: 'no', label: 'No, són perfils públics' },
      ],
      q4: 'Introdueixes dades personals o documents privats en eines d’IA? *',
      q4Opts: [
        { val: 'nunca', label: 'Mai introdueixo informació personal o confidencial' },
        { val: 'aveces', label: 'Ocasionalment pujo textos sense anonimitzar' },
        { val: 'frecuente', label: 'Freqüentment comparteixo documents o dades reals' },
      ],
      q5: 'Verifiques l’autenticitat d’imatges, àudios o notícies generades per IA? *',
      q5Opts: [
        { val: 'si', label: 'Sí, contrasto sempre la font' },
        { val: 'no', label: 'No acostumo a comprovar l’origen' },
      ],
      q6: 'Reutilitzes la mateixa contrasenya en diferents serveis? *',
      q6Opts: [
        { val: 'nunca', label: 'Utilitzo una contrasenya única i llarga per a cada compte' },
        { val: 'algunas', label: 'Repeteixo contrasenya en comptes secundaris' },
        { val: 'siempre', label: 'Faig servir la mateixa contrasenya a la majoria de serveis' },
      ],
      q7: 'Tens activada la verificació en dos passos (2FA)? *',
      q7Opts: [
        { val: 'todas', label: 'Activada al correu principal, banca i xarxes' },
        { val: 'algunas', label: 'Només a la banca en línia' },
        { val: 'ninguna', label: 'Desactivada actualment' },
      ],
      reviewNote: 'Pots revisar les teves respostes abans d’enviar.',
      validationAlertTitle: 'Respon les preguntes obligatòries abans de continuar:',
      missingOptionMsg: 'Has de seleccionar una opció per respondre.',
      prevBtn: 'Anterior',
      nextBtn: 'Següent',
      finishBtn: 'Finalitzar avaluació',
      sideTitle: 'El teu punt de partida',
      side1Title: '01 · Social',
      side1Desc: 'El que comparteixes i qui ho pot veure.',
      side2Title: '02 · IA',
      side2Desc: 'Com utilitzes la intel·ligència artificial.',
      side3Title: '03 · Personal',
      side3Desc: 'Com protegeixes la teva privacitat i els teus comptes.',
      zkTitle: 'Privacitat Zero-Knowledge',
      zkDesc: 'A menys que hagis iniciat sessió, no emmagatzemem ni venem les dades que introdueixes.',
    },
    te: {
      title: 'Auditoria de dades',
      sub: 'Revisa la teva exposició digital. Els camps marcats amb * són obligatoris.',
      block1Tag: 'Bloc 01',
      block1Title: '01 · Personal',
      block2Tag: 'Bloc 02',
      block2Title: '02 · Social',
      nameLabel: 'Nom',
      namePlaceholder: 'Introdueix el teu nom',
      ageLabel: 'Edat',
      optionalTag: '(opcional)',
      agePlaceholder: 'Edat (14-120)',
      surnameLabel: 'Cognoms',
      surnamePlaceholder: 'Introdueix els teus cognoms',
      emailsLabel: 'Correus electrònics',
      emailsHint: 'Un correu per línia',
      emailsValidMsg: '{n} correu(s) electrònic(s) amb format vàlid.',
      emailsRequired: 'Introdueix almenys un correu electrònic per analitzar.',
      nameRequired: 'El nom és obligatori.',
      surnameRequired: 'Els cognoms són obligatoris.',
      ageInvalid: 'Introdueix una edat vàlida entre 14 i 120 anys.',
      domainInvalid: 'Introdueix un domini vàlid sense espais (ex. exemple.cat).',
      linePrefix: 'Línia',
      errNoAt: 'Falta el símbol "@".',
      errNoUser: 'Falta el nom d’usuari abans de "@".',
      errNoDot: 'Falta l’extensió del domini (ex. .com o .cat).',
      errInvalidFormat: 'El format del domini no és vàlid.',
      nickLabel: 'Nick o àlies',
      nickHelpAria: 'Explicació sobre què és el nick o àlies',
      nickTooltip: 'El nick o àlies és el nom d’usuari públic que fas servir a les xarxes socials, fòrums o plataformes digitals.',
      nickPlaceholder: 'Ex.: el_meu_alies',
      domainLabel: 'Nom del domini',
      domainPlaceholder: 'Ex.: exemple.cat',
      privacyNoteTitle: 'Comparteix només les dades que vulguis comprovar.',
      privacyNoteDesc: 'No introdueixis contrasenyes ni informació de terceres persones. Les dades s’analitzen a l’instant.',
      submitBtn: 'Analitzar exposició',
    },
    results: {
      tgHeader: 'Resultat d’Avaluació d’hàbits',
      teHeader: 'La teva exposició digital',
      savedNote: 'Desat automàticament al teu Historial.',
      updatedNote: 'Progrés actualitzat al teu Historial.',
      guestNote: 'Resultat temporal de sessió. Inicia sessió si vols conservar el teu historial.',
      good: 'Bona',
      improvable: 'Millorable',
      poor: 'Mediocre',
      notExposed: 'NO exposat',
      exposed: 'Exposat',
      riskLow: 'Risc Baix',
      riskMod: 'Risc Moderat',
      riskHigh: 'Risc Alt',
      indicatorsSafe: '{safe} de {total} indicadors sense exposició',
      auditTransparencyTitle: 'Avís de transparència: auditoria local educativa (Zero-Knowledge)',
      auditTransparencyDesc: 'Aquest escàner fa una avaluació educativa 100 % local al teu navegador sobre l’exposició potencial dels indicadors introduïts. No envia les dades a servidors externs ni consulta bases de dades de filtracions en directe, per la qual cosa un resultat favorable no substitueix la verificació directa en serveis oficials.',
      recHeading: 'Accions recomanades',
      recSubTG: 'Marca els passos completats per pujar la puntuació en temps real i desplega "Aprofundir" per veure guies i tutorials.',
      recSubTE: 'Marca cada pas completat per augmentar la puntuació a l’instant i desplega "Aprofundir" per accedir a guies detallades.',
      stepsProgress: '{done} de {total} passos completats',
      pointsGainBadge: '+{pts} pts',
      pointsEarnedBadge: '+{pts} pts aconseguits',
      bonusAppliedNote: '+{pts} pts sumats per passos completats',
      showDetail: 'Aprofundir',
      hideDetail: 'Amagar detall',
      continueAudit: 'Continuar amb Auditoria de dades',
      consultGuide: 'Consultar Guia Digital',
      viewHistory: 'Veure Historial',
      repeatTest: 'Repetir avaluació',
      repeatAudit: 'Repetir auditoria',
      backHome: 'Tornar a l’inici',
      pwdTitle: 'Comprovador interactiu de contrasenya segura',
      pwdLocal: 'Processament local',
      pwdPlaceholder: 'Escriu una contrasenya de prova (+12 caràcters, majúscules, números i símbols)',
      pwdDefault: 'Introdueix una clau d’exemple per comprovar la seva robustesa a l’instant.',
      pwdLow: 'Nivell baix: amplia la longitud a un mínim de 12 caràcters.',
      pwdMed: 'Nivell mitjà: combina majúscules, minúscules, números i símbols.',
      pwdHigh: 'Nivell òptim: contrasenya robusta adequada per a comptes crítics.',
      pwdRuleLen: '12+ caràcters',
      pwdRuleCase: 'Majúsc. i minúsc.',
      pwdRuleNum: 'Números',
      pwdRuleSym: 'Símbols',
      catPrivacy: 'Privacitat',
      catFootprint: 'Empremta digital',
      catSecurity: 'Seguretat del compte',
      catAI: 'Ús de la IA',
      advicePrivacyGood: 'Mantén els perfils i permisos revisats.',
      advicePrivacyBad: 'Configura els teus perfils socials com a privats.',
      adviceFootprintGood: 'Manté un volum de publicacions controlat.',
      adviceFootprintBad: 'Revisa i arxiva les publicacions antigues.',
      adviceSecurityGood: 'Claus úniques i doble verificació (2FA) actives.',
      adviceSecurityBad: 'Activa la verificació en dos passos (2FA).',
      adviceAIGood: 'No comparteixis informació sensible.',
      adviceAIBad: 'Anonimitza les teves dades abans de consultar eines d’IA.',
      findNick: 'Nick o àlies',
      findFullname: 'Nom i cognoms',
      findEmail: 'Correu electrònic',
      findDomain: 'Nom del domini',
      notProvided: 'No indicat',
      nickExposedSummary: 'Revisa la visibilitat dels perfils associats a aquest àlies.',
      nickSafeSummary: 'Sense exposició pública detectada per a aquest àlies.',
      nameSafeSummary: 'Sense exposició crítica detectada en directoris públics.',
      emailExposedSummary: 'Detectat en una filtració externa antiga; reforça les credencials.',
      emailSafeSummary: 'Mantén activada la doble verificació al teu compte de correu.',
      domainExposedSummary: 'Evita publicar dades de contacte personals al WHOIS de {domain}.',
      domainSafeSummary: 'Sense dominis web exposats.',
      resolvedActionSummary: 'Totes les accions recomanades completades.',
    },
    actions: {
      habits: {
        privacy: {
          title: 'Configura els teus perfils socials en mode privat',
          summary: 'Limita qui pot veure les teves publicacions, llista de seguidors i dades de contacte.',
          detail: 'Accedeix a Configuració > Privacitat a cada xarxa social, activa el mode privat i desactiva la indexació en cercadors.',
          resourceLabel: 'Centre de Privadesa de Meta (perfils i visibilitat)',
          resourceType: 'guide',
        },
        footprint: {
          title: 'Revisa i arxiva publicacions antigues',
          summary: 'Redueix l’exposició històrica eliminant o arxivant contingut antic visible.',
          detail: 'Fes servir el registre d’activitat de les xarxes socials per arxivar publicacions anteriors i activa la revisió d’etiquetes.',
          resourceLabel: 'Guia oficial sobre empremta digital (INCIBE)',
          resourceType: 'guide',
        },
        security: {
          title: 'Activa el doble factor (2FA) i contrasenyes úniques',
          summary: 'Afegeix una segona barrera de verificació al correu principal i comptes crítics.',
          detail: 'No reutilitzis contrasenyes. Crea frases contrasenya de 12+ caràcters i vincula una app autenticadora (2FA).',
          resourceLabel: 'Centre de Seguretat de Google (2FA i comptes)',
          resourceType: 'guide',
        },
        ai: {
          title: 'Anonimitza informació sensible abans d’usar IA',
          summary: 'Evita introduir noms reals, DNI, adreces o documents privats en xats d’IA.',
          detail: 'Substitueix qualsevol dada identificativa per etiquetes genèriques i desactiva l’entrenament de models.',
          resourceLabel: 'Guia de privacitat i IA (AEPD)',
          resourceType: 'guide',
        },
      },
      audit: {
        nick: [
          {
            title: 'Restringeix la visibilitat del teu àlies en perfils públics',
            summary: 'Evita que el teu identificador habitual permeti creuar comptes entre fòrums i xarxes.',
            detail: 'Revisa els ajustos de privacitat de les plataformes on fas servir aquest àlies.',
            resourceLabel: 'Centre de Privadesa de Meta i Instagram',
            resourceType: 'guide',
          },
          {
            title: 'Desvincula el teu perfil de cercadors externs',
            summary: 'Impedeix que el perfil aparegui directament en cercar el teu àlies a Google o Bing.',
            detail: 'Desactiva la indexació en cercadors des de la configuració de privacitat de cada plataforma.',
            resourceLabel: 'Guia oficial sobre empremta digital (INCIBE)',
            resourceType: 'guide',
          },
        ],
        fullname: [
          {
            title: 'Fes cerques periòdiques del teu nom complet',
            summary: 'Supervisa quins directoris, butlletins o perfils mostren el teu nom real.',
            detail: 'Cerca el teu nom i cognoms entre cometes en una finestra privada i exerceix el dret de supressió (RGPD).',
            resourceLabel: 'Guia sobre drets digitals (AEPD)',
            resourceType: 'guide',
          },
        ],
        email: [
          {
            title: 'Renova la contrasenya del correu afectat (+12 caràcters)',
            summary: 'Evita l’accés per farciment de credencials si el correu va aparèixer en filtracions.',
            detail: 'Canvia immediatament la clau del correu electrònic i de qualsevol servei on hagis usat la mateixa combinació.',
            resourceLabel: 'Protecció de comptes a Google Safety Center',
            resourceType: 'guide',
          },
          {
            title: 'Activa la verificació en dos passos (2FA) al correu',
            summary: 'Protegeix el compte principal que serveix per recuperar la resta de serveis.',
            detail: 'Habilita l’autenticació en dos passos mitjançant app autenticadora o clau de seguretat.',
            resourceLabel: 'Guia de contrasenyes i 2FA (INCIBE)',
            resourceType: 'guide',
          },
        ],
        domain: [
          {
            title: 'Habilita la protecció de privacitat WHOIS al teu domini',
            summary: 'Amaga el correu, telèfon i adreça als registres públics del domini.',
            detail: 'Accedeix al panell de control del teu registrador de dominis i activa la privacitat WHOIS/RDAP.',
            resourceLabel: 'Guies oficials de protecció de dades (AEPD)',
            resourceType: 'guide',
          },
        ],
      },
    },
    history: {
      guestTitle: 'Historial d’Avaluacions',
      guestDesc: 'Inicia sessió amb el teu compte per desar automàticament les avaluacions, seguir la teva evolució i completar passos de millora.',
      createAccountBtn: 'Crear compte',
      title: 'Historial i Seguiment de Progrés',
      activeAccount: 'Compte actiu:',
      savedCountOne: 'avaluació desada',
      savedCountMany: 'avaluacions desades',
      newEvalBtn: 'Nova avaluació',
      newAuditBtn: 'Nova auditoria',
      emptyTitle: 'Encara no tens avaluacions registrades',
      emptyDesc: 'En completar una Avaluació d’hàbits o una Auditoria de dades amb sessió iniciada, el resultat apareixerà aquí.',
      firstEvalBtn: 'Fer primera avaluació',
      evoTitle: 'Evolució de la teva puntuació',
      evoLatest: 'Última puntuació',
      evoBest: 'Millor marca',
      evoDeltaUp: '+{delta} pts respecte a l’anterior',
      evoDeltaDown: '{delta} pts respecte a l’anterior',
      evoDeltaSame: 'Sense variació respecte a l’anterior',
      evoSingleNote: 'Fes una segona avaluació per visualitzar la comparativa d’evolució.',
      tableEval: 'Avaluació realitzada',
      tableScore: 'Puntuació',
      tableSteps: 'Millores',
      tableDate: 'Data',
      tableActions: 'Accions',
      reopenBtn: 'Veure i millorar',
      deleteBtn: 'Eliminar',
      confirmDeleteBtn: 'Confirmar l’eliminació?',
      confirmBtn: 'Confirmar',
      cancelBtn: 'Cancel·lar',
    },
    settings: {
      badge: 'WCAG 2.1 AA / AAA · Personalització',
      title: 'Accessibilitat, Ajustos i Dreceres',
      appearanceTitle: 'Aparença i Tema visual',
      lightMode: 'Mode Clar',
      darkMode: 'Mode Fosc',
      fontSizeLabel: 'Mida del text',
      font100: '100% Estàndard',
      font115: '115% Gran',
      font130: '130% Molt gran',
      highContrastTitle: 'Alt contrast AAA',
      highContrastDesc: 'Vores i text de màxima visibilitat',
      reducedMotionTitle: 'Reduir moviment',
      reducedMotionDesc: 'Sense animacions ni confeti mòbil',
      ttsTitle: 'Lectura en veu alta de la pantalla',
      ttsListen: 'Escoltar pantalla',
      ttsStop: 'Aturar lectura',
      shortcutsTitle: 'Dreceres de teclat i com funcionen',
      shortcutsHowTo: 'Prem la combinació indicada des de qualsevol pantalla (no s’activen mentre escrius dins d’un formulari). A Windows/Linux fes servir Alt; a macOS fes servir Option (⌥).',
      shortcutsToggleLabel: 'Activar dreceres de teclat globals',
      doneBtn: 'Fet',
      shortcutsList: [
        { keys: ['Alt', '1'], desc: 'Anar a la pantalla d’Inici' },
        { keys: ['Alt', '2'], desc: 'Obrir la Guia Digital (videopíndoles)' },
        { keys: ['Alt', '3'], desc: 'Obrir Informació i Riscos' },
        { keys: ['Alt', '4'], desc: 'Iniciar Avaluació d’hàbits' },
        { keys: ['Alt', '5'], desc: 'Iniciar Auditoria de dades' },
        { keys: ['Alt', '6'], desc: 'Consultar Historial i evolució' },
        { keys: ['Alt', 'G'], desc: 'Obrir Glossari de Lectura Fàcil' },
        { keys: ['Alt', 'D'], desc: 'Alternar entre Mode Fosc i Mode Clar' },
        { keys: ['Alt', 'C'], desc: 'Activar o desactivar Alt Contrast AAA' },
        { keys: ['Alt', 'L'], desc: 'Llegir en veu alta la pantalla actual (Alt + S atura)' },
        { keys: ['Alt', 'A'], desc: 'Obrir aquest panell d’Ajustos i Dreceres' },
        { keys: ['Alt', 'B'], desc: 'Tornar a la pantalla anterior' },
        { keys: ['?'], desc: 'Mostrar ràpidament aquesta guia de dreceres' },
        { keys: ['Esc'], desc: 'Tancar finestres emergents, glossari o menú' },
      ],
    },
    auth: {
      loginHeroTitle: 'Torna a prendre el control de la teva identitat digital.',
      loginHeroSub: 'Aprèn, revisa els teus hàbits i entén els riscos del que comparteixes a internet.',
      regHeroTitle: 'Fes el primer pas cap a una vida digital més segura.',
      regHeroSub: 'Desa el teu historial d’avaluacions i fes seguiment de les millores de privacitat.',
      pillar1: 'Coneix la teva empremta digital',
      pillar2: 'Aprèn amb la Guia Digital',
      pillar3: 'Protegeix els teus comptes',
      loginTitle: 'Inicia sessió',
      loginSub: 'Accedeix per desar automàticament el teu historial d’avaluacions.',
      emailLabel: 'Correu electrònic',
      emailErr: 'Introdueix un correu electrònic amb format vàlid (ex. nom@domini.cat).',
      emailRequired: 'El correu electrònic és obligatori.',
      passLabel: 'Contrasenya',
      passRequired: 'Introdueix la teva contrasenya per continuar.',
      passTooShortLogin: 'La contrasenya ha de tenir almenys 6 caràcters.',
      passTooShortReg: 'La contrasenya ha de tenir almenys 12 caràcters per ser segura.',
      show: 'Mostrar',
      hide: 'Amagar',
      enterBtn: 'Entrar',
      continueGuest: 'Continuar sense iniciar sessió',
      noAccount: 'No tens compte? Registra’t',
      regTitle: 'Crear un compte',
      regSub: 'Uneix-te a Ctrl+Me. Els camps marcats amb * són obligatoris.',
      createPassLabel: 'Crea una contrasenya',
      passHintDefault: 'Fes servir almenys 12 caràcters amb lletres, números i símbols.',
      passHintStrong: 'Longitud segura assolida (+12 caràcters).',
      gdprCheckPrefix: 'He llegit la informació sobre',
      gdprCheckLink: 'protecció de dades',
      gdprRequired: 'Has d’acceptar la informació sobre protecció de dades per registrar-te.',
      registerBtn: 'Registrar-me',
      hasAccount: 'Ja tens compte? Inicia sessió',
    },
    privacy: {
      eyebrow: 'Informació en lectura fàcil · Reglament General de Protecció de Dades (RGPD)',
      title: 'Sobre protecció de dades',
      mainHeading: 'Les teves dades són teves',
      mainIntro: 'Les dades que escrius a les avaluacions s’usen només per fer la comprovació i mostrar-te el resultat.',
      p1Title: '1. No les emmagatzemem sense el teu permís',
      p1Desc: 'Les dades del test només es desen al teu historial local si tens una sessió iniciada. Sense compte, quan acaba la comprovació, no conservem aquesta informació.',
      p2Title: '2. No les venem',
      p2Desc: 'No venem les dades de les avaluacions a empreses ni les fem servir per enviar-te publicitat.',
      p3Title: '3. Tu decideixes què compartir',
      p3Desc: 'Pots fer servir totes les avaluacions sense crear un compte. No introdueixis contrasenyes ni dades d’altres persones.',
      motto: 'Comparteix el mínim. Protegeix el que importa.',
      gdprTitle: 'El RGPD et protegeix',
      gdprDesc1: 'Tens dret a saber per a què s’usen les teves dades i a rebre informació clara i comprensible.',
      gdprDesc2: 'Quan una entitat desa dades personals, pots demanar-hi accés, corregir-les o sol·licitar-ne l’eliminació en qualsevol moment.',
      rememberTitle: 'Recorda',
      rememberDesc: 'Aquesta explicació es refereix a les dades analitzades als tests. Crear un compte requereix un tractament local del correu electrònic per vincular el teu historial.',
    },
    team: {
      eyebrow: 'Grup J · Grau en Enginyeria Informàtica (URJC)',
      title: 'Equip Ctrl+Me',
      roles: [
        'Arquitectura d’Informació',
        'Recerca d’Usuaris',
        'Disseny d’Interacció i Accessibilitat',
        'Desenvolupament Frontend',
      ],
    },
    guestGuard: {
      badge: 'Mode Convidat',
      title: 'Vols descartar els resultats temporals?',
      desc: 'En navegar sense compte iniciat, les dades analitzades en aquesta sessió s’eliminen en sortir per protegir la teva privacitat.',
      loginBtn: 'Inicia sessió per desar pròxims tests',
      discardBtn: 'Sortir i netejar resultats',
      stayBtn: 'Romandre als resultats',
    },
    glossaryModal: {
      badge: 'Accessibilitat Cognitiva · Lectura Fàcil',
      title: 'Glossari de Termes Digitals',
      searchPlaceholder: 'Cerca terme (ex. WHOIS, 2FA, empremta passiva...)',
      exampleLabel: 'Exemple pràctic:',
      listenTerm: 'Escoltar definició',
      emptySearch: 'No s’han trobat termes amb aquesta cerca.',
    },
    toasts: {
      langUpdated: 'Idioma actualitzat a',
      darkOn: 'Mode fosc activat.',
      lightOn: 'Mode clar activat.',
      contrastOn: 'Mode Alt Contrast AAA activat.',
      contrastOff: 'Contrast estàndard restaurat.',
      motionOn: 'Animacions reduïdes.',
      motionOff: 'Animacions activades.',
      speechStart: 'Reproduint lectura en veu alta.',
      speechStop: 'Lectura aturada.',
      speechUnavailable: 'La síntesi de veu no està disponible en aquest navegador.',
      loggedInAs: 'Sessió iniciada com a',
      loggedOut: 'Has tancat sessió correctament.',
      recordDeleted: 'Registre eliminat de l’historial.',
      guestCleared: 'Resultats temporals eliminats.',
      checkForm: 'Revisa els camps obligatoris i corregeix els correus marcats.',
    },
  },

  EU: {
    ui: {
      back: 'Atzera',
      menu: 'Menua',
      glossary: 'Glosarioa',
      glossaryEasy: 'Glosario Erraza',
      settings: 'Ezarpenak',
      login: 'Saioa hasi',
      register: 'Erregistratu',
      logout: 'Saioa itxi',
      guestMode: 'Gonbidatu modua',
      myResults: 'Nire emaitzak',
      footerTagline: 'Zure nortasun digitala, zure kontrolpean',
      privacyLink: 'Datuen babesa',
      teamLink: 'Taldea',
      a11yFooterLink: 'Irisgarritasuna eta Lasterbideak',
      tabHome: 'Hasiera',
      tabGuide: 'Gida',
      tabTests: 'Testak',
      tabHistory: 'Historia',
      tabSettings: 'Ezarpenak',
      skipToContent: 'Joan eduki nagusira',
      close: 'Itxi',
      themeToDark: 'Modu ilunera aldatu',
      themeToLight: 'Modu argira aldatu',
    },
    nav: {
      home: 'Hasiera',
      guide: 'Gida Digitala',
      info: 'Informazioa eta Arriskuak',
      shortInfo: 'Informazioa',
      tg: 'Ohituren ebaluazioa',
      shortTg: 'Diagnostikoa',
      te: 'Datuen auditoria',
      shortTe: 'Eskanerra',
      history: 'Historia',
    },
    home: {
      eyebrow: 'Zure nortasun digitala, zure kontrolpean',
      title: 'Ulertu eta babestu zure aztarna interneten.',
      sub: 'Konplikaziorik gabe. Ezagutu zure aztarna digitala, aurkitu arriskuak eta ikasi partekatzen duzuna babesten.',
      ctaPrimary: 'Ohituren ebaluazioa',
      ctaSecondary: 'Datuen auditoria',
      showcaseCaption: 'Irakurketa errazeko diagnostikoa, % 100 pribatua',
      showcasePoints: [
        'Berehalako egiaztapena erregistratu gabe',
        'Urrats praktikoak denbora errealeko puntuazioarekin',
        'Kontraste altua eta ahots bidezko irakurketa',
      ],
      card1Tag: '01 · Gida Digitala',
      card1Desc: 'Lau bideo-pilula interneten zaintzeko azpitituluekin, transkripzioarekin eta glosario errazarekin.',
      card1Link: 'Gida esploratu',
      card2Tag: '02 · Informazioa eta Arriskuak',
      card2Desc: 'Ulertu zer erakusten duen zure nortasun digitalak eta kontsultatu termino teknikoak modu errazean.',
      card2Link: 'Informazioa kontsultatu',
      card3Tag: '03 · Zure pribatutasuna garrantzitsua da',
      card3Desc: 'Ezagutu nola tratatzen ditugun testetako datuak. Zuk erabakitzen duzu emaitzak gorde ala ez.',
      card3Link: 'Datuen babesari buruz',
      trustStrip: 'Hasi saioa hasi gabe · Ikasi zure erritmoan · Irakurketa errazeko informazioa · Teklatu-lasterbideak (?)',
    },
    glossary: [
      {
        key: 'huella_digital',
        term: 'Aztarna digitala',
        plain: 'Internet erabiltzean uzten duzun informazio-arrastoa da: igotzen dituzun argazkiak, idazten dituzun iruzkinak eta bisitatzen dituzun webguneak.',
        example: 'Zure izena Googlen bilatzen baduzu eta foro bateko iruzkin zahar bat agertzen bada, hori zure aztarna digitala da.',
      },
      {
        key: 'huella_pasiva',
        term: 'Aztarna pasiboa',
        plain: 'Webguneek eta aplikazioek zuk idatzi gabe automatikoki biltzen dituzten datuak dira, hala nola gutxi gorabeherako kokapena edo mugikor mota.',
        example: 'Cookieak konfiguratu gabe onartzen dituzunean, webguneek zer orri ikusten dituzun gordetzen dute iragarkiak erakusteko.',
      },
      {
        key: '2fa',
        term: '2FA (Bi urratseko egiaztapena)',
        plain: 'Zure kontuetarako bigarren sarraila bat da. Pasahitzaz gain, zure telefonora soilik iristen den aldi baterako kode bat eskatzen du.',
        example: 'Norbaitek zure pasahitza asmatu arren, ezingo da zure postan sartu mugikorreko 6 digituko koderik gabe.',
      },
      {
        key: 'whois',
        term: 'WHOIS (Domeinuen erregistro publikoa)',
        plain: 'Interneteko gida publiko bat da, non edonork kontsulta dezakeen nork erregistratu duen webgune bat pribatutasuna aktibatzen ez bada.',
        example: '"nireizena.eus" erosten baduzu eta WHOIS pribatutasuna aktibatzen ez baduzu, zure posta pertsonala ikusgai gera daiteke.',
      },
      {
        key: 'ia_generativa',
        term: 'AA Sortzailea (IA Generativa)',
        plain: 'Ematen dizkiezun jarraibideetatik abiatuta testuak idazteko, irudiak sortzeko edo ahotsak imitatzeko gai diren adimen artifizialeko programak dira.',
        example: 'ChatGPT bezalako tresnek idazten duzuna gorde dezakete historia desaktibatzen ez baduzu.',
      },
      {
        key: 'anonimizar',
        term: 'Datuak anonimizatu',
        plain: 'Testu bat partekatu aurretik benetako izenak, NANa, telefonoak edo helbideak ezabatzea edo aldatzea da, inork jakin ez dezan nor den.',
        example: '"A Bezeroa" idaztea "Ane Agirre, NAN 12345678Z" idatzi beharrean AA bati laburpen bat eskatu aurretik.',
      },
      {
        key: 'phishing',
        term: 'Phishing (Ordezkapena)',
        plain: 'Posta, SMS edo mezu bidezko iruzurra da, non norbaitek zure bankuaren edo enpresa ezagun baten itxura hartzen duen zure gakoak lapurtzeko.',
        example: '"Zure paketea atxikita dago, sakatu hemen eta sartu zure txartela" dioen SMS faltsu bat.',
      },
      {
        key: 'rgpd',
        term: 'DBEO / RGPD (Datuen Babesa)',
        plain: 'Zure intimitatea babesten duen Europako legea da, eta zure datuak nork dituen jakiteko, zuzentzeko edo ezabatzeko eskubidea ematen dizu.',
        example: 'Online denda bati zure kontua eta datu pertsonalak ezabatzeko eska diezaiokezu erabiltzeari uzten diozunean.',
      },
    ],
    guide: {
      title: 'Gida Digitala',
      sub: 'Ikasi zeure burua babesten, urratsez urrats. Bideo guztiek azpitituluak, transkripzioa eta irakurketa errazeko terminoak dituzte.',
      chapterPrefix: 'Gida Digitala · Kapitulua',
      playingPrefix: 'Kapitulua erreproduzitzen',
      closePlayer: 'Itxi erreproduzitzailea',
      playBtn: 'Erreproduzitu pilula',
      pauseBtn: 'Pausatu bideoa',
      listenBtn: 'Entzun narrazioa',
      stopListenBtn: 'Gelditu narrazioa',
      captionLiveLabel: 'Denbora errealeko azpitituluak',
      ccBtn: 'Azpitituluak (CC)',
      transcriptBtn: 'Testu-transkripzioa',
      keyTermsLabel: 'Irakurketa errazeko termino gakoak:',
      modules: [
        {
          id: 1,
          chapter: '01',
          title: '1. Nortasuna eta aztarna digitala',
          duration: '01:45',
          summary: 'Partekatzen duzuna eta internetek zutaz gogoratzen duena.',
          terms: ['huella_digital', 'huella_pasiva'],
          captions: [
            '[00:00] Erregistro, iruzkin edo argazki bakoitzak aztarna iraunkorra sortzen du.',
            '[00:35] Datu aktiboak eta aztarna pasiboa bereizten ditugu.',
            '[01:15] Bilatu zure izena kakotx artean nabigatzaile batean zure ikusgarritasuna egiaztatzeko.',
          ],
          transcript: 'Zure nortasun digitalak kontzienteki partekatzen duzuna eta aztarna pasiboaren arrastoak biltzen ditu. Berrikusi aldian-aldian zure izenarekin lotuta agertzen den informazioa.',
        },
        {
          id: 2,
          chapter: '02',
          title: '2. AA Sortzailearen arriskuak',
          duration: '02:10',
          summary: 'Ezagutu eduki faltsuak eta babestu zure datuak.',
          terms: ['ia_generativa', 'anonimizar'],
          captions: [
            '[00:00] Ez itsatsi inoiz pasahitzik, NANik edo dokumentu pribaturik AAko txatetan.',
            '[00:45] Desaktibatu ezarpenetan zure historia ereduak entrenatzeko erabiltzea.',
            '[01:30] Egiaztatu beti audio edo bideoen iturria birbidali aurretik.',
          ],
          transcript: 'AA sortzaileko tresnek kontsultak gorde ditzakete. Anonimizatu beti edozein datu pertsonal prozesatu aurretik.',
        },
        {
          id: 3,
          chapter: '03',
          title: '3. Pasahitzak eta bi urratseko egiaztapena (2FA)',
          duration: '01:55',
          summary: 'Gehitu bigarren segurtasun-hesi bat zure kontuei.',
          terms: ['2fa', 'phishing'],
          captions: [
            '[00:00] Pasahitz bat berrerabiltzeak arriskuan jartzen ditu gainerako kontu guztiak.',
            '[00:50] Erabili gutxienez 12 karaktereko gako bakarrak letrekin, zenbakiekin eta ikurrekin.',
            '[01:25] Aktibatu bi urratseko egiaztapena (2FA) zure postan eta bankuan.',
          ],
          transcript: 'Konbinatu pasahitz luze eta bakarrak bi urratseko aplikazio autentifikatzaile batekin (2FA) eta ez fidatu phishing mezuez.',
        },
        {
          id: 4,
          chapter: '04',
          title: '4. Pribatutasuna sare sozialetan',
          duration: '02:00',
          summary: 'Erabaki nork ikus dezakeen partekatzen duzuna.',
          terms: ['huella_digital', 'rgpd'],
          captions: [
            '[00:00] Konfiguratu zure profil sozialak pribatu gisa sarbidea mugatzeko.',
            '[00:40] Aktibatu argazkietako etiketen eskuzko onarpena.',
            '[01:20] Kendu erabiltzen ez dituzun hirugarrenen aplikazioen baimenak.',
          ],
          transcript: 'Berrikusi zure sare sozialen ikusgarritasun-ezarpenak eta baliatu zure DBEO eskubideak kontu zaharrak ezabatzeko.',
        },
      ],
    },
    info: {
      title: 'Informazioa eta Arriskuak',
      sub: 'Zure nortasun digitala interneten zutaz hitz egiten duen datu multzoa da. Ikasi zaintzen.',
      catTag: 'Kategoria',
      glossarySectionTitle: 'Irakurketa Errazeko Glosario Azkarra',
      glossarySectionSub: 'Sakatu edozein termino tekniko bere azalpen erraza entzuteko edo irakurtzeko.',
      bannerTitle: 'Bihurtu informazioa ekintza',
      bannerDesc: 'Egin Ohituren ebaluazioa zure egungo maila ezagutzeko eta hurrengo urratsa aurkitzeko.',
      columns: [
        {
          id: 'personal',
          num: '01',
          title: 'Informazio pertsonala',
          items: [
            { label: 'Izena eta abizenak', desc: 'Zu aurkitzen edo zure nortasuna ordezkatzen lagun dezakete direktorio irekietan agertzen badira.' },
            { label: 'Web domeinuaren izena', desc: 'Webgune bat zure benetako nortasunarekin lot dezake WHOIS pribatutasuna aktibo ez badu.' },
            { label: 'Posta eta mezularitza', desc: 'Ez argitaratu zure posta edo telefonoa beharrik gabe; partekatu ezinbesteko datuak soilik.' },
          ],
        },
        {
          id: 'social',
          num: '02',
          title: 'Informazio soziala',
          items: [
            { label: 'Profilak eta kontaktuak', desc: 'Berrikusi nork ikus ditzakeen zure argitalpenak eta konexioen zerrenda plataforma bakoitzean.' },
            { label: 'Argazkiak eta etiketak', desc: 'Eskatu baimena besteen argazkiak partekatu aurretik eta aktibatu etiketen onarpena.' },
            { label: 'Argitalpen zaharrak', desc: 'Jendaurrean erakutsi nahi ez duzun informazio pertsonala edo laborala erakuts dezakete.' },
          ],
        },
        {
          id: 'habits',
          num: '03',
          title: 'Ohiturak eta portaerak',
          items: [
            { label: 'Kokapena eta errutinak', desc: 'Ez partekatu denbora errealean non zauden ezta ohiko ordutegiak ere.' },
            { label: 'Pasahitzak eta 2FA', desc: 'Konfiguratu profilak pribatu gisa, erabili gako desberdin bat kontu bakoitzean eta aktibatu 2FA.' },
            { label: 'Adimen artifiziala', desc: 'Ez sartu datu pertsonalik anonimizatu gabe AA tresnetan.' },
          ],
        },
      ],
    },
    tg: {
      title: 'Ohituren ebaluazioa',
      sub: 'Ezagutu zure ohitura digitalak. Ez duzu zure izena edo posta adierazi behar.',
      stepLabel: '{step}. urratsa 3tik',
      completedLabel: '% {pct} osatuta',
      steps: ['1. Soziala', '2. AA', '3. Pertsonala'],
      q1: 'Zein maiztasunekin erabiltzen dituzu sare sozialak? *',
      q1Opts: [
        { val: 'poco', label: 'Egunean 30 min baino gutxiago' },
        { val: 'moderado', label: 'Egunean 1 eta 2 ordu artean' },
        { val: 'mucho', label: 'Egunean 3 ordu baino gehiago' },
      ],
      q2: 'Gutxi gorabehera zenbat argitalpen ikusgai dituzu? *',
      q3: 'Zure profil nagusiak pribatu gisa konfiguratuta dituzu? *',
      q3Opts: [
        { val: 'si', label: 'Bai, onartutako kontaktuak soilik' },
        { val: 'no', label: 'Ez, profil publikoak dira' },
      ],
      q4: 'Datu pertsonalak edo dokumentu pribatuak sartzen dituzu AA tresnetan? *',
      q4Opts: [
        { val: 'nunca', label: 'Ez dut inoiz informazio pertsonal edo konfidentzialik sartzen' },
        { val: 'aveces', label: 'Noizean behin anonimizatu gabeko testuak igotzen ditut' },
        { val: 'frecuente', label: 'Maiz partekatzen ditut benetako dokumentuak edo datuak' },
      ],
      q5: 'AAk sortutako irudien, audioen edo albisteen benetakotasuna egiaztatzen duzu? *',
      q5Opts: [
        { val: 'si', label: 'Bai, beti egiaztatzen dut iturria' },
        { val: 'no', label: 'Ez dut jatorria egiaztatu ohi' },
      ],
      q6: 'Pasahitz bera berrerabiltzen duzu zerbitzu desberdinetan? *',
      q6Opts: [
        { val: 'nunca', label: 'Pasahitz bakar eta luzea erabiltzen dut kontu bakoitzerako' },
        { val: 'algunas', label: 'Pasahitza errepikatzen dut bigarren mailako kontuetan' },
        { val: 'siempre', label: 'Pasahitz bera erabiltzen dut zerbitzu gehienetan' },
      ],
      q7: 'Bi urratseko egiaztapena (2FA) aktibatuta daukazu? *',
      q7Opts: [
        { val: 'todas', label: 'Posta nagusian, bankuan eta sareetan aktibatuta' },
        { val: 'algunas', label: 'Online bankuan soilik' },
        { val: 'ninguna', label: 'Une honetan desaktibatuta' },
      ],
      reviewNote: 'Zure erantzunak berrikus ditzakezu bidali aurretik.',
      validationAlertTitle: 'Erantzun derrigorrezko galderei jarraitu aurretik:',
      missingOptionMsg: 'Aukera bat hautatu behar duzu erantzuteko.',
      prevBtn: 'Aurrekoa',
      nextBtn: 'Hurrengoa',
      finishBtn: 'Amaitu ebaluazioa',
      sideTitle: 'Zure abiapuntua',
      side1Title: '01 · Soziala',
      side1Desc: 'Partekatzen duzuna eta nork ikus dezakeen.',
      side2Title: '02 · AA',
      side2Desc: 'Nola erabiltzen duzun adimen artifiziala.',
      side3Title: '03 · Pertsonala',
      side3Desc: 'Nola babesten dituzun zure pribatutasuna eta kontuak.',
      zkTitle: 'Zero-Knowledge Pribatutasuna',
      zkDesc: 'Saioa hasita ez baduzu, ez ditugu gordetzen edo saltzen sartzen dituzun datuak.',
    },
    te: {
      title: 'Datuen auditoria',
      sub: 'Berrikusi zure esposizio digitala. * ikurra duten eremuak derrigorrezkoak dira.',
      block1Tag: '01 Blokea',
      block1Title: '01 · Pertsonala',
      block2Tag: '02 Blokea',
      block2Title: '02 · Soziala',
      nameLabel: 'Izena',
      namePlaceholder: 'Sartu zure izena',
      ageLabel: 'Adina',
      optionalTag: '(aukerakoa)',
      agePlaceholder: 'Adina (14-120)',
      surnameLabel: 'Abizenak',
      surnamePlaceholder: 'Sartu zure abizenak',
      emailsLabel: 'Posta elektronikoak',
      emailsHint: 'Posta bat lerroko',
      emailsValidMsg: '{n} posta elektroniko baliozko formatuarekin.',
      emailsRequired: 'Sartu gutxienez posta elektroniko bat aztertzeko.',
      nameRequired: 'Izena derrigorrezkoa da.',
      surnameRequired: 'Abizenak derrigorrezkoak dira.',
      ageInvalid: 'Sartu 14 eta 120 urte arteko baliozko adina.',
      domainInvalid: 'Sartu espaziorik gabeko baliozko domeinua (adib. adibidea.eus).',
      linePrefix: 'Lerroa',
      errNoAt: '"@" ikurra falta da.',
      errNoUser: '"@" aurretik erabiltzaile-izena falta da.',
      errNoDot: 'Domeinuaren luzapena falta da (adib. .com edo .eus).',
      errInvalidFormat: 'Domeinuaren formatua ez da baliozkoa.',
      nickLabel: 'Ezizena edo nick-a',
      nickHelpAria: 'Ezizenari buruzko azalpena',
      nickTooltip: 'Ezizena edo nick-a sare sozialetan, foroetan edo plataforma digitaletan erabiltzen duzun erabiltzaile-izen publikoa da.',
      nickPlaceholder: 'Adib.: nire_ezizena',
      domainLabel: 'Domeinuaren izena',
      domainPlaceholder: 'Adib.: adibidea.eus',
      privacyNoteTitle: 'Partekatu egiaztatu nahi dituzun datuak soilik.',
      privacyNoteDesc: 'Ez sartu pasahitzik ezta hirugarrenen informaziorik. Datuak berehala aztertzen dira.',
      submitBtn: 'Aztertu esposizioa',
    },
    results: {
      tgHeader: 'Ohituren ebaluazioaren emaitza',
      teHeader: 'Zure esposizio digitala',
      savedNote: 'Automatikoki gorde da zure Historian.',
      updatedNote: 'Aurrerapena eguneratu da zure Historian.',
      guestNote: 'Saioko aldi baterako emaitza. Hasi saioa historia gorde nahi baduzu.',
      good: 'Ona',
      improvable: 'Hobetzekoa',
      poor: 'Kaskarra',
      notExposed: 'EZ dago ikusgai',
      exposed: 'Ikusgai',
      riskLow: 'Arrisku Baxua',
      riskMod: 'Arrisku Ertaina',
      riskHigh: 'Arrisku Altua',
      indicatorsSafe: '{safe} / {total} adierazle esposiziorik gabe',
      auditTransparencyTitle: 'Gardentasun-oharra: tokiko auditoria hezitzailea (Zero-Knowledge)',
      auditTransparencyDesc: 'Eskaner honek % 100 tokiko ebaluazio hezitzailea egiten du zure nabigatzailean, sartutako adierazleen esposizio potentzialari buruz. Ez ditu zure datuak kanpoko zerbitzarietara bidaltzen eta ez ditu zuzeneko filtrazioen datu-baseak kontsultatzen; beraz, emaitza on batek ez du zerbitzu ofizialetako egiaztapena ordezkatzen.',
      recHeading: 'Gomendatutako ekintzak',
      recSubTG: 'Markatu osatutako urratsak puntuazioa denbora errealean igotzeko eta zabaldu "Sakondu" gidak eta tutorialak ikusteko.',
      recSubTE: 'Markatu osatutako urrats bakoitza puntuazioa berehala igotzeko eta zabaldu "Sakondu" gida zehatzetara sartzeko.',
      stepsProgress: '{done} / {total} urrats osatuta',
      pointsGainBadge: '+{pts} puntu',
      pointsEarnedBadge: '+{pts} puntu lortuta',
      bonusAppliedNote: '+{pts} puntu gehitu dira osatutako urratsengatik',
      showDetail: 'Sakondu',
      hideDetail: 'Ezkutatu xehetasuna',
      continueAudit: 'Jarraitu Datuen auditoriarekin',
      consultGuide: 'Kontsultatu Gida Digitala',
      viewHistory: 'Ikusi Historia',
      repeatTest: 'Errepikatu ebaluazioa',
      repeatAudit: 'Errepikatu auditoria',
      backHome: 'Itzuli hasierara',
      pwdTitle: 'Pasahitz seguruaren egiaztatzaile interaktiboa',
      pwdLocal: 'Tokiko prozesamendua',
      pwdPlaceholder: 'Idatzi probako pasahitz bat (+12 karaktere, maiuskulak, zenbakiak eta ikurrak)',
      pwdDefault: 'Sartu adibide-gako bat bere sendotasun-maila berehala egiaztatzeko.',
      pwdLow: 'Maila baxua: handitu luzera gutxienez 12 karakterera.',
      pwdMed: 'Maila ertaina: konbinatu maiuskulak, minuskulak, zenbakiak eta ikurrak.',
      pwdHigh: 'Maila optimoa: kontu kritikoetarako pasahitz sendo egokia.',
      pwdRuleLen: '12+ karaktere',
      pwdRuleCase: 'Maiusk. eta minusk.',
      pwdRuleNum: 'Zenbakiak',
      pwdRuleSym: 'Ikurrak',
      catPrivacy: 'Pribatutasuna',
      catFootprint: 'Aztarna digitala',
      catSecurity: 'Kontuaren segurtasuna',
      catAI: 'AAren erabilera',
      advicePrivacyGood: 'Mantendu zure profilak eta baimenak berrikusita.',
      advicePrivacyBad: 'Konfiguratu zure profil sozialak pribatu gisa.',
      adviceFootprintGood: 'Argitalpen kopuru kontrolatua mantentzen duzu.',
      adviceFootprintBad: 'Berrikusi eta artxibatu argitalpen zaharrak.',
      adviceSecurityGood: 'Gako bakarrak eta bi urratseko egiaztapena (2FA) aktibo.',
      adviceSecurityBad: 'Aktibatu bi urratseko egiaztapena (2FA).',
      adviceAIGood: 'Ez partekatu informazio sentikorrik.',
      adviceAIBad: 'Anonimizatu zure datuak AA tresnak kontsultatu aurretik.',
      findNick: 'Ezizena edo nick-a',
      findFullname: 'Izena eta abizenak',
      findEmail: 'Posta elektronikoa',
      findDomain: 'Domeinuaren izena',
      notProvided: 'Ez da adierazi',
      nickExposedSummary: 'Berrikusi ezizen honekin lotutako profilen ikusgarritasuna.',
      nickSafeSummary: 'Ez da esposizio publikorik detektatu ezizen honetarako.',
      nameSafeSummary: 'Ez da esposizio kritikorik detektatu direktorio publikoetan.',
      emailExposedSummary: 'Kanpoko filtrazio zahar batean detektatua; indartu zure kredentzialak.',
      emailSafeSummary: 'Mantendu bi urratseko egiaztapena aktibatuta zure postan.',
      domainExposedSummary: 'Saihestu harremanetarako datu pertsonalak argitaratzea {domain} domeinuko WHOISean.',
      domainSafeSummary: 'Ez dago web domeinurik ikusgai.',
      resolvedActionSummary: 'Gomendatutako ekintza guztiak osatuta.',
    },
    actions: {
      habits: {
        privacy: {
          title: 'Konfiguratu zure profil sozialak modu pribatuan',
          summary: 'Mugatu nork ikus ditzakeen zure argitalpenak, jarraitzaileen zerrenda eta harremanetarako datuak.',
          detail: 'Sartu Ezarpenak > Pribatutasuna atalean sare sozial bakoitzean, aktibatu modu pribatua eta desaktibatu bilatzaileen indexazioa.',
          resourceLabel: 'Meta Pribatutasun Zentroa (profilak eta ikusgarritasuna)',
          resourceType: 'guide',
        },
        footprint: {
          title: 'Berrikusi eta artxibatu argitalpen zaharrak',
          summary: 'Murriztu esposizio historikoa ikusgai dagoen eduki zaharra ezabatuz edo artxibatuz.',
          detail: 'Erabili sare sozialen jarduera-erregistroa aurreko urteetako argitalpenak artxibatzeko eta aktibatu etiketen berrikuspena.',
          resourceLabel: 'Aztarna digitalari buruzko gida ofiziala (INCIBE)',
          resourceType: 'guide',
        },
        security: {
          title: 'Aktibatu bi urratseko egiaztapena (2FA) eta pasahitz bakarrak',
          summary: 'Gehitu bigarren egiaztapen-hesi bat zure posta nagusian eta kontu kritikoetan.',
          detail: 'Ez berrerabili pasahitzik. Sortu 12+ karaktereko pasahitzak eta lotu aplikazio autentifikatzaile bat (2FA).',
          resourceLabel: 'Google Segurtasun Zentroa (2FA eta kontuak)',
          resourceType: 'guide',
        },
        ai: {
          title: 'Anonimizatu informazio sentikorra AA erabili aurretik',
          summary: 'Saihestu benetako izenak, NANa, helbideak edo dokumentu pribatuak AA txatetan sartzea.',
          detail: 'Ordeztu identifikazio-datu oro etiketa generikoekin eta desaktibatu ereduen entrenamendua.',
          resourceLabel: 'Pribatutasun eta AA gida (AEPD)',
          resourceType: 'guide',
        },
      },
      audit: {
        nick: [
          {
            title: 'Mugatu zure ezizenaren ikusgarritasuna profil publikoetan',
            summary: 'Saihestu zure ohiko identifikatzaileak foroen eta sareen arteko kontuak gurutzatzea.',
            detail: 'Berrikusi ezizen hau erabiltzen duzun plataformetako pribatutasun-ezarpenak.',
            resourceLabel: 'Meta eta Instagram Pribatutasun Zentroa',
            resourceType: 'guide',
          },
          {
            title: 'Deslotu zure profila kanpoko bilatzaileetatik',
            summary: 'Eragotzi zure profila zuzenean agertzea Googlen edo Bingen zure ezizena bilatzean.',
            detail: 'Desaktibatu bilatzaileen indexazioa plataforma bakoitzaren pribatutasun-ezarpenetatik.',
            resourceLabel: 'Aztarna digitalari buruzko gida ofiziala (INCIBE)',
            resourceType: 'guide',
          },
        ],
        fullname: [
          {
            title: 'Egin zure izen osoaren aldizkako bilaketak',
            summary: 'Gainbegiratu zer direktoriok, buletinek edo profilek erakusten duten zure benetako izena.',
            detail: 'Bilatu zure izen-abizenak kakotx artean leiho pribatu batean eta baliatu ezabatzeko eskubidea (DBEO).',
            resourceLabel: 'Eskubide digitalei buruzko gida (AEPD)',
            resourceType: 'guide',
          },
        ],
        email: [
          {
            title: 'Berritu kaltetutako postaren pasahitza (+12 karaktere)',
            summary: 'Saihestu kredentzialak betetzeagatiko sarbidea zure posta filtrazioetan agertu bazen.',
            detail: 'Aldatu berehala posta elektronikoaren eta konbinazio bera erabili duzun edozein zerbitzuren gakoa.',
            resourceLabel: 'Kontuen babesa Google Safety Center-en',
            resourceType: 'guide',
          },
          {
            title: 'Aktibatu bi urratseko egiaztapena (2FA) zure postan',
            summary: 'Babestu gainerako zerbitzuak berreskuratzeko balio duen kontu nagusia.',
            detail: 'Gaitu bi urratseko autentifikazioa aplikazio autentifikatzaile edo segurtasun-giltza baten bidez.',
            resourceLabel: 'Pasahitz eta 2FA gida (INCIBE)',
            resourceType: 'guide',
          },
        ],
        domain: [
          {
            title: 'Gaitu WHOIS pribatutasun-babesa zure domeinuan',
            summary: 'Ezkutatu zure posta, telefonoa eta helbidea domeinuaren erregistro publikoetan.',
            detail: 'Sartu zure domeinu-erregistratzailearen kontrol-panelean eta aktibatu WHOIS/RDAP pribatutasuna.',
            resourceLabel: 'Datuen babesari buruzko gida ofizialak (AEPD)',
            resourceType: 'guide',
          },
        ],
      },
    },
    history: {
      guestTitle: 'Ebaluazioen Historia',
      guestDesc: 'Hasi saioa zure kontuarekin ebaluazioak automatikoki gordetzeko, zure bilakaera jarraitzeko eta hobekuntza-urratsak osatzeko.',
      createAccountBtn: 'Sortu kontua',
      title: 'Historia eta Aurrerapenaren Jarraipena',
      activeAccount: 'Kontu aktiboa:',
      savedCountOne: 'ebaluazio gordeta',
      savedCountMany: 'ebaluazio gordeta',
      newEvalBtn: 'Ebaluazio berria',
      newAuditBtn: 'Auditoria berria',
      emptyTitle: 'Oraindik ez duzu ebaluaziorik erregistratuta',
      emptyDesc: 'Ohituren ebaluazioa edo Datuen auditoria saioa hasita osatzean, emaitza hemen agertuko da automatikoki.',
      firstEvalBtn: 'Egin lehen ebaluazioa',
      evoTitle: 'Zure puntuazioaren bilakaera',
      evoLatest: 'Azken puntuazioa',
      evoBest: 'Marka onena',
      evoDeltaUp: '+{delta} puntu aurrekoarekin alderatuta',
      evoDeltaDown: '{delta} puntu aurrekoarekin alderatuta',
      evoDeltaSame: 'Aldaketarik gabe aurrekoarekin alderatuta',
      evoSingleNote: 'Egin bigarren ebaluazio bat bilakaeraren konparazioa ikusteko.',
      tableEval: 'Egindako ebaluazioa',
      tableScore: 'Puntuazioa',
      tableSteps: 'Hobekuntzak',
      tableDate: 'Data',
      tableActions: 'Ekintzak',
      reopenBtn: 'Ikusi eta hobetu',
      deleteBtn: 'Ezabatu',
      confirmDeleteBtn: 'Ezabatzea berretsi?',
      confirmBtn: 'Berretsi',
      cancelBtn: 'Utzi',
    },
    settings: {
      badge: 'WCAG 2.1 AA / AAA · Pertsonalizazioa',
      title: 'Irisgarritasuna, Ezarpenak eta Lasterbideak',
      appearanceTitle: 'Itxura eta Gai bisuala',
      lightMode: 'Modu Argia',
      darkMode: 'Modu Iluna',
      fontSizeLabel: 'Testuaren tamaina',
      font100: '100% Estandarra',
      font115: '115% Handia',
      font130: '130% Oso handia',
      highContrastTitle: 'Kontraste altua AAA',
      highContrastDesc: 'Kontraste maximoko ertzak eta testua',
      reducedMotionTitle: 'Mugimendua murriztu',
      reducedMotionDesc: 'Animaziorik eta konfeti mugikorrik gabe',
      ttsTitle: 'Pantailaren irakurketa ozenki',
      ttsListen: 'Entzun pantaila',
      ttsStop: 'Gelditu irakurketa',
      shortcutsTitle: 'Teklatu-lasterbideak eta nola funtzionatzen duten',
      shortcutsHowTo: 'Sakatu adierazitako konbinazioa edozein pantailatik (ez dira aktibatzen formulario batean idazten ari zaren bitartean). Windows/Linuxen Alt erabili; macOSen Option (⌥).',
      shortcutsToggleLabel: 'Aktibatu teklatu-lasterbide globalak',
      doneBtn: 'Eginda',
      shortcutsList: [
        { keys: ['Alt', '1'], desc: 'Joan Hasierako pantailara' },
        { keys: ['Alt', '2'], desc: 'Ireki Gida Digitala (bideo-pilulak)' },
        { keys: ['Alt', '3'], desc: 'Ireki Informazioa eta Arriskuak' },
        { keys: ['Alt', '4'], desc: 'Hasi Ohituren ebaluazioa' },
        { keys: ['Alt', '5'], desc: 'Hasi Datuen auditoria' },
        { keys: ['Alt', '6'], desc: 'Kontsultatu Historia eta aurrerapena' },
        { keys: ['Alt', 'G'], desc: 'Ireki Irakurketa Errazeko Glosarioa' },
        { keys: ['Alt', 'D'], desc: 'Aldatu Modu Ilunaren eta Modu Argiaren artean' },
        { keys: ['Alt', 'C'], desc: 'Aktibatu edo desaktibatu AAA Kontraste Altua' },
        { keys: ['Alt', 'L'], desc: 'Irakurri ozenki uneko pantaila (Alt + S gelditzen du)' },
        { keys: ['Alt', 'A'], desc: 'Ireki Ezarpenak eta Lasterbideak panela' },
        { keys: ['Alt', 'B'], desc: 'Itzuli aurreko pantailara' },
        { keys: ['?'], desc: 'Erakutsi azkar lasterbideen gida hau' },
        { keys: ['Esc'], desc: 'Itxi leiho gainerakorrak, glosarioa edo menua' },
      ],
    },
    auth: {
      loginHeroTitle: 'Hartu berriro zure nortasun digitalaren kontrola.',
      loginHeroSub: 'Ikasi, berrikusi zure ohiturak eta ulertu interneten partekatzen duzunaren arriskuak.',
      regHeroTitle: 'Eman lehen urratsa bizitza digital seguruago baterantz.',
      regHeroSub: 'Gorde zure ebaluazioen historia eta egin pribatutasun-hobekuntzen jarraipena.',
      pillar1: 'Ezagutu zure aztarna digitala',
      pillar2: 'Ikasi Gida Digitalarekin',
      pillar3: 'Babestu zure kontuak',
      loginTitle: 'Saioa hasi',
      loginSub: 'Sartu zure ebaluazioen historia automatikoki gordetzeko.',
      emailLabel: 'Posta elektronikoa',
      emailErr: 'Sartu baliozko posta elektroniko bat (adib. izena@domeinua.eus).',
      emailRequired: 'Posta elektronikoa derrigorrezkoa da.',
      passLabel: 'Pasahitza',
      passRequired: 'Sartu pasahitza jarraitzeko.',
      passTooShortLogin: 'Pasahitzak gutxienez 6 karaktere izan behar ditu.',
      passTooShortReg: 'Pasahitzak gutxienez 12 karaktere izan behar ditu segurua izateko.',
      show: 'Erakutsi',
      hide: 'Ezkutatu',
      enterBtn: 'Sartu',
      continueGuest: 'Jarraitu saioa hasi gabe',
      noAccount: 'Ez duzu konturik? Erregistratu',
      regTitle: 'Sortu kontu bat',
      regSub: 'Batu Ctrl+Me-ra. * ikurra duten eremuak derrigorrezkoak dira.',
      createPassLabel: 'Sortu pasahitz bat',
      passHintDefault: 'Erabili gutxienez 12 karaktere letrekin, zenbakiekin eta ikurrekin.',
      passHintStrong: 'Luzera segurua lortu da (+12 karaktere).',
      gdprCheckPrefix: 'Irakurri dut honi buruzko informazioa:',
      gdprCheckLink: 'datuen babesa',
      gdprRequired: 'Erregistratzeko datuen babesari buruzko informazioa onartu behar duzu.',
      registerBtn: 'Erregistratu',
      hasAccount: 'Baduzu kontua? Saioa hasi',
    },
    privacy: {
      eyebrow: 'Irakurketa errazeko informazioa · Datuak Babesteko Erregelamendu Orokorra (DBEO)',
      title: 'Datuen babesari buruz',
      mainHeading: 'Zure datuak zureak dira',
      mainIntro: 'Ebaluazioetan idazten dituzun datuak egiaztapena egiteko eta emaitza erakusteko soilik erabiltzen dira.',
      p1Title: '1. Ez ditugu gordetzen zure baimenik gabe',
      p1Desc: 'Testeko datuak zure tokiko historian gordetzen dira saioa hasita baduzu soilik. Konturik gabe, egiaztapena amaitzean ez dugu informazio hori gordetzen.',
      p2Title: '2. Ez ditugu saltzen',
      p2Desc: 'Ez dizkiegu ebaluazioetako datuak enpresei saltzen eta ez ditugu publizitatea bidaltzeko erabiltzen.',
      p3Title: '3. Zuk erabakitzen duzu zer partekatu',
      p3Desc: 'Ebaluazio guztiak erabil ditzakezu konturik sortu gabe. Ez sartu pasahitzik ezta beste pertsona batzuen daturik.',
      motto: 'Partekatu gutxienekoa. Babestu garrantzitsua dena.',
      gdprTitle: 'DBEOk babesten zaitu',
      gdprDesc1: 'Zure datuak zertarako erabiltzen diren jakiteko eta informazio argia eta ulergarria jasotzeko eskubidea duzu.',
      gdprDesc2: 'Erakunde batek datu pertsonalak gordetzen dituenean, edozein unetan eska dezakezu sarbidea, zuzenketa edo ezabatzea.',
      rememberTitle: 'Gogoratu',
      rememberDesc: 'Azalpen hau testetan aztertutako datuei dagokie. Kontu bat sortzeak posta elektronikoaren tokiko tratamendua eskatzen du zure historia lotzeko.',
    },
    team: {
      eyebrow: 'J Taldea · Informatika Ingeniaritzako Gradua (URJC)',
      title: 'Ctrl+Me Taldea',
      roles: [
        'Informazioaren Arkitektura',
        'Erabiltzaileen Ikerketa',
        'Interakzio eta Irisgarritasun Diseinua',
        'Frontend Garapena',
      ],
    },
    guestGuard: {
      badge: 'Gonbidatu Modua',
      title: 'Aldi baterako emaitzak baztertu nahi dituzu?',
      desc: 'Konturik hasi gabe nabigatzean, saio honetan aztertutako datuak irtetean ezabatzen dira zure pribatutasuna babesteko.',
      loginBtn: 'Hasi saioa hurrengo testak gordetzeko',
      discardBtn: 'Irten eta garbitu emaitzak',
      stayBtn: 'Egon emaitzetan',
    },
    glossaryModal: {
      badge: 'Irisgarritasun Kognitiboa · Irakurketa Erraza',
      title: 'Termino Digitalen Glosarioa',
      searchPlaceholder: 'Bilatu terminoa (adib. WHOIS, 2FA, aztarna pasiboa...)',
      exampleLabel: 'Adibide praktikoa:',
      listenTerm: 'Entzun definizioa',
      emptySearch: 'Ez da terminorik aurkitu bilaketa horrekin.',
    },
    toasts: {
      langUpdated: 'Hizkuntza eguneratu da:',
      darkOn: 'Modu iluna aktibatuta.',
      lightOn: 'Modu argia aktibatuta.',
      contrastOn: 'AAA Kontraste Altua aktibatuta.',
      contrastOff: 'Kontraste estandarra berrezarri da.',
      motionOn: 'Animazioak murriztuta.',
      motionOff: 'Animazioak aktibatuta.',
      speechStart: 'Irakurketa ozenki erreproduzitzen.',
      speechStop: 'Irakurketa gelditu da.',
      speechUnavailable: 'Ahots-sintesia ez dago erabilgarri nabigatzaile honetan.',
      loggedInAs: 'Saioa hasita honela:',
      loggedOut: 'Saioa behar bezala itxi duzu.',
      recordDeleted: 'Erregistroa historiatik ezabatu da.',
      guestCleared: 'Aldi baterako emaitzak ezabatu dira.',
      checkForm: 'Berrikusi derrigorrezko eremuak eta zuzendu markatutako postak.',
    },
  },
};

export function fmt(template: string, vars: Record<string, string | number>): string {
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
  }
  return out;
}
