// Fases del flujo creativo y sus subcategorías.
// Para añadir una subcategoría nueva, basta con añadirla aquí.
export const fases = [
  {
    slug: 'crear',
    imagen: '/ilustracion-crear.webp',
    nombre: 'Crear',
    color: '#1FD16B',
    suave: '#E3F8EA',
    borde: '#0A7A3D',
    lema: 'Herramientas para dar forma a tus ideas: IA, dibujo digital, imagen y sonido.',
    resumen: 'IA para diseño, tabletas, apps de dibujo y herramientas de imagen.',
    ilustracion: 'Un creativo dibujando con lápiz en su tableta, en un estudio lleno de bocetos.',
    subcategorias: [
      { slug: 'ia-diseno', nombre: 'IA para diseño', descripcion: 'Generadores de imágenes, vectores y logos con IA para trabajo profesional.' },
      { slug: 'ia-musica', nombre: 'IA para música', descripcion: 'Crear y producir música con ayuda de la IA.' },
      { slug: 'tabletas', nombre: 'Tabletas y equipo', descripcion: 'iPad, tabletas gráficas y accesorios para dibujar en digital.' },
      { slug: 'apps-dibujo', nombre: 'Apps de dibujo', descripcion: 'Aplicaciones para ilustrar y pintar en digital.' },
      { slug: 'programas-diseno', nombre: 'Programas de diseño', descripcion: 'Suites para foto, vector y maquetación: Adobe, Affinity y alternativas.' }
    ],
    tareas: ['Generar imágenes con IA', 'Crear un logo', 'Dibujar en digital', 'Hacer música con IA'],
    calculadoras: [{ nombre: '¿Con qué IA lo hago?', texto: 'Dinos la tarea y tu presupuesto y te recomendamos dos o tres opciones.', url: null }]
  },
  {
    slug: 'publicar',
    imagen: '/ilustracion-publicar.webp',
    nombre: 'Publicar',
    color: '#FFC83D',
    suave: '#FFF3CC',
    borde: '#8A6400',
    lema: 'Todo lo que necesitas para enseñar tu trabajo al mundo: portfolio, web y hosting.',
    resumen: 'Hosting, portfolios y webs para enseñar tu trabajo.',
    ilustracion: 'Una ilustradora colgando sus obras en una galería.',
    subcategorias: [
      { slug: 'hosting', nombre: 'Hosting', descripcion: 'Dónde alojar tu web o tu portfolio sin complicarte.' },
      { slug: 'portfolio', nombre: 'Portfolios', descripcion: 'Plataformas y formas de crear tu portfolio online.' },
      { slug: 'webs', nombre: 'Webs para creativos', descripcion: 'Creadores de webs y alternativas para tu presencia online.' }
    ],
    tareas: ['Montar mi portfolio', 'Elegir hosting', 'Crear mi web'],
    calculadoras: [{ nombre: '¿Qué hosting necesito?', texto: 'Según tus visitas, el peso de tus imágenes y si vas a vender.', url: null }]
  },
  {
    slug: 'difundir',
    imagen: '/ilustracion-difundir.webp',
    nombre: 'Difundir',
    color: '#FF9A8B',
    suave: '#FFE4E0',
    borde: '#9E3A2C',
    lema: 'Haz que tu trabajo llegue a quien tiene que verlo: redes, newsletters y contenidos.',
    resumen: 'Redes sociales, newsletters y programación de contenidos.',
    ilustracion: 'Una creativa con un megáfono del que salen sus ilustraciones y publicaciones.',
    subcategorias: [
      { slug: 'redes-sociales', nombre: 'Redes sociales', descripcion: 'Programar, analizar y gestionar tus redes.' },
      { slug: 'newsletter', nombre: 'Newsletters', descripcion: 'Herramientas para crear y enviar tu newsletter.' }
    ],
    tareas: ['Programar mis redes', 'Crear una newsletter'],
    calculadoras: []
  },
  {
    slug: 'gestionar',
    imagen: '/ilustracion-gestionar.webp',
    nombre: 'Gestionar',
    color: '#AEB8FF',
    suave: '#E9ECFF',
    borde: '#3D4AB8',
    lema: 'La parte menos creativa, resuelta: tarifas, facturas y organización.',
    resumen: 'Tarifas, facturación y organización de proyectos.',
    ilustracion: 'Un creativo haciendo malabares con una factura, un calendario y una calculadora.',
    subcategorias: [
      { slug: 'tarifas', nombre: 'Tarifas y precios', descripcion: 'Cuánto cobrar y cómo presupuestar tu trabajo.' },
      { slug: 'facturacion', nombre: 'Facturación', descripcion: 'Software de facturación para autónomos y estudios.' },
      { slug: 'organizacion', nombre: 'Organización', descripcion: 'Gestión de proyectos, clientes y tiempo.' }
    ],
    tareas: ['Saber cuánto cobrar', 'Facturar como autónomo'],
    calculadoras: [
      { nombre: '¿Cuánto cobro?', texto: 'Tu tarifa freelance con gastos, cuota de autónomo e impuestos.', url: '/calculadoras/tarifa-freelance/' },
      { nombre: '¿Cuánto pago de autónomo?', texto: 'Tu tramo y tu cuota a la Seguridad Social según lo que facturas y gastas.', url: '/calculadoras/cuota-autonomos/' },
      { nombre: 'IVA e IRPF de tu factura', texto: 'Suma o quita el IVA y calcula la retención y el total de tus facturas.', url: '/calculadoras/iva-irpf-factura/' }
    ]
  }
];

export const getFase = (slug) => fases.find((f) => f.slug === slug);
