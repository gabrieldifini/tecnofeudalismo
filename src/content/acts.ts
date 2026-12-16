// CONTENIDO. Fuentes complementarias: PPTX, apunte de estudio y notas de exposición.
export const opening = {
  title: ['TECNO—', 'FEUDALISMO'],
  subtitle: '¿El sigiloso sucesor del capitalismo?',
  byline: 'Yanis Varoufakis, Marx y las relaciones de poder en la economía digital',
  question: ['¿Seguimos', 'viviendo en el', 'capitalismo?'],
  lead: [
    'Las grandes empresas siguen siendo privadas, hay trabajadores asalariados, se producen mercancías, existen mercados y las empresas compiten por beneficios.',
    'Varoufakis sostiene que esas características siguen existiendo, pero que dejaron de organizar la economía de la misma manera.',
  ],
  caution:
    'El término no describe un regreso literal a la Edad Media. Es una analogía para pensar nuevas relaciones de dependencia, control y extracción de rentas mediante infraestructuras digitales.',
}

export const actI = {
  kicker: 'Acto I',
  title: 'El origen: el feudalismo',
  image: 'Imagen de paisaje feudal medieval',
  intro:
    'En el feudalismo europeo, la tierra era una fuente fundamental de riqueza y poder. Los señores controlaban territorios y derechos sobre ellos; campesinos y otros dependientes estaban sujetos a obligaciones, tributos, rentas o prestaciones de trabajo.',
  note:
    'La relación entre el señor y quienes dependían de él no era simplemente una transacción comercial: era una estructura de poder y dependencia.',
  rows: [
    ['La tierra ocupa una posición central.', 'Los medios de producción y el capital ocupan una posición central.'],
    ['El poder económico se vincula con el control de la tierra y derechos asociados.', 'El poder económico se vincula con la propiedad del capital y la organización de la producción.'],
    ['La renta tiene un papel estructural.', 'El beneficio adquiere centralidad.'],
    ['Las relaciones de dependencia están ligadas a jerarquías territoriales, políticas y sociales.', 'El trabajo asalariado y el intercambio mercantil se generalizan.'],
  ] as [string, string][],
  slide: { left: ['FEUDO', 'Tierra + dependencia'], right: ['CAPITALISMO', 'Capital + salario'] },
  caveat:
    'La transición no fue instantánea ni homogénea: las formas feudales y capitalistas coexistieron durante largos períodos.',
  bridge:
    '¿Puede surgir una nueva relación de dependencia dentro de una sociedad que todavía conserva fábricas, salarios, mercancías y mercados?',
}

export const actII = {
  kicker: 'Acto II',
  title: 'Marx: ¿qué organiza una sociedad?',
  image: 'Retrato histórico de Karl Marx',
  intro:
    'Para saber si cambió el sistema no alcanza con señalar una tecnología nueva. Marx pregunta cómo se organiza la producción material: quién posee los recursos, quién trabaja, quién decide y quién se apropia de lo producido.',
  mode: 'Un modo de producción articula fuerzas productivas y relaciones sociales de producción.',
  forces: ['Trabajo humano', 'Conocimientos y técnicas', 'Herramientas e infraestructuras', 'Recursos materiales'],
  relations: ['Quién posee', 'Quién trabaja y en qué condiciones', 'Quién organiza', 'Quién se apropia del excedente'],
  surplus: {
    title: 'Fuerza de trabajo y plusvalor',
    explanation:
      'El trabajador vende su fuerza de trabajo por un salario. Si durante la jornada produce un valor superior al equivalente de ese salario, la diferencia es plusvalor.',
    example: ['Valor producido', '100', 'Salario equivalente', '40', 'Plusvalor', '60'],
    caveat:
      'Es una simplificación pedagógica. El plusvalor es una categoría específica de Marx; no equivale sin más a cualquier ganancia o ingreso de una plataforma.',
  },
  accumulation:
    'El capital busca valorizarse: invertir, producir mercancías, venderlas y reinvertir. La competencia impulsa a reducir costos, incorporar tecnología, ampliar mercados y concentrar capital.',
  bridge: 'La pregunta para internet y los algoritmos es la misma: ¿cambió solo la herramienta o también la relación social?',
  industry: {
    image: 'Imagen de fábrica, maquinaria y trabajadores de la Revolución Industrial',
    title: 'La fábrica cambia el paisaje',
    text: 'La máquina de vapor transformó profundamente la producción, pero su aparición no significó automáticamente que hubiera nacido una sociedad nueva. La transformación tuvo que integrarse en nuevas relaciones de propiedad, trabajo y acumulación.',
  },
}

