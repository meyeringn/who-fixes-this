/* Who Fixes This? — every fact the tool shows lives in this file.
   Each contact and each deadline carries an official source URL and the date it was checked.
   Never hard-code a phone number, deadline or link anywhere else.
   Works as a plain <script> in the browser (window.WFT_DATA) and as a CommonJS module in tests. */
(function (root) {
  "use strict";

  var VERIFIED = "2026-12-12";

  var SRC = {
    phl311: "https://www.phila.gov/services/streets-sidewalks-alleys/submit-a-service-request-with-311/",
    curbForm: "https://www.phila.gov/services/diversity-inclusion-accessibility-immigration/accessibility-services/request-a-curb-ramp/",
    curb311: "https://philly311.my.salesforce-sites.com/Articles/articles/FAQ1/How-do-I-request-a-new-ADA-Curb-Cut-or-report-a-damaged-one-SERVICE-REQUEST",
    settlement: "https://www.phila.gov/media/20221107150546/Settlement-Agreement_Final_Fully_Executed_ACC.pdf",
    adaPolicy: "https://phila.gov/media/20250317164913/ADA-policy.pdf",
    grievancePolicy: "https://www.phila.gov/media/20190401102416/ADA_Grievance_and_Appeal_Policy.pdf",
    grievancePage: "https://www.phila.gov/services/diversity-inclusion-accessibility-immigration/submit-an-ada-grievance-against-the-city/",
    webPolicy: "https://phila.gov/accessibility-policy",
    septaCS: "https://www.septa.org/cs",
    septaStations: "https://www.septa.org/accessibility/station-accessibility/",
    septaCivil: "https://www.septa.org/civil-rights-notices",
    septaTravel: "https://www.septa.org/accessibility/travel-aides",
    septaAccess: "https://www.septa.org/cct/ada-paratransit-service/",
    septaAppeal: "https://www.septa.org/access/policies/",
    fta: "https://www.transit.dot.gov/regulations-and-guidance/civil-rights-ada/file-complaint-fta",
    ftaForm: "https://www.transit.dot.gov/sites/fta.dot.gov/files/2025-02/Civil-Rights-Complaint-Form-LP-Alternate.pdf",
    doj: "https://www.ada.gov/file-a-complaint",
    dojHelp: "https://www.ada.gov/help/",
    pchrPA: "https://www.phila.gov/services/crime-law-justice/discrimination/file-a-complaint-about-public-accommodations-discrimination/",
    pchrDeadline: "https://codelibrary.amlegal.com/codes/philadelphia/latest/philadelphia_pa/0-0-0-278700",
    pchrPhone: "https://phila.gov/humanrelations/pdf/guidetodiscriminationcomplaints.pdf",
    phrc: "https://www.pa.gov/agencies/phrc/programs-and-services/file-a-complaint",
    phrcHousing: "https://www.pa.gov/services/phrc/file-a-housing---commercial-property-discrimination-complaint",
    phrcBrochure: "https://www.phrc.pa.gov/AboutUs/Documents/Complaint%20Process%20Brochure_finalnocrop.pdf",
    hud: "https://hud.gov/i_want_to/file_a_fair_housing_discrimination_complaint",
    hudDeadline: "https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/part-103",
    eeoc: "https://www.eeoc.gov/field-office/philadelphia/timeliness",
    fjd: "https://www.courts.phila.gov/pdf/forms/hr/ADA-grievance-form.pdf",
    elected: "https://vote.phila.gov/voting/current-elected-officials/elected-officials-in-philadelphia-county/",
    seventyMaps: "https://seventy.org/political-maps-of-philadelphia/city-council-districts"
  };

  /* Contacts. Every field shown on the page comes from the page in `source`. */
  var CONTACTS = {
    phl311: {
      name: { en: "Philly311", es: "Philly311" },
      phone: "311", phoneNote: { en: "in Philadelphia", es: "dentro de Filadelfia" },
      phone2: "215-686-8686", phone2Note: { en: "from outside Philadelphia", es: "desde fuera de Filadelfia" },
      hours: { en: "Phone line: weekdays, 8 a.m. to 8 p.m. Online any time.", es: "Línea telefónica: días laborables, de 8 a.m. a 8 p.m. En línea a cualquier hora." },
      url: SRC.phl311, urlLabel: { en: "Submit or track a 311 request online", es: "Enviar o seguir una solicitud del 311 en línea" },
      source: SRC.phl311, verified: VERIFIED
    },
    curbForm: {
      name: { en: "City curb ramp request form (Streets Department and the Office for People with Disabilities)", es: "Formulario de la Ciudad para pedir una rampa (Departamento de Calles y Oficina para Personas con Discapacidades)" },
      url: SRC.curbForm, urlLabel: { en: "Open the curb ramp request form", es: "Abrir el formulario para pedir una rampa" },
      source: SRC.curbForm, verified: VERIFIED
    },
    opd: {
      name: { en: "City Director of ADA Compliance (Office for People with Disabilities)", es: "Director de Cumplimiento de la ADA de la Ciudad (Oficina para Personas con Discapacidades)" },
      email: "ADA.Request@phila.gov",
      url: "https://phila.gov/reasonable-modification",
      urlLabel: { en: "Ask for a reasonable modification", es: "Pedir una modificación razonable" },
      source: SRC.adaPolicy, verified: VERIFIED
    },
    grievance: {
      name: { en: "City of Philadelphia ADA grievance", es: "Queja formal (grievance) de la ADA ante la Ciudad de Filadelfia" },
      email: "ADA.Request@phila.gov",
      url: "https://phila.gov/ADA-grievance",
      urlLabel: { en: "File an ADA grievance online", es: "Presentar la queja en línea" },
      source: SRC.grievancePage, verified: VERIFIED
    },
    septaCS: {
      name: { en: "SEPTA Customer Service", es: "Servicio al Cliente de SEPTA" },
      phone: "215-580-7800",
      hours: { en: "Weekdays 7 a.m. to 7 p.m. Weekends 8 a.m. to 5 p.m. Comment form any time.", es: "Días laborables de 7 a.m. a 7 p.m. Fines de semana de 8 a.m. a 5 p.m. Formulario de comentarios a cualquier hora." },
      url: SRC.septaCS, urlLabel: { en: "SEPTA comment form", es: "Formulario de comentarios de SEPTA" },
      source: SRC.septaCS, verified: VERIFIED
    },
    septaElevator: {
      name: { en: "SEPTA 24-hour elevator status line", es: "Línea de SEPTA sobre ascensores, 24 horas" },
      phone: "877-737-8248", phoneNote: { en: "877-SEPTA4U", es: "877-SEPTA4U" },
      url: SRC.septaStations, urlLabel: { en: "SEPTA station accessibility page", es: "Página de accesibilidad de estaciones de SEPTA" },
      source: SRC.septaStations, verified: VERIFIED
    },
    septaAda: {
      name: { en: "SEPTA ADA complaint form", es: "Formulario de queja de la ADA de SEPTA" },
      phone: "215-580-7800",
      url: SRC.septaCivil, urlLabel: { en: "Get the ADA complaint form (English, Spanish, Chinese)", es: "Obtener el formulario de queja de la ADA (inglés, español, chino)" },
      source: SRC.septaCivil, verified: VERIFIED
    },
    septaAdaLine: {
      name: { en: "SEPTA line for riders with accessibility concerns", es: "Línea de SEPTA para pasajeros con inquietudes de accesibilidad" },
      phone: "215-580-7810",
      url: SRC.septaTravel, urlLabel: { en: "SEPTA travel help page", es: "Página de ayuda para viajar de SEPTA" },
      source: SRC.septaTravel, verified: VERIFIED
    },
    septaAccess: {
      name: { en: "SEPTA Access Customer Service (paratransit, formerly CCT Connect)", es: "Servicio al Cliente de SEPTA Access (paratránsito, antes CCT Connect)" },
      phone: "215-580-7145", tty: "215-580-7712",
      hours: { en: "Weekdays, 8 a.m. to 5 p.m.", es: "Días laborables, de 8 a.m. a 5 p.m." },
      url: SRC.septaAccess, urlLabel: { en: "SEPTA Access paratransit page", es: "Página del paratránsito SEPTA Access" },
      source: SRC.septaAccess, verified: VERIFIED
    },
    septaAppeal: {
      name: { en: "SEPTA Access eligibility appeal", es: "Apelación de elegibilidad de SEPTA Access" },
      url: SRC.septaAppeal, urlLabel: { en: "Notice of Appeal form and rules", es: "Formulario de apelación y reglas" },
      source: SRC.septaAppeal, verified: VERIFIED
    },
    fta: {
      name: { en: "Federal Transit Administration, Office of Civil Rights", es: "Administración Federal de Tránsito (FTA), Oficina de Derechos Civiles" },
      phone: "888-446-4511", phoneNote: { en: "civil rights hotline", es: "línea de derechos civiles" },
      email: "FTACivilRightsCommunications@dot.gov",
      url: SRC.fta, urlLabel: { en: "File a complaint with FTA", es: "Presentar una queja ante la FTA" },
      source: SRC.fta, verified: VERIFIED
    },
    doj: {
      name: { en: "U.S. Department of Justice, Civil Rights Division", es: "Departamento de Justicia de EE. UU., División de Derechos Civiles" },
      phone: "800-514-0301", phoneNote: { en: "ADA Information Line", es: "Línea de Información de la ADA" },
      url: SRC.doj, urlLabel: { en: "File an ADA complaint", es: "Presentar una queja de la ADA" },
      source: SRC.dojHelp, verified: VERIFIED
    },
    pchr: {
      name: { en: "Philadelphia Commission on Human Relations", es: "Comisión de Relaciones Humanas de Filadelfia" },
      phone: "215-686-4670",
      address: "The Curtis Center, 601 Walnut St., Suite 300 South, Philadelphia, PA 19106",
      url: SRC.pchrPA, urlLabel: { en: "How to file", es: "Cómo presentar una queja" },
      source: SRC.pchrPA, verified: VERIFIED
    },
    phrc: {
      name: { en: "Pennsylvania Human Relations Commission", es: "Comisión de Relaciones Humanas de Pensilvania" },
      email: "phrc@pa.gov",
      url: SRC.phrc, urlLabel: { en: "How to file", es: "Cómo presentar una queja" },
      source: SRC.phrc, verified: VERIFIED
    },
    phrcHousing: {
      name: { en: "PA Fair Housing Hotline", es: "Línea de Vivienda Justa de Pensilvania" },
      phone: "866-866-5718",
      url: SRC.phrcHousing, urlLabel: { en: "File a housing complaint with the State", es: "Presentar una queja de vivienda ante el Estado" },
      source: SRC.phrcBrochure, verified: VERIFIED
    },
    hud: {
      name: { en: "U.S. Department of Housing and Urban Development (HUD), Fair Housing", es: "Departamento de Vivienda y Desarrollo Urbano (HUD), Vivienda Justa" },
      url: SRC.hud, urlLabel: { en: "File a fair housing complaint", es: "Presentar una queja de vivienda justa" },
      source: SRC.hud, verified: VERIFIED
    },
    eeoc: {
      name: { en: "U.S. Equal Employment Opportunity Commission (EEOC), Philadelphia office", es: "Comisión para la Igualdad de Oportunidades en el Empleo (EEOC), oficina de Filadelfia" },
      url: SRC.eeoc, urlLabel: { en: "Filing deadlines and how to file", es: "Plazos y cómo presentar una queja" },
      source: SRC.eeoc, verified: VERIFIED
    },
    fjd: {
      name: { en: "Philadelphia courts (First Judicial District), Lead ADA Coordinator", es: "Tribunales de Filadelfia (Primer Distrito Judicial), Coordinador Principal de la ADA" },
      phone: "215-686-2527",
      url: SRC.fjd, urlLabel: { en: "Court ADA grievance form (PDF)", es: "Formulario de queja de la ADA de los tribunales (PDF)" },
      source: SRC.fjd, verified: VERIFIED
    },
    elected: {
      name: { en: "Your City Councilmember's office", es: "La oficina de su concejal" },
      url: SRC.elected, urlLabel: { en: "Find who represents you (City Commissioners)", es: "Encuentre a quién le representa (Comisionados de la Ciudad)" },
      url2: SRC.seventyMaps, url2Label: { en: "City Council district maps", es: "Mapas de los distritos del Concejo Municipal" },
      source: SRC.elected, verified: VERIFIED
    }
  };

  /* Filing deadlines, counted from the day the barrier happened. */
  var DEADLINES = {
    cityGrievance: { days: 14, source: SRC.grievancePolicy, verified: VERIFIED },
    fta: { days: 180, source: SRC.fta, verified: VERIFIED },
    phrc: { days: 180, source: SRC.phrc, verified: VERIFIED },
    pchr: { days: 300, source: SRC.pchrDeadline, verified: VERIFIED },
    hud: { days: 365, source: SRC.hudDeadline, verified: VERIFIED },
    eeoc: { days: 300, source: SRC.eeoc, verified: VERIFIED }
  };

  /* Reusable step pieces. `letter` picks the template: request, grievance or complaint. */
  function cityGrievanceStep() {
    return {
      kind: "formal",
      title: { en: "File a City ADA grievance", es: "Presente una queja formal de la ADA ante la Ciudad" },
      body: {
        en: "If the City treated you unfairly because of your disability, or refused a fair fix, file a grievance. The City's policy asks for your name and contact information, what happened and when, and the fix you want. You can file online, by email, or ask for another way to file.",
        es: "Si la Ciudad le trató injustamente por su discapacidad, o negó un arreglo justo, presente una queja formal. La política de la Ciudad pide su nombre y datos de contacto, qué pasó y cuándo, y el arreglo que quiere. Puede presentarla en línea, por correo electrónico o pedir otra forma de hacerlo."
      },
      deadline: "cityGrievance",
      contacts: ["grievance"],
      letter: "grievance"
    };
  }
  function electedStep() {
    return {
      kind: "elected",
      title: { en: "Bring in your Councilmember", es: "Pida ayuda a su concejal" },
      body: {
        en: "You can do this at any point, alongside the other steps. District Council offices help residents with City services every day. Send them your case number and what you've tried. A short, dated record gets the fastest help.",
        es: "Puede hacerlo en cualquier momento, junto con los otros pasos. Las oficinas de los concejales ayudan a residentes con servicios de la Ciudad todos los días. Envíeles su número de caso y lo que ya intentó. Un registro corto y con fechas consigue ayuda más rápido."
      },
      contacts: ["elected"],
      letter: "request"
    };
  }
  function dojStep(kindWord) {
    return {
      kind: "outside",
      title: { en: "File with the U.S. Department of Justice", es: "Presente una queja ante el Departamento de Justicia de EE. UU." },
      body: {
        en: "The Americans with Disabilities Act covers " + kindWord.en + ". You can file a complaint online or by mail. If your disability makes filing hard, call the ADA Information Line for help.",
        es: "La Ley para Estadounidenses con Discapacidades (ADA) cubre " + kindWord.es + ". Puede presentar una queja en línea o por correo. Si su discapacidad le dificulta presentarla, llame a la Línea de Información de la ADA para recibir ayuda."
      },
      contacts: ["doj"],
      letter: "complaint"
    };
  }
  function ftaStep() {
    return {
      kind: "outside",
      title: { en: "If SEPTA doesn't fix it, file with the Federal Transit Administration", es: "Si SEPTA no lo arregla, presente una queja ante la FTA" },
      body: {
        en: "The FTA checks that transit agencies follow the ADA. It asks riders to try the transit agency first, then file if the agency doesn't respond. Attach your SEPTA case number and any replies.",
        es: "La FTA vigila que las agencias de tránsito cumplan la ADA. Pide que los pasajeros intenten primero con la agencia y presenten la queja si la agencia no responde. Adjunte su número de caso de SEPTA y las respuestas que recibió."
      },
      deadline: "fta",
      contacts: ["fta"],
      letter: "complaint"
    };
  }

  var ROUTES = [
    {
      id: "curb-ramp", icon: "ramp",
      title: { en: "Missing or broken curb ramp", es: "Falta una rampa en la acera o está dañada" },
      hint: { en: "No ramp at a corner, or a ramp that's cracked, too steep or blocked", es: "No hay rampa en la esquina, o está rota, muy empinada o bloqueada" },
      owner: { en: "The City of Philadelphia, through the Streets Department and the Office for People with Disabilities.", es: "La Ciudad de Filadelfia, por medio del Departamento de Calles y la Oficina para Personas con Discapacidades." },
      note: {
        en: "A 2023 federal court settlement sets timelines for curb ramp requests. The City must use best efforts to look into a request within 30 days, to fix a damaged ramp within 9 months after that, and to build or rebuild a ramp within 12 months after that. The settlement caps request-driven work at 50 ramps of each kind per year. Philly311's own help article says curb ramp requests have no set service time.",
        es: "Un acuerdo judicial federal de 2023 fija plazos para las solicitudes de rampas. La Ciudad debe hacer su mejor esfuerzo para investigar una solicitud en 30 días, reparar una rampa dañada en los 9 meses siguientes y construir o reconstruir una rampa en los 12 meses siguientes. El acuerdo limita el trabajo por solicitudes a 50 rampas de cada tipo por año. El artículo de ayuda de Philly311 dice que estas solicitudes no tienen un tiempo de servicio fijo."
      },
      noteSources: [SRC.settlement, SRC.curb311],
      steps: [
        {
          kind: "report",
          title: { en: "Request the ramp", es: "Pida la rampa" },
          body: {
            en: "Use the City's curb ramp form, or call 311. In the 311 app or portal, choose Dangerous Sidewalk, then Wheelchair Ramp under Sidewalk Curb Problem. Give the exact corner, such as \"northwest corner of 7th and South.\" Add a photo if you can. Write down your case number.",
            es: "Use el formulario de rampas de la Ciudad o llame al 311. En la aplicación o portal del 311, elija Dangerous Sidewalk y luego Wheelchair Ramp en Sidewalk Curb Problem. Indique la esquina exacta, por ejemplo \"esquina noroeste de la 7th y South\". Añada una foto si puede. Anote su número de caso."
          },
          wait: { en: "Give it 30 days for the City to look into it.", es: "Espere 30 días para que la Ciudad lo investigue." },
          contacts: ["curbForm", "phl311"],
          letter: "request"
        },
        cityGrievanceStep(),
        electedStep(),
        dojStep({ en: "city sidewalks and curb ramps", es: "las aceras y rampas de la ciudad" })
      ]
    },
    {
      id: "sidewalk", icon: "sidewalk",
      title: { en: "Blocked or broken sidewalk", es: "Acera bloqueada o rota" },
      hint: { en: "Cars, construction, trash, snow or big cracks in the way", es: "Autos, obras, basura, nieve o grietas grandes en el camino" },
      owner: { en: "Philly311 sends the report to the City department in charge.", es: "Philly311 envía el reporte al departamento de la Ciudad que corresponde." },
      steps: [
        {
          kind: "report",
          title: { en: "Report it to 311", es: "Repórtelo al 311" },
          body: {
            en: "Report it online, in the 311 app or by phone. Say exactly where it is and how it blocks you, for example \"no way past for a wheelchair.\" Photos help staff route your request. Write down your case number and track it.",
            es: "Repórtelo en línea, en la aplicación del 311 o por teléfono. Diga exactamente dónde está y cómo le bloquea, por ejemplo \"no hay paso para una silla de ruedas\". Las fotos ayudan a dirigir su solicitud. Anote su número de caso y dele seguimiento."
          },
          contacts: ["phl311"],
          letter: "request"
        },
        cityGrievanceStep(),
        electedStep(),
        dojStep({ en: "city sidewalks", es: "las aceras de la ciudad" })
      ]
    },
    {
      id: "septa-elevator", icon: "elevator",
      title: { en: "SEPTA elevator or escalator out", es: "Ascensor o escalera eléctrica de SEPTA fuera de servicio" },
      hint: { en: "Out of service, or broken again", es: "Fuera de servicio, o roto otra vez" },
      owner: { en: "SEPTA, for its own stations. Some elevators in Center City belong to the City, Amtrak or others.", es: "SEPTA, en sus propias estaciones. Algunos ascensores del centro pertenecen a la Ciudad, a Amtrak u otros." },
      note: {
        en: "If an out-of-service elevator affects your trip, SEPTA says to go to the station cashier or the SEPTA Key Customer Service box so you don't pay an extra fare.",
        es: "Si un ascensor fuera de servicio afecta su viaje, SEPTA dice que vaya a la taquilla de la estación o a la caja de Servicio al Cliente de SEPTA Key para no pagar una tarifa extra."
      },
      noteSources: [SRC.septaStations],
      related: [{ label: { en: "See outage history on Elevator Watch", es: "Ver el historial de fallas en Elevator Watch" }, url: "https://meyeringn.github.io/uplift-transit/elevator-watch/" }],
      steps: [
        {
          kind: "report",
          title: { en: "Check the status, then report it", es: "Verifique el estado y luego repórtelo" },
          body: {
            en: "Call the 24-hour elevator line to check before you travel. Then report the outage and how it affected your trip to SEPTA Customer Service. Ask for a case number.",
            es: "Llame a la línea de ascensores de 24 horas antes de viajar. Luego reporte la falla y cómo afectó su viaje al Servicio al Cliente de SEPTA. Pida un número de caso."
          },
          wait: { en: "SEPTA says comment form replies can take 2 to 4 business days.", es: "SEPTA dice que las respuestas al formulario pueden tardar de 2 a 4 días hábiles." },
          contacts: ["septaElevator", "septaCS"],
          letter: "request"
        },
        {
          kind: "formal",
          title: { en: "File a SEPTA ADA complaint", es: "Presente una queja de la ADA ante SEPTA" },
          body: {
            en: "If outages keep stranding you, put it in writing on SEPTA's ADA complaint form. List each date, station and what it cost you, like a missed appointment or a long detour.",
            es: "Si las fallas siguen dejándole sin paso, póngalo por escrito en el formulario de queja de la ADA de SEPTA. Anote cada fecha, estación y lo que le costó, como una cita perdida o un desvío largo."
          },
          contacts: ["septaAda"],
          letter: "grievance"
        },
        ftaStep()
      ]
    },
    {
      id: "septa-ride", icon: "bus",
      title: { en: "Problem on a SEPTA bus, trolley or train", es: "Problema en un autobús, tranvía o tren de SEPTA" },
      hint: { en: "Ramp didn't work, the driver passed you, stops weren't announced", es: "La rampa no funcionó, el conductor no paró, no anunciaron las paradas" },
      owner: { en: "SEPTA.", es: "SEPTA." },
      steps: [
        {
          kind: "report",
          title: { en: "Tell SEPTA right away", es: "Avísele a SEPTA de inmediato" },
          body: {
            en: "Write down the route, vehicle or block number, direction, stop, date and time. Then call SEPTA's line for riders with accessibility concerns, or use the comment form. Ask for a case number.",
            es: "Anote la ruta, el número del vehículo, la dirección, la parada, la fecha y la hora. Luego llame a la línea de SEPTA para pasajeros con inquietudes de accesibilidad o use el formulario de comentarios. Pida un número de caso."
          },
          contacts: ["septaAdaLine", "septaCS"],
          letter: "request"
        },
        {
          kind: "formal",
          title: { en: "File a SEPTA ADA complaint", es: "Presente una queja de la ADA ante SEPTA" },
          body: {
            en: "Use SEPTA's ADA complaint form for a written record, especially if it keeps happening on the same route.",
            es: "Use el formulario de queja de la ADA de SEPTA para dejar constancia por escrito, sobre todo si se repite en la misma ruta."
          },
          contacts: ["septaAda"],
          letter: "grievance"
        },
        ftaStep()
      ]
    },
    {
      id: "paratransit", icon: "van",
      title: { en: "SEPTA Access paratransit problem", es: "Problema con el paratránsito SEPTA Access" },
      hint: { en: "Late or missed pickup, long ride, or eligibility denied", es: "Recogida tarde o perdida, viaje muy largo, o le negaron la elegibilidad" },
      owner: { en: "SEPTA runs SEPTA Access, formerly called CCT Connect. Vans may still say CCT Connect.", es: "SEPTA opera SEPTA Access, antes llamado CCT Connect. Las camionetas pueden seguir diciendo CCT Connect." },
      steps: [
        {
          kind: "report",
          title: { en: "Report it to SEPTA Access", es: "Repórtelo a SEPTA Access" },
          body: {
            en: "Call SEPTA Access Customer Service with your trip date, the pickup window you were given, and when the van arrived, or that it never came. Ask for a case number.",
            es: "Llame al Servicio al Cliente de SEPTA Access con la fecha del viaje, la ventana de recogida que le dieron y la hora en que llegó la camioneta, o si nunca llegó. Pida un número de caso."
          },
          contacts: ["septaAccess"],
          letter: "request"
        },
        {
          kind: "formal",
          title: { en: "Denied or limited eligibility? Appeal it", es: "¿Le negaron o limitaron la elegibilidad? Apele" },
          body: {
            en: "You can appeal in writing or in person, and an attorney or advocate can represent you. Use SEPTA's Notice of Appeal form.",
            es: "Puede apelar por escrito o en persona, y un abogado o defensor puede representarle. Use el formulario de apelación de SEPTA."
          },
          contacts: ["septaAppeal"],
          letter: "grievance"
        },
        ftaStep()
      ]
    },
    {
      id: "city-service", icon: "hall",
      title: { en: "City building, program or public meeting", es: "Edificio, programa o reunión pública de la Ciudad" },
      hint: { en: "No interpreter or captions, an inaccessible room, a rule that shuts you out", es: "Sin intérprete ni subtítulos, un salón inaccesible, una regla que le excluye" },
      owner: { en: "The City department that runs it, with help from the City's Director of ADA Compliance.", es: "El departamento de la Ciudad a cargo, con ayuda del Director de Cumplimiento de la ADA de la Ciudad." },
      related: [{ label: { en: "Check a body's meeting access on the Open Door Index", es: "Revise el acceso a reuniones en el Open Door Index" }, url: "https://meyeringn.github.io/open-door-index/" }],
      steps: [
        {
          kind: "report",
          title: { en: "Ask for a reasonable modification", es: "Pida una modificación razonable" },
          body: {
            en: "Ask for what you need, like an ASL interpreter, CART captions, a step-free room or a way to take part remotely. Ask as early as you can, in writing, and keep a copy.",
            es: "Pida lo que necesita, como un intérprete de lengua de señas (ASL), subtítulos CART, un salón sin escalones o una forma de participar a distancia. Pídalo lo antes posible, por escrito, y guarde una copia."
          },
          contacts: ["opd"],
          letter: "request"
        },
        cityGrievanceStep(),
        electedStep(),
        dojStep({ en: "city programs, services and meetings", es: "los programas, servicios y reuniones de la ciudad" })
      ]
    },
    {
      id: "city-website", icon: "screen",
      title: { en: "City website, form or online meeting", es: "Sitio web, formulario o reunión en línea de la Ciudad" },
      hint: { en: "Doesn't work with a screen reader, keyboard, captions or zoom", es: "No funciona con lector de pantalla, teclado, subtítulos o zoom" },
      owner: { en: "The City of Philadelphia. Its accessibility policy asks people to report barriers to the Office for People with Disabilities.", es: "La Ciudad de Filadelfia. Su política de accesibilidad pide reportar las barreras a la Oficina para Personas con Discapacidades." },
      noteSources: [SRC.webPolicy],
      steps: [
        {
          kind: "report",
          title: { en: "Report the barrier", es: "Reporte la barrera" },
          body: {
            en: "Email the page address, what you were trying to do, what got in the way, and the device, browser and assistive technology you use. Ask for the information another way in the meantime.",
            es: "Envíe por correo la dirección de la página, lo que intentaba hacer, qué se lo impidió y el dispositivo, navegador y tecnología de asistencia que usa. Mientras tanto, pida la información de otra forma."
          },
          contacts: ["opd"],
          letter: "request"
        },
        cityGrievanceStep(),
        dojStep({ en: "city websites and online services", es: "los sitios web y servicios en línea de la ciudad" })
      ]
    },
    {
      id: "court", icon: "court",
      title: { en: "Philadelphia courts", es: "Tribunales de Filadelfia" },
      hint: { en: "Jury duty, a hearing or a court office you can't fully use", es: "Servicio de jurado, una audiencia o una oficina del tribunal que no puede usar plenamente" },
      owner: { en: "The First Judicial District of Pennsylvania, which runs Philadelphia's courts. It has its own ADA coordinators, separate from City Hall's.", es: "El Primer Distrito Judicial de Pensilvania, que administra los tribunales de Filadelfia. Tiene sus propios coordinadores de la ADA, distintos de los de la Alcaldía." },
      steps: [
        {
          kind: "report",
          title: { en: "Ask the court for an accommodation", es: "Pida un ajuste al tribunal" },
          body: {
            en: "Contact the court's ADA coordinator before your date if you can. Say what you need and your case or juror number.",
            es: "Comuníquese con el coordinador de la ADA del tribunal antes de su fecha si puede. Diga lo que necesita y su número de caso o de jurado."
          },
          contacts: ["fjd"],
          letter: "request"
        },
        {
          kind: "formal",
          title: { en: "File the court's ADA grievance", es: "Presente la queja de la ADA del tribunal" },
          body: {
            en: "If the court didn't meet your needs, use its Title II grievance form. Ask the coordinator for another format if you need one.",
            es: "Si el tribunal no atendió sus necesidades, use su formulario de queja del Título II. Pida al coordinador otro formato si lo necesita."
          },
          contacts: ["fjd"],
          letter: "grievance"
        },
        dojStep({ en: "state and local courts", es: "los tribunales estatales y locales" })
      ]
    },
    {
      id: "business", icon: "store",
      title: { en: "Store, restaurant, office or other business", es: "Tienda, restaurante, consultorio u otro negocio" },
      hint: { en: "Steps only, no service animal allowed, no accessible restroom", es: "Solo escalones, no permiten animal de servicio, no hay baño accesible" },
      owner: { en: "The business. Philadelphia, Pennsylvania and federal civil rights agencies can step in.", es: "El negocio. Las agencias de derechos civiles de Filadelfia, Pensilvania y federales pueden intervenir." },
      note: {
        en: "Pick one: the City and State commissions both take these complaints, but the City commission won't accept a complaint you already filed with the State commission.",
        es: "Elija una: las comisiones de la Ciudad y del Estado aceptan estas quejas, pero la comisión de la Ciudad no acepta una queja que ya presentó ante la comisión estatal."
      },
      noteSources: [SRC.pchrDeadline],
      steps: [
        {
          kind: "report",
          title: { en: "Ask the business to fix it", es: "Pida al negocio que lo arregle" },
          body: {
            en: "Ask a manager, and follow up in writing. Say what blocked you and a fix that would work, like a portable ramp, curbside service or letting your service animal in.",
            es: "Hable con un gerente y luego hágalo por escrito. Diga qué le bloqueó y un arreglo que funcionaría, como una rampa portátil, servicio en la acera o dejar entrar a su animal de servicio."
          },
          contacts: [],
          letter: "request"
        },
        {
          kind: "outside",
          title: { en: "File with the Philadelphia Commission on Human Relations", es: "Presente una queja ante la Comisión de Relaciones Humanas de Filadelfia" },
          body: {
            en: "The City's civil rights agency handles discrimination by businesses inside city limits. In-person help is by appointment.",
            es: "La agencia de derechos civiles de la Ciudad atiende la discriminación por negocios dentro de la ciudad. La atención en persona es con cita."
          },
          deadline: "pchr",
          contacts: ["pchr"],
          letter: "complaint"
        },
        {
          kind: "outside",
          title: { en: "Or file with the Pennsylvania Human Relations Commission", es: "O presente una queja ante la Comisión de Relaciones Humanas de Pensilvania" },
          body: {
            en: "The State commission covers businesses anywhere in Pennsylvania. For disability complaints it also asks for a disability information release form.",
            es: "La comisión estatal cubre negocios en todo Pensilvania. Para quejas por discapacidad también pide un formulario de autorización de información sobre la discapacidad."
          },
          deadline: "phrc",
          contacts: ["phrc"],
          letter: "complaint"
        },
        dojStep({ en: "businesses open to the public", es: "los negocios abiertos al público" })
      ]
    },
    {
      id: "housing", icon: "home",
      title: { en: "Landlord or housing", es: "Arrendador o vivienda" },
      hint: { en: "Refused a ramp, closer parking, or charged a fee for a support animal", es: "Negaron una rampa, un estacionamiento más cerca, o cobraron por un animal de apoyo" },
      owner: { en: "The landlord or housing provider. City, State and federal fair housing agencies can step in.", es: "El arrendador o proveedor de vivienda. Las agencias de vivienda justa de la Ciudad, el Estado y el gobierno federal pueden intervenir." },
      steps: [
        {
          kind: "report",
          title: { en: "Ask in writing for an accommodation or modification", es: "Pida por escrito un ajuste o modificación" },
          body: {
            en: "Write to your landlord. Say what you need, like a closer parking spot, a grab bar or a ramp, and that you're asking because of a disability. Keep a dated copy.",
            es: "Escriba a su arrendador. Diga lo que necesita, como un estacionamiento más cerca, una barra de apoyo o una rampa, y que lo pide por una discapacidad. Guarde una copia con fecha."
          },
          contacts: [],
          letter: "request"
        },
        {
          kind: "outside",
          title: { en: "File with the City or State commission", es: "Presente una queja ante la comisión de la Ciudad o del Estado" },
          body: {
            en: "The Philadelphia Commission on Human Relations covers housing in the city, and the Pennsylvania Human Relations Commission covers the whole state. Choose one, because the City commission won't take a complaint already filed with the State.",
            es: "La Comisión de Relaciones Humanas de Filadelfia cubre la vivienda en la ciudad, y la Comisión de Relaciones Humanas de Pensilvania cubre todo el estado. Elija una, porque la comisión de la Ciudad no acepta una queja ya presentada ante el Estado."
          },
          deadline: ["pchr", "phrc"],
          contacts: ["pchr", "phrc", "phrcHousing"],
          letter: "complaint"
        },
        {
          kind: "outside",
          title: { en: "File with HUD", es: "Presente una queja ante HUD" },
          body: {
            en: "The federal Fair Housing Act protects Disabled tenants and buyers. HUD can investigate.",
            es: "La Ley federal de Vivienda Justa protege a inquilinos y compradores con discapacidades. HUD puede investigar."
          },
          deadline: "hud",
          contacts: ["hud"],
          letter: "complaint"
        }
      ]
    },
    {
      id: "work", icon: "work",
      title: { en: "At work or applying for a job", es: "En el trabajo o al buscar empleo" },
      hint: { en: "Accommodation denied, or treated unfairly because of a disability", es: "Le negaron un ajuste, o le trataron injustamente por una discapacidad" },
      owner: { en: "The employer. City, State and federal agencies enforce job protections.", es: "El empleador. Las agencias de la Ciudad, el Estado y el gobierno federal hacen cumplir las protecciones laborales." },
      steps: [
        {
          kind: "report",
          title: { en: "Ask in writing for an accommodation", es: "Pida un ajuste por escrito" },
          body: {
            en: "Email your manager or human resources. Say what you need to do your job and keep a copy of every reply.",
            es: "Escriba a su supervisor o a recursos humanos. Diga lo que necesita para hacer su trabajo y guarde copia de cada respuesta."
          },
          contacts: [],
          letter: "request"
        },
        {
          kind: "outside",
          title: { en: "File with the State commission or the EEOC", es: "Presente una queja ante la comisión estatal o la EEOC" },
          body: {
            en: "The Pennsylvania Human Relations Commission covers employers with 4 or more workers and can also file your complaint with the EEOC. The EEOC's Philadelphia office covers employers with 15 or more workers.",
            es: "La Comisión de Relaciones Humanas de Pensilvania cubre a empleadores con 4 o más trabajadores y también puede presentar su queja ante la EEOC. La oficina de la EEOC en Filadelfia cubre a empleadores con 15 o más trabajadores."
          },
          deadline: ["phrc", "eeoc"],
          contacts: ["phrc", "eeoc"],
          letter: "complaint"
        },
        {
          kind: "outside",
          title: { en: "Or file with the Philadelphia Commission on Human Relations", es: "O presente una queja ante la Comisión de Relaciones Humanas de Filadelfia" },
          body: {
            en: "For jobs in Philadelphia, the City commission is another option.",
            es: "Para empleos en Filadelfia, la comisión de la Ciudad es otra opción."
          },
          deadline: "pchr",
          contacts: ["pchr"],
          letter: "complaint"
        }
      ]
    }
  ];

  var VOTING = {
    title: { en: "Voting or a polling place", es: "Votar o un lugar de votación" },
    body: {
      en: "Use Ballot Route PA to plan how to vote and report a polling place barrier, or BallotGap PHL to check your polling place.",
      es: "Use Ballot Route PA para planear cómo votar y reportar una barrera en su lugar de votación, o BallotGap PHL para revisar su lugar de votación."
    },
    links: [
      { label: "Ballot Route PA", url: "https://meyeringn.github.io/ballot-route-PA/" },
      { label: "BallotGap PHL", url: "https://meyeringn.github.io/ballotgap-phl/" }
    ]
  };

  /* Climate and utility problems live in the climate section (climate/), which keeps its own sourced data file. */
  var CLIMATE = {
    title: { en: "Heat, flooding, air, trees or power", es: "Calor, inundaciones, aire, árboles o electricidad" },
    body: {
      en: "Use the Climate Civic Action Advisor for Philadelphia phone numbers, programs and next steps.",
      es: "Use el Climate Civic Action Advisor para encontrar números de teléfono, programas y próximos pasos en Filadelfia."
    },
    links: [
      { label: { en: "Open the climate advisor", es: "Abrir el asesor climático" }, url: "climate/" }
    ]
  };

  var DATA = { VERIFIED: VERIFIED, SRC: SRC, CONTACTS: CONTACTS, DEADLINES: DEADLINES, ROUTES: ROUTES, VOTING: VOTING, CLIMATE: CLIMATE };
  root.WFT_DATA = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof globalThis !== "undefined" ? globalThis : this);
