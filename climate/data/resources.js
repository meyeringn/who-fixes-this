/*
 * Climate Civic Action Advisor: verified Philadelphia resource data.
 *
 * Every resource lists the page its details came from ("source") and the date
 * a person last checked it ("verified"). The tests fail if either is missing.
 * To fix or add a listing, edit this file and open a pull request, or open an
 * issue titled "[FIX] Name: what's wrong" or "[ORG] Name: what it does".
 *
 * Text fields are { en, es }. Keep both. Use identity-first language
 * ("Disabled people"), plain words, and short sentences.
 */
(function (root) {
  "use strict";

  var VERIFIED = "2026-11-29";

  var RESOURCES = {
    "911": {
      name: { en: "911", es: "911" },
      phones: [{ label: { en: "Emergency", es: "Emergencia" }, num: "911" }],
      note: { en: "Call if anyone is in danger, has trouble breathing, or shows signs of heat stroke.", es: "Llama si alguien está en peligro, tiene problemas para respirar o muestra señales de golpe de calor." },
      source: "https://www.phila.gov/2021-05-10-how-to-report-water-related-issues-in-philadelphia/",
      verified: VERIFIED
    },
    philly311: {
      name: { en: "Philly311", es: "Philly311" },
      phones: [
        { label: { en: "In Philadelphia", es: "En Filadelfia" }, num: "311" },
        { label: { en: "From outside Philadelphia", es: "Desde fuera de Filadelfia" }, num: "(215) 686-8686" }
      ],
      url: "https://www.phila.gov/311/",
      note: { en: "The City's front door for cooling center locations, no-heat complaints, and storm drain cleaning.", es: "La puerta de entrada de la Ciudad para centros de enfriamiento, quejas por falta de calefacción y limpieza de desagües." },
      source: "https://www.phila.gov/departments/department-of-licenses-and-inspections/inspections/code-enforcement/",
      verified: VERIFIED
    },
    heatline: {
      name: { en: "PCA Heatline", es: "Línea de Calor de PCA (Heatline)" },
      phones: [{ label: { en: "Heatline", es: "Heatline" }, num: "(215) 765-9040" }],
      hours: { en: "Open during City Heat Health Emergencies. The same number is PCA's Helpline for older adults the rest of the year.", es: "Abierta durante las Emergencias de Salud por Calor de la Ciudad. El resto del año es la línea de ayuda de PCA para personas mayores." },
      note: { en: "Nurses answer questions about heat illness and health conditions made worse by heat.", es: "Personal de enfermería responde preguntas sobre enfermedades por calor y condiciones de salud que empeoran con el calor." },
      url: "https://www.phila.gov/services/safety-emergency-preparedness/extreme-weather/heat-health-emergency/",
      source: "https://www.phila.gov/services/safety-emergency-preparedness/extreme-weather/heat-health-emergency/",
      verified: VERIFIED
    },
    coolingCenters: {
      name: { en: "Cooling centers", es: "Centros de enfriamiento" },
      phones: [{ label: { en: "Find one", es: "Encuentra uno" }, num: "311" }],
      url: "https://www.phila.gov/heat",
      note: { en: "Air-conditioned libraries, rec centers, and older adult centers. Hours get longer during a Heat Health Emergency, and older adult centers open to all ages.", es: "Bibliotecas, centros recreativos y centros para personas mayores con aire acondicionado. Abren más horas durante una Emergencia de Salud por Calor, y los centros para personas mayores abren a todas las edades." },
      source: "https://hip.phila.gov/heat-health-emergency-resources/",
      verified: VERIFIED
    },
    readyPhila: {
      name: { en: "ReadyPhiladelphia alerts", es: "Alertas ReadyPhiladelphia" },
      phones: [{ label: { en: "Text READYPHILA to", es: "Envía READYPHILA al" }, num: "888-777", sms: true }],
      url: "https://www.phila.gov/ready",
      note: { en: "Free emergency and severe weather alerts. Sign up online to pick your language, including American Sign Language, Spanish, Chinese, and Vietnamese. Text sign-up sends English only.", es: "Alertas gratis de emergencias y mal tiempo. Inscríbete en línea para elegir tu idioma, incluido lenguaje de señas americano (ASL), español, chino y vietnamita. La inscripción por texto solo envía alertas en inglés." },
      source: "https://www.phila.gov/readyphiladelphia-faqs/",
      verified: VERIFIED
    },
    pwdHotline: {
      name: { en: "Philadelphia Water Department hotline", es: "Línea directa del Departamento de Agua (PWD)" },
      phones: [{ label: { en: "24 hours, 7 days", es: "24 horas, 7 días" }, num: "(215) 685-6300" }],
      url: "https://water.phila.gov/",
      note: { en: "Report street flooding, clogged storm drains, or water in your basement. Call while the water is still there so an inspector can sample it.", es: "Reporta calles inundadas, desagües tapados o agua en tu sótano. Llama mientras el agua sigue ahí para que un inspector tome una muestra." },
      source: "https://water.phila.gov/blog/basement-protection-program/",
      verified: VERIFIED
    },
    basementBackup: {
      name: { en: "Basement Backup Protection Program", es: "Programa de Protección contra Reflujo en Sótanos" },
      phones: [{ label: { en: "Program line", es: "Línea del programa" }, num: "(215) 685-6069" }],
      url: "https://water.phila.gov/basement",
      note: { en: "Free installation of backwater valves that help stop sewer water from backing up into basements.", es: "Instalación gratis de válvulas antirretorno que ayudan a evitar que el agua del alcantarillado entre al sótano." },
      source: "https://water.phila.gov/wp-content/uploads/files/mini-flood-guide.pdf",
      verified: VERIFIED
    },
    floodSurvey: {
      name: { en: "Flood Report Survey", es: "Encuesta para reportar inundaciones" },
      url: "https://water.phila.gov/flood-survey",
      note: { en: "Tell the City what flooded and when. Reports shape where flood fixes go.", es: "Cuéntale a la Ciudad qué se inundó y cuándo. Los reportes ayudan a decidir dónde hacer arreglos." },
      source: "https://water.phila.gov/pool/files/germantown-flooding.pdf",
      verified: VERIFIED
    },
    floodInsurance: {
      name: { en: "Flood insurance (FloodSmart)", es: "Seguro contra inundaciones (FloodSmart)" },
      url: "https://www.floodsmart.gov/",
      note: { en: "Anyone in Philadelphia can buy federal flood insurance, including renters for their belongings. Most home and renter policies do not cover floods.", es: "Cualquier persona en Filadelfia puede comprar seguro federal contra inundaciones, incluidas quienes alquilan, para sus pertenencias. La mayoría de las pólizas de casa o de inquilino no cubren inundaciones." },
      source: "https://water.phila.gov/wp-content/uploads/files/mini-flood-guide.pdf",
      verified: VERIFIED
    },
    rainCheck: {
      name: { en: "Rain Check", es: "Rain Check" },
      url: "https://www.pwdraincheck.org/en/",
      note: { en: "Free rain barrels and discounts on downspout planters, rain gardens, and removing pavement. You attend one workshop first. Renters need the owner's permission.", es: "Barriles de lluvia gratis y descuentos en jardineras para bajantes, jardines de lluvia y quitar pavimento. Primero asistes a un taller. Quienes alquilan necesitan permiso del dueño." },
      source: "https://phillyvoice.com/five-free-sustainability-resources-philadelphia/",
      verified: VERIFIED
    },
    ams: {
      name: { en: "Air Management Services (Health Department)", es: "Servicios de Gestión del Aire (Departamento de Salud)" },
      phones: [{ label: { en: "Complaint line, weekdays 8 a.m. to 4 p.m.", es: "Línea de quejas, días de semana de 8 a.m. a 4 p.m." }, num: "(215) 685-7580" }],
      email: "dphams_service_requests@phila.gov",
      url: "https://www.phila.gov/services/mental-physical-health/report-a-health-or-safety-concern/report-air-and-noise-pollution/",
      note: { en: "Report dust, smoke, odor, noise, or idling trucks and buses from businesses and industry. Email works any time. Name the likely source if you can.", es: "Reporta polvo, humo, olores, ruido o camiones y autobuses con el motor encendido de negocios e industrias. El correo funciona a cualquier hora. Indica la posible fuente si puedes." },
      source: "https://www.phila.gov/services/crime-law-justice/report-a-crime-or-concern/report-a-noise-violation/",
      verified: VERIFIED
    },
    amsEJ: {
      name: { en: "Environmental justice coordinator (Air Management Services)", es: "Coordinación de justicia ambiental (Servicios de Gestión del Aire)" },
      email: "EJcomplaints@phila.gov",
      url: "https://www.phila.gov/services/trees-parks-the-environment/report-an-environmental-justice-concern/",
      note: { en: "Ask to be notified about major air permits near you, or ask for a project to get extra community review.", es: "Pide que te avisen sobre permisos de aire importantes cerca de ti, o que un proyecto tenga más revisión comunitaria." },
      source: "https://www.phila.gov/services/trees-parks-the-environment/report-an-environmental-justice-concern/",
      verified: VERIFIED
    },
    airnow: {
      name: { en: "AirNow", es: "AirNow" },
      url: "https://www.airnow.gov/?city=Philadelphia&state=PA&country=USA",
      note: { en: "Today's air quality index for Philadelphia from the U.S. EPA.", es: "El índice de calidad del aire de hoy en Filadelfia, de la EPA de EE. UU." },
      source: "https://www.airnow.gov/",
      verified: VERIFIED
    },
    cleanAirCouncil: {
      name: { en: "Clean Air Council", es: "Clean Air Council" },
      url: "https://cleanair.org/",
      note: { en: "Philadelphia's oldest environmental nonprofit. Organizes, educates, and goes to court for clean air.", es: "La organización ambiental sin fines de lucro más antigua de Filadelfia. Organiza, educa y va a la corte por el aire limpio." },
      source: "https://thephiladelphiacitizen.org/do-something-green-up-your-neighborhood/",
      verified: VERIFIED
    },
    phillyThrive: {
      name: { en: "Philly Thrive", es: "Philly Thrive" },
      url: "https://www.phillythrive.org/",
      note: { en: "Grassroots group organizing for the right to breathe in South and Southwest Philadelphia.", es: "Grupo de base que organiza por el derecho a respirar en el sur y suroeste de Filadelfia." },
      source: "https://www.swarthmore.edu/lang-center/get-involved-ejcr",
      verified: VERIFIED
    },
    treePhilly: {
      name: { en: "TreePhilly", es: "TreePhilly" },
      url: "https://treephilly.org/yard-trees/",
      note: { en: "Free yard trees each spring (March to May) and fall (September to December), plus free street trees. Free delivery and planting for residents with limited mobility.", es: "Árboles gratis para el patio cada primavera (marzo a mayo) y otoño (septiembre a diciembre), además de árboles gratis para la acera. Entrega y siembra gratis para residentes con movilidad limitada." },
      source: "https://treephilly.org/yard-trees-2/",
      verified: VERIFIED
    },
    parksRec: {
      name: { en: "Spraygrounds and pools", es: "Áreas de agua y piscinas" },
      phones: [{ label: { en: "Find one", es: "Encuentra una" }, num: "311" }],
      url: "https://www.phila.gov/heat",
      note: { en: "Parks & Recreation spraygrounds and pools. Pools have offered free swim during Heat Health Emergencies.", es: "Áreas de agua y piscinas de Parques y Recreación. Las piscinas han ofrecido natación gratis durante Emergencias de Salud por Calor." },
      source: "https://www.phila.gov/2025-06-20-health-department-declares-heat-health-emergency-sunday-june-22-through-wednesday-june-25-2025/",
      verified: VERIFIED
    },
    peco: {
      name: { en: "PECO", es: "PECO" },
      phones: [
        { label: { en: "Outages, downed wires, gas smell (24/7)", es: "Apagones, cables caídos, olor a gas (24/7)" }, num: "1-800-841-4141" },
        { label: { en: "Customer service", es: "Servicio al cliente" }, num: "1-800-494-4000" }
      ],
      url: "https://www.peco.com/outages/experiencing-an-outage/outage-map",
      note: { en: "Report outages and see the outage map. Treat every downed wire as live.", es: "Reporta apagones y mira el mapa de apagones. Trata todo cable caído como si tuviera corriente." },
      source: "https://www.phila.gov/services/safety-emergency-preparedness/human-caused-hazards/utility-interruption/",
      verified: VERIFIED
    },
    medicalCert: {
      name: { en: "Utility medical certificate", es: "Certificado médico para servicios públicos" },
      url: "https://clsphila.org/utilities/peco-pgw-shutoffs/",
      note: { en: "If someone at home has a serious illness or medical condition, a doctor, nurse practitioner, or physician assistant can certify it. That stops a PECO, PGW, or Water Department shutoff for 30 days, and it can be renewed. Call the utility and give them your provider's fax number. You do not have to say what the condition is.", es: "Si alguien en casa tiene una enfermedad o condición médica grave, un médico, enfermero practicante o asistente médico puede certificarlo. Eso detiene un corte de PECO, PGW o del Departamento de Agua por 30 días, y se puede renovar. Llama a la compañía y dales el número de fax de tu proveedor. No tienes que decir cuál es la condición." },
      source: "https://hip.phila.gov/health-alerts/medical-certifications-to-prevent-residential-utility-service-shutoffs/",
      verified: VERIFIED
    },
    puc: {
      name: { en: "PA Public Utility Commission, Bureau of Consumer Services", es: "Comisión de Servicios Públicos de PA, Oficina de Servicios al Consumidor" },
      phones: [{ label: { en: "Complaints", es: "Quejas" }, num: "1-800-692-7380" }],
      url: "https://www.puc.pa.gov/",
      note: { en: "A complaint filed before the shutoff date pauses the shutoff while the PUC looks into it. Keep paying the parts of the bill you don't dispute.", es: "Una queja presentada antes de la fecha de corte detiene el corte mientras la PUC investiga. Sigue pagando la parte de la factura que no disputas." },
      source: "https://clsphila.org/utilities/peco-pgw-shutoffs/",
      verified: VERIFIED
    },
    liheap: {
      name: { en: "LIHEAP heating help", es: "Ayuda para calefacción LIHEAP" },
      phones: [{ label: { en: "Helpline", es: "Línea de ayuda" }, num: "1-866-857-7095" }],
      url: "https://www.pa.gov/services/dhs/apply-for-the-low-income-home-energy-assistance-program-liheap",
      season: { open: "2026-11-02", close: "2027-04-23" },
      note: { en: "A grant to help pay heating bills. It does not have to be paid back. Renters and owners can apply, and you don't need an unpaid bill. Apply online through COMPASS, by phone, or at a Neighborhood Energy Center.", es: "Una ayuda para pagar la calefacción que no se devuelve. Pueden solicitarla quienes alquilan y quienes son dueños, y no necesitas una factura sin pagar. Solicita en línea en COMPASS, por teléfono o en un Centro de Energía del Vecindario." },
      source: "https://www.pa.gov/agencies/dhs/resources/liheap",
      verified: VERIFIED
    },
    eca: {
      name: { en: "Energy Coordinating Agency (Heater Hotline and Neighborhood Energy Centers)", es: "Energy Coordinating Agency (Línea de Calefactores y Centros de Energía del Vecindario)" },
      phones: [{ label: { en: "Heater Hotline", es: "Línea de Calefactores (Heater Hotline)" }, num: "(215) 568-7190" }],
      url: "https://www.ecasavesenergy.org/",
      note: { en: "Free emergency heater repairs for income-eligible households, plus help applying for bill assistance at a neighborhood center near you. In cold weather you may reach an answering service; they will call you back.", es: "Reparaciones de emergencia gratuitas de calefactores para hogares que califican por ingresos, y ayuda para solicitar asistencia con facturas en un centro cerca de ti. Cuando hace frío puede contestar un servicio de mensajes; te devolverán la llamada." },
      source: "https://www.phila.gov/services/water-gas-utilities/get-emergency-home-heater-repairs",
      verified: "2026-11-30"
    },
    uesf: {
      name: { en: "Utility Emergency Services Fund", es: "Fondo de Servicios de Emergencia para Servicios Públicos (UESF)" },
      phones: [{ label: { en: "Main line", es: "Línea principal" }, num: "(215) 814-6835" }],
      url: "https://www.uesfacts.org/",
      note: { en: "Grants for households facing a utility shutoff.", es: "Ayudas para hogares que enfrentan un corte de servicio." },
      source: "https://hip.phila.gov/heat-health-emergency-resources/",
      verified: VERIFIED
    },
    noHeat: {
      name: { en: "No-heat complaint (Licenses & Inspections)", es: "Queja por falta de calefacción (Licencias e Inspecciones)" },
      phones: [{ label: { en: "Report it", es: "Repórtalo" }, num: "311" }],
      url: "https://www.phila.gov/2026-01-30-know-your-heat-rights-staying-safe-and-warm-during-philadelphias-cold-months/",
      note: { en: "From October 1 to April 30, rentals must be able to heat every room to at least 68°F. L&I treats no-heat complaints as a priority and aims to respond within 3 business days.", es: "Del 1 de octubre al 30 de abril, las viviendas de alquiler deben poder calentar cada cuarto a por lo menos 68°F. L&I da prioridad a estas quejas y busca responder en 3 días hábiles." },
      source: "https://www.phila.gov/departments/department-of-licenses-and-inspections/inspections/code-enforcement/",
      verified: VERIFIED
    },
    bsrp: {
      name: { en: "Basic Systems Repair Program (PHDC)", es: "Programa de Reparación de Sistemas Básicos (PHDC)" },
      phones: [
        { label: { en: "Home repair line", es: "Línea de reparaciones" }, num: "(215) 448-2160" },
        { label: { en: "TTY", es: "TTY" }, num: "(215) 448-2184" }
      ],
      url: "https://phdcphila.org/",
      note: { en: "Free emergency repairs to heating, electrical, plumbing, and roofs for income-eligible homeowners who live in the home.", es: "Reparaciones de emergencia gratis de calefacción, electricidad, plomería y techos para dueños que viven en la casa y califican por ingresos." },
      source: "https://www.phila.gov/media/20250128115132/Housing-Resource-Guide-2025.pdf",
      verified: VERIFIED
    },
    builtToLast: {
      name: { en: "Built to Last (Philadelphia Energy Authority)", es: "Built to Last (Autoridad de Energía de Filadelfia)" },
      url: "https://philaenergy.org/programs/residents-communities/built-to-last/",
      note: { en: "One place to coordinate home repairs, energy upgrades, and solar for low-income homeowners. Funding has been uncertain in 2026, so ask about current openings.", es: "Un solo lugar para coordinar reparaciones, mejoras de energía y paneles solares para dueños de bajos ingresos. Sus fondos han sido inciertos en 2026, así que pregunta si hay cupos." },
      source: "https://www.spotlightpa.org/news/2026/08/philadelphia-climate-change-goals-budget-sustainability-political-environment/",
      verified: VERIFIED
    },
    opd: {
      name: { en: "Office for People with Disabilities (City of Philadelphia)", es: "Oficina para Personas con Discapacidades (Ciudad de Filadelfia)" },
      phones: [{ label: { en: "Main line", es: "Línea principal" }, num: "(215) 686-2798" }],
      email: "ada.request@phila.gov",
      url: "https://www.phila.gov/departments/office-for-people-with-disabilities/",
      note: { en: "Ask for an accommodation from any City program, or file a grievance if a City service shut you out. Houses the Mayor's Commission on People with Disabilities.", es: "Pide un ajuste razonable a cualquier programa de la Ciudad, o presenta una queja si un servicio de la Ciudad te dejó fuera. Incluye la Comisión del Alcalde sobre Personas con Discapacidades." },
      source: "https://www.phila.gov/departments/office-for-people-with-disabilities/",
      verified: VERIFIED
    },
    septaAccess: {
      name: { en: "SEPTA Access (paratransit, formerly CCT Connect)", es: "SEPTA Access (paratránsito, antes CCT Connect)" },
      phones: [
        { label: { en: "Customer service, weekdays 8 a.m. to 5 p.m.", es: "Servicio al cliente, días de semana de 8 a.m. a 5 p.m." }, num: "(215) 580-7145" },
        { label: { en: "TDD/TTY", es: "TDD/TTY" }, num: "(215) 580-7712" }
      ],
      url: "https://wwww.septa.org/access/",
      note: { en: "If SEPTA suspends bus service for bad weather, paratransit is suspended too. Book trips to a cooling center or shelter early, and keep a backup ride.", es: "Si SEPTA suspende el servicio de autobús por mal tiempo, el paratránsito también se suspende. Reserva temprano los viajes a un centro de enfriamiento o refugio, y ten un plan de transporte alterno." },
      source: "https://wwww.septa.org/cct/standing-orders",
      verified: VERIFIED
    },
    pa211: {
      name: { en: "PA 211", es: "PA 211" },
      phones: [{ label: { en: "Call or text", es: "Llama o envía texto" }, num: "211" }],
      url: "https://www.pa211.org/",
      note: { en: "A free line that connects you to local help for bills, housing, food, and more.", es: "Una línea gratis que te conecta con ayuda local para facturas, vivienda, comida y más." },
      source: "https://www.nationalfuel.com/wp-content/uploads/documents/medical_certificate_guidance.pdf",
      verified: VERIFIED
    },
    resilienceToolkit: {
      name: { en: "Community Climate Resilience Toolkit (Office of Sustainability)", es: "Kit de Resiliencia Climática Comunitaria (Oficina de Sostenibilidad)" },
      email: "sustainability@phila.gov",
      url: "https://www.phila.gov/2026-11-02-philadelphia-launches-community-climate-resilience-toolkit/",
      note: { en: "Launched November 2026. Tools for gathering neighbors to talk about climate risks and get ready together. The City is also updating its Climate Resilience Plan with resident input.", es: "Lanzado en noviembre de 2026. Herramientas para reunir a los vecinos, hablar de riesgos climáticos y prepararse juntos. La Ciudad también está actualizando su Plan de Resiliencia Climática con la opinión de residentes." },
      source: "https://www.phila.gov/2026-11-02-philadelphia-launches-community-climate-resilience-toolkit/",
      verified: VERIFIED
    },
    pejac: {
      name: { en: "Philadelphia Environmental Justice Advisory Commission", es: "Comisión Asesora de Justicia Ambiental de Filadelfia (PEJAC)" },
      url: "https://www.phila.gov/2025-02-25-spotlight-environmental-justice-month-and-resources-for-residents/",
      note: { en: "Led by residents with lived experience of environmental injustice. Meetings are public.", es: "Dirigida por residentes con experiencia vivida de injusticia ambiental. Las reuniones son públicas." },
      source: "https://www.phila.gov/2025-02-25-spotlight-environmental-justice-month-and-resources-for-residents/",
      verified: VERIFIED
    },
    transitForward: {
      name: { en: "Transit Forward Philadelphia", es: "Transit Forward Philadelphia" },
      url: "https://www.transitforwardphilly.org/",
      note: { en: "A coalition pushing for frequent, reliable, accessible transit, one of the biggest climate tools a city has.", es: "Una coalición que lucha por transporte público frecuente, confiable y accesible, una de las mejores herramientas climáticas de una ciudad." },
      source: "https://www.transitforwardphilly.org/",
      verified: VERIFIED
    },
    disabilityPride: {
      name: { en: "Disability Pride Pennsylvania", es: "Disability Pride Pennsylvania" },
      url: "https://disabilitypridepa.org/",
      note: { en: "A Disabled-led nonprofit that hosts community celebrations and advocacy across Pennsylvania.", es: "Una organización sin fines de lucro dirigida por personas discapacitadas que organiza celebraciones comunitarias y abogacía en Pensilvania." },
      source: "https://disabilitypridepa.org/",
      verified: VERIFIED
    },
    libertyResources: {
      name: { en: "Liberty Resources", es: "Liberty Resources" },
      url: "https://www.libertyresources.org/",
      note: { en: "A consumer-controlled Center for Independent Living run by and for Disabled people. Helped plan ReadyPhiladelphia's accessible alerts.", es: "Un Centro de Vida Independiente controlado por sus usuarios, dirigido por y para personas discapacitadas. Ayudó a planear las alertas accesibles de ReadyPhiladelphia." },
      source: "https://www.phila.gov/readyphiladelphia-faqs/",
      verified: VERIFIED
    },
    councilmember: {
      name: { en: "Your City Councilmember", es: "Tu concejal o concejala" },
      url: "https://phlcouncil.com/",
      note: { en: "Every block has a district Councilmember, plus seven at-large members. A short, specific email about one problem on your block gets read.", es: "Cada cuadra tiene un concejal de distrito, más siete concejales generales. Un correo corto y específico sobre un problema de tu cuadra sí se lee." },
      source: "https://phlcouncil.com/",
      verified: VERIFIED
    }
  };

  /* Companion tools in the Vibe Coding for Climate Justice series. */
  var TOOLS = {
    floodRisk: { name: "FloodRisk Philly", url: "https://meyeringn.github.io/floodrisk-philly/", note: { en: "Check FEMA flood zones and sewer stress for an address. In English and Spanish.", es: "Revisa zonas de inundación de FEMA y la presión del alcantarillado para una dirección. En inglés y español." } },
    canopy: { name: "CanopyWatch", url: "https://meyeringn.github.io/canopy-watch/", note: { en: "Map tree canopy and heat by neighborhood.", es: "Mapa de árboles y calor por vecindario." } },
    refuge: { name: "ClimateRefuge Philly", url: "https://meyeringn.github.io/climate-refuge-philly/", note: { en: "Find a place to cool off or warm up.", es: "Encuentra un lugar para refrescarte o calentarte." } },
    vitalGrid: { name: "VitalGrid", url: "https://meyeringn.github.io/vitalgrid/", note: { en: "See where people who rely on powered medical equipment live, by ZIP code.", es: "Mira dónde viven, por código postal, las personas que dependen de equipos médicos eléctricos." } }
  };

  /*
   * Lines (concerns). Each stop has:
   *   when: "now" (right now) | "week" (this week) | "connect" (people to join)
   *   if:   optional conditions: { now: true } | { tenure: "rent" | "own" } | { lens: "medical" | "disabled" | "older" | "paratransit" }
   *   season: optional key the engine checks against today's date
   */
  var LINES = [
    {
      id: "heat", letter: "H", color: "#C2410C", ink: "#FFFFFF",
      name: { en: "Heat Line", es: "Línea del Calor" },
      tagline: { en: "Extreme heat, no AC, hot apartments", es: "Calor extremo, sin aire acondicionado, apartamentos calientes" },
      keywords: ["heat", "hot", "heatwave", "heat wave", "summer", "ac", "air conditioning", "air conditioner", "cooling", "cool off", "sweat", "unbearable", "temperature", "calor", "caliente", "verano", "aire acondicionado", "enfriar", "ola de calor"],
      why: { en: "Extreme heat is Philadelphia's deadliest natural hazard. It hits hardest on blocks with few trees and lots of pavement, and in homes without air conditioning.", es: "El calor extremo es el peligro natural más mortal de Filadelfia. Golpea más en cuadras con pocos árboles y mucho pavimento, y en casas sin aire acondicionado." },
      stops: [
        { when: "now", if: { now: true }, title: { en: "If someone feels sick from the heat, call for help", es: "Si alguien se siente mal por el calor, pide ayuda" }, body: { en: "Confusion, fainting, or hot dry skin can mean heat stroke. Call 911. For questions, call the Heatline and talk to a nurse.", es: "Confusión, desmayos o piel caliente y seca pueden ser golpe de calor. Llama al 911. Si tienes preguntas, llama a la Heatline y habla con una enfermera." }, resources: ["911", "heatline"] },
        { when: "now", title: { en: "Get to a cooling center", es: "Ve a un centro de enfriamiento" }, body: { en: "Call 311 or check the City's heat page for the nearest air-conditioned site and its hours today.", es: "Llama al 311 o mira la página de calor de la Ciudad para encontrar el sitio con aire acondicionado más cercano y su horario de hoy." }, resources: ["coolingCenters", "parksRec"], tools: ["refuge"] },
        { when: "week", title: { en: "Sign up for heat alerts", es: "Inscríbete en las alertas de calor" }, body: { en: "ReadyPhiladelphia texts you when the City declares a Heat Health Emergency, which opens the Heatline and stops utility shutoffs.", es: "ReadyPhiladelphia te envía un texto cuando la Ciudad declara una Emergencia de Salud por Calor, que abre la Heatline y detiene los cortes de servicios." }, resources: ["readyPhila"] },
        { when: "week", if: { lens: "older" }, title: { en: "Set up a daily check-in", es: "Organiza una llamada diaria" }, body: { en: "Pick a neighbor or relative who will call or knock every day of a heat wave. PCA's Helpline can connect older adults to more support.", es: "Escoge a un vecino o familiar que llame o toque la puerta cada día de una ola de calor. La línea de ayuda de PCA puede conectar a personas mayores con más apoyo." }, resources: ["heatline"] },
        { when: "week", if: { lens: "paratransit" }, title: { en: "Plan your ride before the heat wave", es: "Planea tu viaje antes de la ola de calor" }, body: { en: "Book paratransit to a cooling center early. If buses stop for weather, paratransit stops too, so line up a backup ride.", es: "Reserva temprano el paratránsito a un centro de enfriamiento. Si los autobuses paran por el clima, el paratránsito también, así que ten un viaje alterno." }, resources: ["septaAccess"] },
        { when: "week", season: "trees", title: { en: "Plant shade for next summer", es: "Siembra sombra para el próximo verano" }, body: { en: "A free yard or street tree cools your block for decades.", es: "Un árbol gratis para tu patio o acera refresca tu cuadra por décadas." }, resources: ["treePhilly"], tools: ["canopy"] },
        { when: "connect", title: { en: "Push for cooler blocks", es: "Lucha por cuadras más frescas" }, body: { en: "Tell your Councilmember which block needs trees, shade, or a cooling site. Bring a neighbor.", es: "Dile a tu concejal qué cuadra necesita árboles, sombra o un sitio para refrescarse. Lleva a un vecino." }, resources: ["councilmember", "resilienceToolkit"] }
      ],
      transfers: ["power", "green"]
    },
    {
      id: "water", letter: "W", color: "#1D4ED8", ink: "#FFFFFF",
      name: { en: "Water Line", es: "Línea del Agua" },
      tagline: { en: "Street flooding, basement backups, heavy rain", es: "Calles inundadas, sótanos con reflujo, lluvias fuertes" },
      keywords: ["flood", "flooding", "floods", "rain", "storm", "basement", "sewer", "backup", "backs up", "drain", "storm drain", "inlet", "puddle", "water", "leak", "inundación", "inunda", "lluvia", "tormenta", "sótano", "alcantarilla", "desagüe", "agua"],
      why: { en: "Much of Philadelphia shares one pipe for rain and sewage. Heavy storms can overload it, flooding streets and pushing sewer water into basements.", es: "Gran parte de Filadelfia usa una sola tubería para lluvia y aguas negras. Las tormentas fuertes la sobrecargan, inundan calles y empujan aguas negras a los sótanos." },
      stops: [
        { when: "now", if: { now: true }, title: { en: "Stay safe first", es: "Primero, mantente a salvo" }, body: { en: "Never walk or drive through floodwater, and stay out of a flooded basement until you know the power is off. Call 911 if anyone is trapped.", es: "Nunca camines ni manejes por agua de inundación, y no entres a un sótano inundado hasta saber que no hay electricidad. Llama al 911 si alguien está atrapado." }, resources: ["911"] },
        { when: "now", title: { en: "Report it while the water is still there", es: "Repórtalo mientras el agua sigue ahí" }, body: { en: "Call the Water Department hotline. Take photos or video. For a basement backup, an inspector can sample the water before you pump it out.", es: "Llama a la línea del Departamento de Agua. Toma fotos o video. Si es un reflujo en el sótano, un inspector puede tomar una muestra antes de que saques el agua." }, resources: ["pwdHotline"] },
        { when: "week", title: { en: "File a flood report", es: "Llena un reporte de inundación" }, body: { en: "Reports are how the City decides where flood fixes go. Add the date and how deep the water got.", es: "Con los reportes la Ciudad decide dónde hacer arreglos. Incluye la fecha y qué tan profunda llegó el agua." }, resources: ["floodSurvey"], tools: ["floodRisk"] },
        { when: "week", if: { tenure: "own" }, title: { en: "Ask for a free backwater valve", es: "Pide una válvula antirretorno gratis" }, body: { en: "If sewer water has backed up into your basement, you may qualify for free installation.", es: "Si las aguas negras se han devuelto a tu sótano, puede que califiques para una instalación gratis." }, resources: ["basementBackup"] },
        { when: "week", if: { tenure: "rent" }, title: { en: "Tell your landlord in writing", es: "Avísale a tu casero por escrito" }, body: { en: "Text or email the date, photos, and that you called the Water Department. Keep a copy. Renters can also buy flood insurance for their belongings.", es: "Envía por texto o correo la fecha, fotos y que llamaste al Departamento de Agua. Guarda una copia. Quienes alquilan también pueden comprar seguro contra inundaciones para sus pertenencias." }, resources: ["floodInsurance"] },
        { when: "week", if: { tenure: "own" }, title: { en: "Check your flood insurance", es: "Revisa tu seguro contra inundaciones" }, body: { en: "Most homeowner policies don't cover floods. Anyone in the city can buy federal flood insurance.", es: "La mayoría de las pólizas de casa no cubren inundaciones. Cualquier persona en la ciudad puede comprar seguro federal." }, resources: ["floodInsurance"] },
        { when: "week", if: { lens: "medical" }, title: { en: "Move medical supplies up", es: "Sube tus suministros médicos" }, body: { en: "Keep medicine, chargers, and mobility equipment off the basement floor, and keep an outage plan ready in case water knocks out power.", es: "Mantén medicinas, cargadores y equipos de movilidad fuera del piso del sótano, y ten listo un plan por si el agua corta la electricidad." }, resources: ["peco"], tools: ["vitalGrid"] },
        { when: "connect", title: { en: "Soak up rain where it falls", es: "Absorbe la lluvia donde cae" }, body: { en: "Rain Check gives free rain barrels and helps pay for rain gardens. Ask neighbors to report flooding too: more reports, more attention.", es: "Rain Check da barriles de lluvia gratis y ayuda a pagar jardines de lluvia. Pide a tus vecinos que también reporten inundaciones: más reportes, más atención." }, resources: ["rainCheck", "councilmember"] }
      ],
      transfers: ["power", "green"]
    },
    {
      id: "air", letter: "A", color: "#5B4B8A", ink: "#FFFFFF",
      name: { en: "Air Line", es: "Línea del Aire" },
      tagline: { en: "Smoke, odors, dust, idling trucks, asthma", es: "Humo, olores, polvo, camiones encendidos, asma" },
      keywords: ["air", "air quality", "smell", "odor", "smoke", "dust", "fumes", "pollution", "asthma", "breathe", "breathing", "idling", "truck", "trucks", "diesel", "refinery", "factory", "wildfire", "haze", "aire", "olor", "humo", "polvo", "contaminación", "respirar", "camiones", "fábrica"],
      why: { en: "Air pollution clusters near highways, ports, and industry, often in the same neighborhoods that face the most heat and flooding.", es: "La contaminación del aire se concentra cerca de autopistas, puertos e industrias, muchas veces en los mismos vecindarios con más calor e inundaciones." },
      stops: [
        { when: "now", if: { now: true }, title: { en: "If it's hard to breathe, get help", es: "Si cuesta respirar, busca ayuda" }, body: { en: "Call 911 for trouble breathing. Close windows, and use an air conditioner on recirculate if you have one.", es: "Llama al 911 si hay problemas para respirar. Cierra las ventanas y usa el aire acondicionado en recirculación si tienes uno." }, resources: ["911"] },
        { when: "now", title: { en: "Check today's air quality", es: "Revisa la calidad del aire de hoy" }, body: { en: "On orange, red, or purple days, limit time outside, especially for people with asthma or heart and lung conditions.", es: "En días naranja, rojo o morado, limita el tiempo afuera, sobre todo si tienes asma o problemas del corazón o los pulmones." }, resources: ["airnow"] },
        { when: "week", title: { en: "Report the source", es: "Reporta la fuente" }, body: { en: "Air Management Services investigates dust, smoke, odor, and idling trucks and buses. Note the time, place, and what you saw or smelled. Idling complaints are checked the same day.", es: "Servicios de Gestión del Aire investiga polvo, humo, olores y camiones o autobuses encendidos. Anota la hora, el lugar y lo que viste u oliste. Las quejas por motores encendidos se revisan el mismo día." }, resources: ["ams"] },
        { when: "week", title: { en: "Ask to hear about permits near you", es: "Pide que te avisen de permisos cerca de ti" }, body: { en: "In environmental justice areas, major polluters' permits get extra public notice. Ask to be on the list.", es: "En zonas de justicia ambiental, los permisos de los grandes contaminantes tienen más aviso público. Pide estar en la lista." }, resources: ["amsEJ"] },
        { when: "connect", title: { en: "Join neighbors fighting for clean air", es: "Únete a vecinos que luchan por el aire limpio" }, body: { en: "These groups track polluters, testify at hearings, and win.", es: "Estos grupos vigilan a los contaminantes, testifican en audiencias y ganan." }, resources: ["cleanAirCouncil", "phillyThrive", "pejac"] }
      ],
      transfers: ["heat", "civic"]
    },
    {
      id: "green", letter: "G", color: "#136C2E", ink: "#FFFFFF",
      name: { en: "Green Line", es: "Línea Verde" },
      tagline: { en: "Trees, shade, parks, greening your block", es: "Árboles, sombra, parques, reverdecer tu cuadra" },
      keywords: ["tree", "trees", "shade", "park", "parks", "green", "garden", "plant", "canopy", "concrete", "pavement", "lot", "vacant", "árbol", "árboles", "sombra", "parque", "jardín", "verde", "sembrar"],
      why: { en: "Trees cool blocks by several degrees, soak up rain, and clean the air. Philadelphia's tree canopy is uneven, and the gaps follow old lines of disinvestment.", es: "Los árboles refrescan las cuadras varios grados, absorben la lluvia y limpian el aire. Los árboles de Filadelfia están mal repartidos, y los huecos siguen viejas líneas de abandono." },
      stops: [
        { when: "now", title: { en: "See your block's tree gap", es: "Mira la falta de árboles en tu cuadra" }, body: { en: "Map tree canopy and heat by neighborhood to make your case.", es: "Mira el mapa de árboles y calor por vecindario para defender tu caso." }, resources: [], tools: ["canopy"] },
        { when: "week", season: "trees", title: { en: "Get a free tree", es: "Consigue un árbol gratis" }, body: { en: "Yard trees are given out each spring and fall. Street trees are planted by the City. If you can't plant it yourself, ask for free delivery and planting.", es: "Los árboles para patio se regalan cada primavera y otoño. Los árboles de acera los siembra la Ciudad. Si no puedes sembrarlo, pide entrega y siembra gratis." }, resources: ["treePhilly"] },
        { when: "week", if: { tenure: "rent" }, title: { en: "Ask your landlord", es: "Pregúntale a tu casero" }, body: { en: "Yard trees and rain barrels need the owner's OK. A short note with the program link makes it easy to say yes.", es: "Los árboles de patio y los barriles de lluvia necesitan permiso del dueño. Una nota corta con el enlace del programa facilita que diga que sí." }, resources: ["rainCheck"] },
        { when: "week", if: { tenure: "own" }, title: { en: "Green your property", es: "Reverdece tu propiedad" }, body: { en: "Rain Check helps pay to replace pavement with plants and to add rain gardens.", es: "Rain Check ayuda a pagar para cambiar pavimento por plantas y agregar jardines de lluvia." }, resources: ["rainCheck"] },
        { when: "connect", title: { en: "Organize your block", es: "Organiza tu cuadra" }, body: { en: "Gather neighbors with the City's new resilience toolkit, then bring one clear ask to your Councilmember.", es: "Reúne a tus vecinos con el nuevo kit de resiliencia de la Ciudad y luego lleva una petición clara a tu concejal." }, resources: ["resilienceToolkit", "councilmember"] }
      ],
      transfers: ["heat", "water"]
    },
    {
      id: "power", letter: "P", color: "#F2B705", ink: "#111111",
      name: { en: "Power Line", es: "Línea de la Energía" },
      tagline: { en: "Outages, shutoffs, no heat, high energy bills", es: "Apagones, cortes, sin calefacción, facturas altas" },
      keywords: ["power", "outage", "blackout", "electric", "electricity", "peco", "pgw", "gas", "bill", "bills", "shutoff", "shut off", "disconnect", "no heat", "heater", "furnace", "boiler", "cold", "freezing", "winter", "oxygen", "ventilator", "cpap", "wheelchair charger", "luz", "electricidad", "apagón", "factura", "corte", "calefacción", "frío", "invierno"],
      why: { en: "Storms and heat waves strain the grid, and high bills force hard choices. For people who rely on powered medical equipment, an outage is an emergency.", es: "Las tormentas y olas de calor presionan la red eléctrica, y las facturas altas obligan a decisiones difíciles. Para quienes dependen de equipos médicos eléctricos, un apagón es una emergencia." },
      stops: [
        { when: "now", title: { en: "Report the outage, and stay safe", es: "Reporta el apagón y mantente a salvo" }, body: { en: "Call PECO. Stay away from downed wires. Never run a generator or grill indoors. If someone's life-sustaining equipment is losing power, call 911.", es: "Llama a PECO. Aléjate de cables caídos. Nunca uses un generador o parrilla adentro. Si el equipo que mantiene viva a una persona se queda sin energía, llama al 911." }, resources: ["peco", "911"] },
        { when: "now", if: { lens: "medical" }, title: { en: "Get a medical certificate on file", es: "Ten un certificado médico registrado" }, body: { en: "If someone at home uses powered medical equipment or has a serious condition, a medical certificate stops a shutoff for 30 days. Ask your provider now, before there's a crisis.", es: "Si alguien en casa usa equipo médico eléctrico o tiene una condición grave, un certificado médico detiene un corte por 30 días. Pídelo a tu proveedor ahora, antes de una crisis." }, resources: ["medicalCert"], tools: ["vitalGrid"] },
        { when: "now", season: "heatSeason", if: { tenure: "rent" }, title: { en: "No heat? Report your landlord", es: "¿Sin calefacción? Reporta a tu casero" }, body: { en: "From October 1 to April 30, your rental must be able to reach 68°F in every room. Report it to 311.", es: "Del 1 de octubre al 30 de abril, tu vivienda de alquiler debe poder llegar a 68°F en cada cuarto. Repórtalo al 311." }, resources: ["noHeat"] },
        { when: "now", season: "heatSeason", if: { tenure: "own" }, title: { en: "Broken heater? Call the Heater Hotline", es: "¿Calefactor dañado? Llama a la Línea de Calefactores" }, body: { en: "Income-eligible homeowners can get heater repairs. Bigger emergencies can go to the Basic Systems Repair Program.", es: "Dueños que califican por ingresos pueden recibir reparaciones. Emergencias más grandes pueden ir al Programa de Reparación de Sistemas Básicos." }, resources: ["eca", "bsrp"] },
        { when: "week", season: "liheap", title: { en: "Apply for heating help", es: "Solicita ayuda para la calefacción" }, body: { en: "LIHEAP grants help pay heating bills and don't need to be paid back.", es: "Las ayudas de LIHEAP pagan parte de la calefacción y no se devuelven." }, resources: ["liheap", "eca"] },
        { when: "week", title: { en: "Facing a shutoff? Use every protection", es: "¿Te van a cortar el servicio? Usa todas las protecciones" }, body: { en: "Ask for a payment plan, apply for grants, and if needed file a PUC complaint before the shutoff date.", es: "Pide un plan de pagos, solicita ayudas y, si hace falta, presenta una queja ante la PUC antes de la fecha de corte." }, resources: ["uesf", "puc", "pa211"] },
        { when: "week", if: { lens: "medical" }, title: { en: "Write an outage plan", es: "Escribe un plan para apagones" }, body: { en: "List your equipment, how long each battery lasts, who can take you somewhere with power, and your supplier's number. Sign up for alerts.", es: "Anota tu equipo, cuánto dura cada batería, quién puede llevarte a un lugar con electricidad y el número de tu proveedor. Inscríbete en las alertas." }, resources: ["readyPhila"] },
        { when: "connect", if: { tenure: "own" }, title: { en: "Fix the house so bills come down", es: "Arregla la casa para bajar las facturas" }, body: { en: "Repairs, insulation, and solar for low-income homeowners, coordinated in one place.", es: "Reparaciones, aislamiento y paneles solares para dueños de bajos ingresos, coordinados en un solo lugar." }, resources: ["builtToLast", "bsrp"] }
      ],
      transfers: ["heat", "water"]
    },
    {
      id: "civic", letter: "C", color: "#1F2937", ink: "#FFFFFF",
      name: { en: "Civic Line", es: "Línea Cívica" },
      tagline: { en: "Get involved, organize, change policy", es: "Participa, organiza, cambia las políticas" },
      keywords: ["involved", "get involved", "volunteer", "help out", "organize", "advocate", "advocacy", "council", "councilmember", "policy", "vote", "testify", "hearing", "start", "where to start", "action", "climate action", "join", "participar", "voluntario", "organizar", "concejal", "política", "votar", "acción", "unirme"],
      why: { en: "Climate policy in Philadelphia is being written right now, including an updated Climate Resilience Plan. The people most affected deserve a seat at that table.", es: "La política climática de Filadelfia se está escribiendo ahora mismo, incluido un nuevo Plan de Resiliencia Climática. Las personas más afectadas merecen un lugar en esa mesa." },
      stops: [
        { when: "now", title: { en: "Start with one block and one problem", es: "Empieza con una cuadra y un problema" }, body: { en: "Pick the issue you see every day: heat, flooding, air, or trees. Report it to 311 so there is a public record. Specific beats general.", es: "Escoge el problema que ves todos los días: calor, inundaciones, aire o árboles. Repórtalo al 311 para que quede un registro público. Lo específico gana a lo general." }, resources: ["philly311"] },
        { when: "week", title: { en: "Gather your neighbors", es: "Reúne a tus vecinos" }, body: { en: "The City's new toolkit walks you through a climate conversation on your block.", es: "El nuevo kit de la Ciudad te guía para tener una conversación sobre el clima en tu cuadra." }, resources: ["resilienceToolkit"] },
        { when: "week", title: { en: "Email your Councilmember", es: "Escríbele a tu concejal" }, body: { en: "Three sentences: who you are, what's happening on your block, and one thing you want done.", es: "Tres frases: quién eres, qué pasa en tu cuadra y una cosa que quieres que se haga." }, resources: ["councilmember"] },
        { when: "connect", title: { en: "Join a group already doing the work", es: "Únete a un grupo que ya hace el trabajo" }, body: { en: "Environmental justice, clean air, and transit groups are always looking for neighbors.", es: "Los grupos de justicia ambiental, aire limpio y transporte siempre buscan vecinos." }, resources: ["pejac", "cleanAirCouncil", "phillyThrive", "transitForward"] },
        { when: "connect", if: { lens: "disabled" }, title: { en: "Make sure climate plans include Disabled people", es: "Asegura que los planes climáticos incluyan a las personas discapacitadas" }, body: { en: "Ask for accommodations at public meetings, and push for evacuation, cooling, and outage plans that work for Disabled people.", es: "Pide ajustes razonables en reuniones públicas, y exige planes de evacuación, enfriamiento y apagones que funcionen para las personas discapacitadas." }, resources: ["opd", "libertyResources", "disabilityPride"] }
      ],
      transfers: ["air", "green"]
    }
  ];

  /* Stops added to every route when a lens is on. */
  var LENS_STOPS = {
    disabled: { when: "connect", title: { en: "Ask for an accommodation", es: "Pide un ajuste razonable" }, body: { en: "Any City program, from cooling centers to repair programs, must make reasonable changes so Disabled people can use it. Ask, and if it's denied, file a grievance.", es: "Cualquier programa de la Ciudad, desde centros de enfriamiento hasta programas de reparación, debe hacer cambios razonables para que las personas discapacitadas puedan usarlo. Pídelo y, si te lo niegan, presenta una queja." }, resources: ["opd"] },
    paratransit: { when: "week", title: { en: "Know when paratransit stops", es: "Sabe cuándo para el paratránsito" }, body: { en: "When SEPTA suspends buses for weather, paratransit is suspended too. Plan backup rides now.", es: "Cuando SEPTA suspende los autobuses por el clima, el paratránsito también se suspende. Planea viajes alternos ahora." }, resources: ["septaAccess"] }
  };

  var FACTS = [
    { en: "The Philadelphia Zoo, chartered in 1859 and opened in 1874, is often called America's first zoo.", es: "El Zoológico de Filadelfia, autorizado en 1859 y abierto en 1874, suele llamarse el primer zoológico de Estados Unidos." },
    { en: "William Penn planned Philadelphia as a “greene Country Towne” with five public squares. Four are still parks today.", es: "William Penn planeó Filadelfia como un “pueblo verde” con cinco plazas públicas. Cuatro siguen siendo parques hoy." },
    { en: "Mural Arts Philadelphia has helped create more than 4,000 public murals.", es: "Mural Arts Philadelphia ha ayudado a crear más de 4,000 murales públicos." },
    { en: "The Market-Frankford Line opened in 1907, one of the oldest subway lines in the country.", es: "La línea Market-Frankford abrió en 1907, una de las líneas de metro más antiguas del país." },
    { en: "Pennsylvania Hospital, founded in 1751 by Benjamin Franklin and Dr. Thomas Bond, was the nation's first hospital.", es: "El Hospital de Pensilvania, fundado en 1751 por Benjamin Franklin y el Dr. Thomas Bond, fue el primer hospital del país." }
  ];

  // The printable fridge card: which resources it lists, in order. Numbers come from RESOURCES, so the card stays in sync.
  var FRIDGE = [
    { group: { en: "Emergency", es: "Emergencia" }, ids: ["911"] },
    { group: { en: "City help", es: "Ayuda de la Ciudad" }, ids: ["philly311", "pwdHotline", "heatline", "readyPhila"] },
    { group: { en: "Power and heat", es: "Luz y calefacción" }, ids: ["peco", "puc", "liheap", "eca", "uesf"] },
    { group: { en: "Access and other help", es: "Accesibilidad y otra ayuda" }, ids: ["opd", "pa211"] }
  ];

  var data = { VERIFIED: VERIFIED, RESOURCES: RESOURCES, TOOLS: TOOLS, LINES: LINES, LENS_STOPS: LENS_STOPS, FACTS: FACTS, FRIDGE: FRIDGE };
  root.CCA_DATA = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