export const actIII = {
  kicker: 'Acto III',
  title: 'La mutación: de la fábrica a la plataforma',
  image: 'Imagen documental de Wall Street durante la crisis financiera de 2008',
  intro:
    'La explicación histórica de Varoufakis combina procesos de larga duración. No plantea que una crisis aislada haya creado por sí sola el tecnofeudalismo.',
  stages: [
    {
      date: '01 / RED',
      title: 'Privatización de internet',
      text: 'Una red desarrollada con participación de instituciones públicas, universidades e investigación fue poblándose de plataformas y ecosistemas privados. Comercio, búsqueda, comunicación y publicidad comenzaron a concentrarse dentro de esos entornos.',
    },
    {
      date: '02 / 2008',
      title: 'Crisis y respuesta financiera',
      text: 'Varoufakis vincula los rescates y la expansión de liquidez posterior a la crisis con condiciones que facilitaron a las grandes tecnológicas financiar inversiones, adquisiciones e infraestructura.',
    },
    {
      date: '03 / PROCESO',
      title: 'Financiarización y escala',
      text: 'La deuda, los activos financieros y las expectativas de rentabilidad ganan peso en las decisiones económicas. En paralelo, las plataformas pasan a organizar pagos, logística, consumo, trabajo y comunicación.',
    },
  ],
  definition:
    'Financiarización: aumento de la importancia de los mercados, actores e instrumentos financieros en el funcionamiento de la economía.',
  caveat:
    '2008 funciona como punto de inflexión en la narración de Varoufakis: una aceleración y reconfiguración del poder, no una causa única ni una explicación consensuada.',
  bridge: '¿Qué pasa cuando una empresa deja de ser una participante del mercado y se convierte en la infraestructura por la que el mercado funciona?',
}

export const actIV = {
  kicker: 'Acto IV',
  title: 'Un mundo detenido. Una red encendida.',
  image: 'Imagen documental de una ciudad vacía durante la pandemia',
  intro:
    'La pandemia no inaugura la dependencia digital. Acelera una transformación que ya estaba en marcha y vuelve visibles las infraestructuras privadas de las que dependían actividades cotidianas.',
  physical: {
    label: 'EL ESPACIO FÍSICO',
    items: ['Calles vacías', 'Aislamiento', 'Comercios y escuelas cerrados'],
  },
  digital: {
    label: 'LA INFRAESTRUCTURA ACTIVA',
    items: ['Trabajo remoto', 'Educación y comunicación', 'Comercio, pagos y distribución'],
  },
  note:
    'Actividades económicas, educativas y sociales se trasladan a plataformas y servicios digitales. La emergencia amplía su centralidad y la dependencia de sus reglas.',
  bridge: 'La pregunta deja de ser solo quién fabrica algo. También importa quién controla la vía por la que llega a los demás.',
}

export const actV = {
  kicker: 'Acto V',
  title: 'Capital en la nube',
  image: 'Imagen de un centro de datos e infraestructura de nube',
  intro:
    'Para Varoufakis, no es simplemente almacenamiento remoto. Es un conjunto de recursos digitales capaz de organizar y condicionar actividades económicas y sociales.',
  components: ['Software y algoritmos', 'Datos y procesamiento', 'Plataformas e interfaces', 'Redes y dispositivos', 'Cómputo y comunicación'],
  controls: ['Acceso', 'Visibilidad', 'Reglas', 'Comisiones', 'Datos', 'Reputación'],
  examples: [
    ['Google', 'Ordena qué información aparece en una búsqueda.'],
    ['Apple', 'Controla una puerta de distribución de aplicaciones.'],
    ['Amazon', 'Intermedia entre vendedores y compradores.'],
    ['Meta', 'Organiza comunicación, contenidos y atención.'],
  ],
  brands: ['Amazon', 'Google', 'Apple', 'Meta', 'Microsoft', 'NVIDIA'],
  loop: ['Más usuarios', 'Más actividad y datos', 'Más personalización y utilidad', 'Más dependencia y concentración'],
  enclosure:
    'Los cercamientos digitales evocan la privatización de tierras comunes: espacios de interacción quedan bajo reglas que sus comunidades no controlan. La analogía plantea quién gobierna esa infraestructura, no una equivalencia histórica.',
  bridge: 'La propiedad decisiva puede ser también la puerta de entrada al mercado.',
}

export const actVI = {
  kicker: 'Acto VI',
  title: 'Un territorio gobernado por reglas privadas',
  intro:
    'Una plataforma puede reunir oferta y demanda, pero también decidir quién participa, qué aparece primero, qué comisiones se cobran, qué datos circulan y quién puede ser expulsado. Para Varoufakis, deja de ser un intermediario neutral.',
  actors: [
    { name: 'Nubelistas', role: 'Controlan el capital en la nube y las plataformas dominantes.' },
    { name: 'Capitalistas vasallos', role: 'Producen y buscan beneficios, pero dependen de plataformas para llegar a clientes.' },
    { name: 'Proletarios de la nube', role: 'Trabajan en infraestructuras digitales o bajo gestión algorítmica.' },
    { name: 'Siervos de la nube', role: 'Usuarios cuya actividad aporta datos, atención, interacciones y contenidos.' },
  ],
  amazon: {
    title: 'Amazon: mercado e infraestructura',
    roles: ['Venta directa', 'Marketplace', 'Logística', 'Publicidad', 'Computación en la nube'],
    text: 'Un comerciante puede ganar alcance y logística, pero queda sujeto a comisiones, reglas, reputación, posicionamiento algorítmico y decisiones de la plataforma. El ejemplo muestra una dependencia posible; no prueba por sí solo toda la tesis.',
    question: '¿Es un mercado donde participan comerciantes o una infraestructura privada que gobierna ese mercado? ¿Puede ser ambas cosas?',
  },
  distinction: [
    { name: 'Beneficio', text: 'Ingreso asociado a producir o comercializar, después de cubrir costos.' },
    { name: 'Renta', text: 'Ingreso por controlar un recurso, derecho o posición que permite cobrar por acceso o uso.' },
  ],
  caveat:
    'No toda comisión es renta, ni el beneficio desaparece. El capitalismo también conoce rentas del suelo, intereses, patentes y monopolios. La tesis es que la renta de la nube adquiere un peso estructural nuevo.',
  users:
    'Búsquedas, publicaciones, valoraciones, ubicación e interacciones pueden aportar datos y atención. Varoufakis interpreta esa actividad no remunerada como parte de la reproducción del capital en la nube; no significa que cada clic sea trabajo asalariado ni genere valor monetario directo.',
  overlap: 'Estas posiciones son un mapa interpretativo, no casilleros excluyentes: una persona puede ser trabajadora, consumidora, creadora y usuaria dependiente a la vez.',
  bridge: '¿Qué se está cobrando: producir algo o permitir el acceso a un espacio controlado por otro?',
}

export const actVII = {
  kicker: 'Acto VII',
  title: 'La tesis de Varoufakis',
  portrait: 'Retrato fotográfico de Yanis Varoufakis',
  byline: 'Economista y exministro de Finanzas de Grecia. Tecnofeudalismo se publicó originalmente en 2023; la edición en español es de Ariel, 2024.',
  claim:
    'El capitalismo no habría desaparecido de golpe: según Varoufakis, el capital en la nube y las plataformas privadas desplazan parcialmente al mercado y al beneficio como organizadores dominantes, mientras la renta de acceso gana centralidad.',
  circuit: [
    ['Nubelistas', 'Controlan plataformas e infraestructura'],
    ['Capital en la nube', 'Organiza acceso, visibilidad e intercambios'],
    ['Dependencia', 'Empresas, trabajadores y usuarios actúan dentro de esos entornos'],
    ['Rentas', 'El control del acceso refuerza la posición de sus propietarios'],
  ],
  lenses: [
    { name: 'Marx', question: '¿Quién posee los medios de producción y se apropia del excedente?', color: 'marx' },
    { name: 'Varoufakis', question: '¿Quién controla las infraestructuras digitales y extrae rentas?', color: 'varoufakis' },
    { name: 'Foucault', question: '¿Cómo se organizan conductas, posibilidades de acción y visibilidad?', color: 'foucault' },
  ],
  foucault:
    'Rankings, recomendaciones, reputación y moderación ordenan lo que aparece y las posibilidades de acción. Foucault ofrece aquí una lente complementaria sobre el poder; no una teoría económica equivalente a la de Marx o Varoufakis.',
  caveat:
    'La comparación feudal ilumina relaciones de dependencia, pero no afirma que las plataformas sean señores medievales ni que usuarios y comerciantes tengan servidumbre jurídica.',
  bridge: '¿Es una nueva relación de producción o una nueva fase del capitalismo?',
}

export const actVIII = {
  kicker: 'Acto VIII',
  title: 'La tesis también debe rendir cuentas',
  objections: [
    { title: 'El capitalismo persiste', text: 'Siguen existiendo trabajo asalariado, mercancías, inversión, competencia y búsqueda de beneficios. La economía digital depende además de energía, dispositivos, fábricas, logística y trabajo.' },
    { title: 'La renta no es nueva', text: 'Rentas del suelo, intereses, patentes, licencias y monopolios ya formaban parte del capitalismo.' },
    { title: 'Las plataformas también producen', text: 'Invierten, contratan, construyen infraestructura, crean servicios y compiten, aunque con concentración y efectos de red.' },
    { title: 'La analogía tiene límites', text: 'Las relaciones actuales están mediadas por contratos, leyes, Estados y mercados globales. Dependencia no equivale a servidumbre medieval.' },
    { title: '¿Desaparecieron los mercados?', text: 'Las plataformas aún reúnen compradores y vendedores y facilitan intercambios. Quizá sean mercados privados muy concentrados.' },
  ],
  alternatives: [
    { name: 'Capitalismo de plataformas', text: 'Una forma contemporánea del capitalismo en la que las plataformas concentran datos, infraestructura e intermediación.' },
    { name: 'Capitalismo rentista', text: 'Una economía donde cobran importancia los ingresos por activos, derechos exclusivos y posiciones monopólicas.' },
  ],
  readings: [
    { author: 'Nicholas Gane · 2024', title: '“Capitalism is capitalism, not technofeudalism”' },
    { author: 'Jeremy Gilbert · 2024', title: '“Techno-feudalism or platform capitalism? Conceptualising the digital society”' },
  ],
  alternativesQuestion:
    'Si la dependencia está inscrita en la infraestructura, la disputa también es por su propiedad, diseño y gobierno.',
  options: ['Regulación antimonopólica', 'Interoperabilidad y portabilidad', 'Sindicatos y organización colectiva', 'Cooperativas y bienes comunes digitales'],
  question: '¿Alcanza con regular las plataformas o hay que disputar quién es dueño de la infraestructura?',
}

export const finale = {
  summary: [
    'El capital en la nube se vuelve una infraestructura central.',
    'Quienes la controlan pueden imponer condiciones y extraer rentas.',
    'Esa dependencia es lo que Varoufakis compara con vasallaje y servidumbre.',
  ],
  question: '¿Tecnofeudalismo nombra una ruptura histórica o es una metáfora potente para describir el capitalismo digital contemporáneo?',
  bibliography: [
    'Yanis Varoufakis, Tecnofeudalismo. El sigiloso sucesor del capitalismo. Ariel, edición en español, 2024 (publicación original: 2023).',
    'Karl Marx, El capital, Libro I: mercancía, fuerza de trabajo, plusvalor y acumulación.',
    'Nick Srnicek, Capitalismo de plataformas, 2016.',
    'Nicholas Gane, “Capitalism is capitalism, not technofeudalism”, 2024.',
    'Jeremy Gilbert, “Techno-feudalism or platform capitalism? Conceptualising the digital society”, 2024.',
  ],
  video: {
    label: 'Claudio Álvarez Terán, “TECNO-FEUDALISMO. Yanis Varoufakis. ¿Por qué somos siervos en la nube?”',
    url: 'https://youtu.be/CzgkHIwSkP8',
  },
  note:
    'La etiqueta puede revelar una transformación importante y también ocultar continuidades capitalistas. Su poder explicativo sigue abierto a discusión.',
}
