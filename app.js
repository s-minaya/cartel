// La web, una pantalla cada vez. Lo que escriben se guarda solo en el navegador (localStorage).
'use strict';

const CLAVE = 'web-ia-v1';

// ---------------------------------------------------------------- Las preguntas (plan-web.md, "Las preguntas")
const PREGUNTAS = [
  {
    id: 'tipo', resumen: 'Para qué', tipo: 'una',
    pregunta: '¿Para qué lo vas a configurar?',
    opciones: [['negocio', 'Mi negocio'], ['asociacion', 'Mi asociación o mi club'], ['tu', 'Lo que ofrezco yo']],
  },
  {
    id: 'nombre', resumen: 'Nombre', tipo: 'linea',
    pregunta: '¿Cómo se llama?', ayuda: 'Tal cual quieres que salga.',
    ejemplo: { negocio: 'Peluquería Lucía', asociacion: 'Asociación Cultural La Vega', tu: 'Carmen, arreglos de costura' },
  },
  {
    id: 'que', resumen: 'Qué hacéis', tipo: 'texto',
    pregunta: '¿Qué hacéis?', ayuda: 'En una o dos frases, como se lo contarías a alguien que no te conoce.',
    ejemplo: {
      negocio: 'Peluquería de señoras y caballeros: cortes, color y peinados para bodas.',
      asociacion: 'Talleres de pintura y teatro, y excursiones para los socios.',
      tu: 'Arreglo ropa: bajos, cremalleras y ajustes. Recojo y llevo.',
    },
  },
  {
    id: 'quien', resumen: 'Para quién', tipo: 'texto',
    pregunta: '¿Para quién?', ayuda: 'Tus clientes o tus socios.',
    ejemplo: {
      negocio: 'Mujeres del pueblo de 40 a 70 años; en primavera, novias.',
      asociacion: 'Vecinos, sobre todo jubilados y familias con niños.',
      tu: 'Vecinos del pueblo, muchos mayores.',
    },
  },
  {
    id: 'porque', resumen: 'Por qué te eligen', tipo: 'texto',
    pregunta: '¿Por qué te eligen?', ayuda: 'Lo que te diferencia. Saldrá en tus anuncios.',
    ejemplo: {
      negocio: 'Trato de toda la vida y precios de pueblo.',
      asociacion: 'Es barato y se hace amistad.',
      tu: 'Rápido, buen precio y sin salir de casa.',
    },
  },
  {
    id: 'tono', resumen: 'Cómo les hablas', tipo: 'texto',
    pregunta: '¿Cómo les hablas?', ayuda: 'De tú o de usted, y cómo.',
    ejemplo: { negocio: 'De tú, cercano y con cariño.', asociacion: 'De tú, alegre.', tu: 'De usted, con respeto y cariño.' },
  },
  {
    id: 'datos', resumen: 'Datos', tipo: 'texto',
    pregunta: '¿Qué datos pones para que te encuentren?',
    ayuda: 'Solo lo que pondrías en un cartel en la calle, escrito como quieres que salga: la IA lo copiará tal cual.',
    ayudaExtra: { tu: 'Mejor un teléfono que tu dirección.' },
    ejemplo: {
      negocio: 'Calle Real 12, Cúllar Vega. 600 000 000. Horario. Instagram.',
      asociacion: 'Casa de la Cultura. Correo. Facebook.',
      tu: 'WhatsApp: 600 000 000, por las tardes.',
    },
  },
  {
    id: 'sitios', resumen: 'Dónde publicas', tipo: 'varias',
    pregunta: '¿Dónde publicas?',
    ayuda: 'Los sitios donde sueles publicar. Cuando no le digas dónde va algo, te dará a elegir entre estos.',
    opciones: [
      ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['whatsapp', 'WhatsApp'], ['google', 'Google'],
      ['web', 'Tu web'], ['papel', 'En papel (escaparate o tablón)'],
    ],
  },
  {
    id: 'firma', resumen: 'Firma', tipo: 'linea',
    pregunta: '¿Quién firma las respuestas a las reseñas?', ayuda: 'Con un nombre, suena a una persona.',
    ejemplo: { negocio: 'Lucía', asociacion: 'La junta de la Asociación Cultural La Vega', tu: 'Carmen' },
  },
  {
    id: 'nunca', resumen: 'Lo que no quieres', tipo: 'texto',
    pregunta: '¿Qué no quieres que salga nunca?', ayuda: 'Palabras, promesas, fotos… Si no se te ocurre nada, escribe «Nada».',
    ejemplo: { negocio: 'Prometer descuentos.', asociacion: 'Fotos de los niños.', tu: 'Mi dirección.' },
  },
  {
    id: 'logo', resumen: 'Logo', tipo: 'una',
    pregunta: '¿Tienes logo?', ayuda: 'El de verdad, para que la IA no se invente uno.',
    ayudaExtra: { asociacion: 'Si no sabes si puedes usarlo, di que no.' },
    opciones: [['si', 'Sí'], ['no', 'No']],
    notas: {
      si: 'Tenlo guardado en el ordenador: lo adjuntarás cada vez que pidas un cartel.',
      no: 'Vale: la IA pondrá tu nombre con letra clara y no se inventará un logo.',
    },
  },
  {
    id: 'colores', resumen: 'Colores', tipo: 'texto',
    pregunta: '¿Qué colores usas?', ayuda: 'Con palabras. Si no tienes, «No tengo».',
    ejemplo: {
      negocio: 'Rosa palo y gris oscuro, los del logo.',
      asociacion: 'Verde y blanco.',
      tu: 'No tengo: que elija la IA, que se lea bien.',
    },
  },
];

// ---------------------------------------------------------------- Lo que cambia en cada texto (plan-web.md, "Cómo se monta cada texto" y "Lo que cambia en cada herramienta")
const TIPO = {
  negocio: 'Es un negocio. Escribe en plural, en nombre del negocio.',
  asociacion: 'Es una asociación. Escribe en plural, en nombre de la asociación.',
  tu: 'Soy yo quien ofrece el servicio. Escribe en primera persona, como yo.',
};
const NOMBRES_SITIOS = {
  instagram: 'Instagram', facebook: 'Facebook', whatsapp: 'WhatsApp', google: 'Google',
  web: 'la web', papel: 'en papel (escaparate o tablón)',
};
const LINEA_IMAGEN = {
  claude: '- Tú no haces imágenes: si te pido un cartel, dime que lo pida en ChatGPT o en Gemini, en Carteles.',
  chatgpt: '- Si te pido una imagen o un cartel, dime que lo pida en el proyecto Carteles, que está preparado para eso.',
  gemini: '- Si te pido una imagen o un cartel, dime que lo pida con la habilidad Carteles, que está preparada para eso.',
};
const LOGO_CONTEXTO = {
  si: 'Te lo adjuntaré en el mensaje. Si no lo ves, pídemelo antes de hacer el cartel.',
  no: 'No tengo.',
};
const REGLA_LOGO = {
  chatgpt: '- El cartel, en dos pasos. Primero, hazlo con tu generador de imágenes, con todos los textos y un hueco liso, del color del fondo y vacío, donde quede bien el logo. Después, con código, pega en ese hueco el archivo del logo que te adjunto, tal cual: sin redibujarlo ni cambiarle los colores ni la forma.',
  gemini: '- El logo, tal cual: no lo redibujes ni lo cambies.',
  sinLogo: '- No te inventes un logo: pon el nombre, con letra clara.',
};
const HABILIDADES = {
  resenas: { nombre: 'Reseñas', descripcion: 'Contesta las reseñas de {nombre}. Úsala cuando te pegue una reseña o te pida contestar a un cliente.' },
  anuncios: { nombre: 'Anuncios', descripcion: 'Escribe los anuncios de {nombre} para redes, WhatsApp y Google. Úsala cuando te pida anunciar algo.' },
  carteles: { nombre: 'Carteles', descripcion: 'Hace los carteles de {nombre}. Úsala cuando te pida un cartel o una imagen para anunciar algo.' },
};
const DIRECCIONES = {
  claude: 'https://claude.ai/new',
  chatgpt: 'https://chatgpt.com/',
  gemini: 'https://gemini.google.com/app',
};

// ---------------------------------------------------------------- Los pasos de cada herramienta
// Cada paso: la acción, la captura con la marca de dónde pulsar ([centro x, centro y, ancho, alto], en píxeles
// de la captura), "Tu pantalla debería verse así" (despues) y la ayuda. Un paso con "copiar" tiene el botón de copiar.
const EXPLICAR_TEXTO = 'El texto lleva cuatro de las cinco instrucciones del primer día: el rol, el contexto, las restricciones y el formato de salida. La quinta, la tarea exacta, se la dices tú en cada chat: «Contesta esta reseña», «Quiero anunciar las cestas de Navidad». Si le falta algo, te lo pregunta.';

function pasosProyectoClaude(tarea) {
  const resenas = tarea === 'resenas';
  const nombre = HABILIDADES[tarea].nombre;
  return [
    {
      accion: (resenas ? '' : 'Ahora, Anuncios. ') + 'Pulsa «Proyectos», en el menú de la izquierda.',
      captura: resenas ? 'claude-1-inicio' : 'claude-8-listo', marca: [66, 220, 124, 44],
      despues: 'claude-2-proyectos',
      ayuda: ['¿No ves el menú? Pulsa el cuadradito de arriba a la izquierda, al lado de «Claude».'],
    },
    {
      accion: 'Pulsa «Nuevo proyecto», el botón negro de arriba a la derecha.',
      captura: 'claude-2-proyectos', marca: [854, 135, 150, 48],
      despues: 'claude-3-nuevo-proyecto',
      ayuda: ['Si ya tienes proyectos, salen en la lista. El botón está en el mismo sitio.'],
    },
    {
      accion: `En la primera caja, «¿En qué está trabajando?», escribe: ${nombre}. La segunda caja, déjala vacía: Claude no la lee.`,
      captura: 'claude-3-nuevo-proyecto', marca: [480, 499, 490, 48],
      despues: resenas ? 'claude-4-nombre' : 'claude-4-nombre-anuncios',
    },
    {
      accion: 'Pulsa «Crear proyecto».',
      nota: 'Se queda fijado en el menú de la izquierda, en «Fijados». Desde ahí entrarás cada vez.',
      captura: resenas ? 'claude-4-nombre' : 'claude-4-nombre-anuncios', marca: [656, 685, 140, 46],
      despues: resenas ? 'claude-5-proyecto' : 'claude-5-proyecto-anuncios',
      ayuda: ['¿No se puede pulsar? Comprueba que has escrito el nombre.'],
    },
    {
      accion: 'Pulsa el + de «Instrucciones».',
      captura: resenas ? 'claude-5-proyecto' : 'claude-5-proyecto-anuncios',
      marca: [896, 616, 50, 50],
      despues: resenas ? 'claude-6-instrucciones' : 'claude-9-anuncios',
      ayuda: ['¿No lo ves? Baja un poco con la rueda del ratón: está debajo de la caja de escribir.'],
    },
    {
      accion: `Copia tu texto de ${nombre} con este botón.`,
      copiar: tarea, herramienta: 'claude', explicar: resenas,
      ayuda: ['¿No pone «Copiado»? Vuelve a pulsar el botón.'],
    },
    {
      accion: 'Pega el texto en la caja grande: pulsa dentro con el botón derecho del ratón y elige «Pegar».',
      captura: resenas ? 'claude-6-instrucciones' : 'claude-9-anuncios', marca: [480, 570, 690, 336], cuadro: true,
      despues: resenas ? 'claude-7-pegado' : 'claude-10-anuncios-pegado',
      despuesNota: 'Comprueba que termina en «…cambia solo eso.»: así sabes que está entero.',
      ayuda: ['¿Se ha pegado otra cosa? Borra lo de la caja, vuelve a la web, pulsa «Copiar» otra vez y pega.'],
    },
    {
      accion: 'Pulsa «Guardar instrucciones».',
      captura: resenas ? 'claude-7-pegado' : 'claude-10-anuncios-pegado', marca: [732, 785, 180, 42],
      despues: resenas ? 'claude-8-listo' : 'claude-11-anuncios-listo',
      despuesNota: 'En «Instrucciones» se ve el principio de tu texto.',
      ayuda: ['¿El botón está gris? La caja está vacía: vuelve al paso de pegar.'],
    },
  ].map((p) => Object.assign(p, { grupo: nombre, id: 'claude-' + tarea }));
}

// ChatGPT: Reseñas, Anuncios y Carteles. Las capturas de Anuncios y Carteles están montadas con las de
// Reseñas (pruebas/montar-capturas.js), salvo las de pegar.
function pasosProyectoChatgpt(tarea) {
  const resenas = tarea === 'resenas';
  const nombre = HABILIDADES[tarea].nombre;
  const img = (deResenas) => (resenas ? deResenas : deResenas.replace(/-[a-z]+$/, '-' + tarea));
  const pegado = { resenas: 'chatgpt-8-pegado', anuncios: 'chatgpt-10-anuncios-pegado', carteles: 'chatgpt-11-carteles-pegado' }[tarea];
  const pasos = [];
  if (resenas) {
    pasos.push({
      accion: 'Pulsa «Abrir ChatGPT». Se abre en la ventana de la derecha, en lugar de Claude.',
      abrir: 'chatgpt',
      despues: 'chatgpt-1-inicio',
      ayuda: ['¿Te pide entrar? Entra con tu cuenta de ChatGPT, ahí mismo.'],
    });
  }
  pasos.push(
    {
      accion: (resenas ? '' : `Ahora, ${nombre}. `) + 'Pon el ratón encima de «Proyectos», en el menú de la izquierda. A la derecha sale un +: púlsalo.',
      captura: resenas ? 'chatgpt-2-proyectos' : 'chatgpt-2-' + tarea, marca: [307, 462, 40, 40],
      despues: 'chatgpt-3-nuevo-proyecto',
      ayuda: ['¿No sale el +? Deja el ratón quieto encima de la palabra «Proyectos».', '¿No ves el menú? Pulsa el cuadradito de arriba, al lado de la lupa.'],
    },
    {
      accion: `Escribe el nombre: ${nombre}.`,
      nota: '«Memoria predeterminada», déjalo como está.',
      captura: 'chatgpt-3-nuevo-proyecto', marca: [480, 525, 490, 48],
      despues: img('chatgpt-4-nombre'),
    },
    {
      accion: 'Pulsa «Crear proyecto».',
      nota: 'Sale en el menú de la izquierda, en «Proyectos». Desde ahí entrarás cada vez.',
      captura: img('chatgpt-4-nombre'), marca: [660, 667, 132, 46],
      despues: img('chatgpt-5-proyecto'),
      ayuda: ['¿No se puede pulsar? Comprueba que has escrito el nombre.'],
    },
    {
      accion: 'Pulsa los tres puntos (•••), arriba a la derecha.',
      captura: img('chatgpt-5-proyecto'), marca: [901, 177, 48, 48],
      despues: img('chatgpt-6-menu'),
    },
    {
      accion: 'Pulsa «Ajustes del proyecto».',
      captura: img('chatgpt-6-menu'), marca: [823, 228, 200, 42],
      despues: img('chatgpt-7-ajustes'),
    },
    {
      accion: `Copia tu texto de ${nombre} con este botón.`,
      copiar: tarea, herramienta: 'chatgpt',
      notaLogo: tarea === 'carteles' ? NOTA_LOGO.replace('{dónde}', 'el proyecto') : '',
      ayuda: ['¿No pone «Copiado»? Vuelve a pulsar el botón.'],
    },
    {
      accion: 'Pega el texto en la caja de «Instrucciones»: pulsa dentro con el botón derecho del ratón y elige «Pegar».',
      captura: img('chatgpt-7-ajustes'), marca: [480, 495, 494, 70], cuadro: true,
      despues: pegado,
      despuesNota: 'La caja es pequeña y solo verás el final. Comprueba que termina en «…cambia solo eso.»: así sabes que está entero.',
      ayuda: ['¿Se ha pegado otra cosa? Borra lo de la caja, vuelve a la web, pulsa «Copiar» otra vez y pega.'],
    },
    {
      accion: 'Pulsa «Guardar».',
      captura: pegado, marca: [677, 851, 100, 44],
      despues: resenas ? 'chatgpt-9-listo' : 'chatgpt-5-' + tarea,
      despuesNota: 'Al guardar, no cambia nada en la pantalla: es normal. Si quieres quedarte tranquilo, vuelve a abrir ••• → «Ajustes del proyecto» y verás tus instrucciones.',
      ayuda: ['¿No ves «Guardar»? Sale al pegar el texto. Si no lo ves, vuelve a pegar.'],
    },
  );
  return pasos.map((p) => Object.assign(p, { grupo: nombre, id: 'chatgpt-' + tarea }));
}

// Gemini: las habilidades se crean pegando en el chat el mensaje que las crea (mensajeGemini).
const NOTA_LOGO = 'El logo no va en {dónde}: lo adjuntarás en el mensaje cada vez que pidas un cartel. Así sale igual que el tuyo.';
function pasosHabilidadGemini(tarea) {
  const resenas = tarea === 'resenas';
  const nombre = HABILIDADES[tarea].nombre;
  const pegado = resenas ? 'gemini-2-pegado' : `gemini-2-${tarea}-pegado`;
  const respuesta = resenas ? 'gemini-3-respuesta' : `gemini-3-${tarea}-respuesta`;
  const anterior = { anuncios: 'gemini-3-respuesta', carteles: 'gemini-3-anuncios-respuesta' }[tarea];
  const pasos = [];
  if (resenas) {
    pasos.push({
      accion: 'Pulsa «Abrir Gemini». Se abre en la ventana de la derecha.',
      nota: 'Gemini solo funciona con una cuenta de Google (la de Gmail).',
      abrir: 'gemini',
      despues: 'gemini-1-inicio',
      ayuda: ['¿Te pide entrar? Entra con tu cuenta de Gmail, ahí mismo.', '¿Ves otras imágenes en el centro? Es normal: Gemini cambia su portada.'],
    });
  } else {
    pasos.push({
      accion: `Ahora, ${nombre}. Pulsa el lápiz, arriba a la derecha: se abre un chat nuevo.`,
      captura: anterior, marca: [892, 119, 46, 46],
      despues: 'gemini-1-inicio',
      ayuda: ['¿Ves otras imágenes en el centro, o ninguna? Es normal: Gemini cambia su portada.'],
    });
  }
  pasos.push(
    {
      accion: `Copia el mensaje que crea tu habilidad ${nombre}.`,
      nota: `El mensaje le pide a Gemini que cree la habilidad y lleva dentro tu texto de ${nombre}.`,
      copiar: tarea, herramienta: 'gemini',
      notaLogo: tarea === 'carteles' ? NOTA_LOGO.replace('{dónde}', 'la habilidad') : '',
      ayuda: ['¿No pone «Copiado»? Vuelve a pulsar el botón.'],
    },
    {
      accion: 'Pega el mensaje en la caja «Pregunta a Gemini»: pulsa dentro con el botón derecho del ratón y elige «Pegar».',
      captura: 'gemini-1-inicio', marca: [480, 978, 672, 80],
      despues: pegado,
      despuesNota: 'Solo verás el final: el mensaje es largo. Comprueba que termina en «…cambia solo eso.»: así sabes que está entero.',
      ayuda: ['¿Se ha pegado otra cosa? Borra lo de la caja, vuelve a la web, pulsa «Copiar» otra vez y pega.'],
    },
    {
      accion: 'Pulsa la flecha para enviarlo.',
      captura: pegado, marca: [773, 981, 50, 50],
      despues: respuesta,
      despuesNota: 'Gemini te dice que la habilidad ya está guardada. ' + (resenas
        ? 'El nombre sale como «resenas», sin eñe ni mayúscula: es normal.'
        : `El nombre sale como «${tarea}», en minúscula: es normal.`),
      ayuda: ['¿No dice que la ha guardado? Pulsa el lápiz de arriba a la derecha y vuelve a pegar el mensaje.'],
    },
  );
  return pasos.map((p) => Object.assign(p, { grupo: nombre, id: 'gemini-' + tarea }));
}

// Cambiar las instrucciones, a mano, en cada herramienta. Solo la captura de dónde pulsar: la de cada paso
// es la pantalla que deja el anterior.
const CAMBIAR = {
  Claude: [
    ['Entra en el proyecto, en «Fijados», y pulsa el lápiz de «Instrucciones».', 'claude-8-listo', [896, 616, 46, 46]],
    ['Cambia lo que necesites y pulsa «Guardar instrucciones».', 'claude-7-pegado', [732, 785, 180, 42]],
  ],
  ChatGPT: [
    ['Entra en el proyecto, en «Proyectos», y pulsa los tres puntos (•••), arriba a la derecha.', 'chatgpt-5-proyecto', [901, 177, 48, 48]],
    ['Pulsa «Ajustes del proyecto».', 'chatgpt-6-menu', [823, 228, 200, 42]],
    ['Cambia lo que necesites en «Instrucciones» y pulsa «Guardar».', 'chatgpt-8-pegado', [677, 851, 100, 44]],
  ],
  Gemini: [
    ['Pulsa ☰, arriba a la izquierda.', 'gemini-5-menu', [33, 118, 52, 52]],
    ['Pulsa «Más» y después «Personalizar».', 'gemini-6-mas', [393, 406, 180, 42]],
    ['Cierra el menú con la X.', 'gemini-7-cerrar-menu', [288, 119, 46, 46]],
    ['Pulsa «Habilidades».', 'gemini-8-personalizar', [405, 189, 124, 42]],
    ['Pulsa los tres puntos (⋯) de la habilidad que quieres cambiar.', 'gemini-9-habilidades', [433, 445, 44, 44]],
    ['Pulsa «Editar manualmente».', 'gemini-10-editar', [358, 561, 176, 38]],
    ['Cambia lo que necesites en «Instrucciones» y pulsa «Guardar».', 'gemini-11-editar-instrucciones', [743, 181, 86, 42],
      'Para volver al chat, pulsa «Gemini», arriba a la izquierda.'],
  ],
};

const PASOS = {
  claude: [...pasosProyectoClaude('resenas'), ...pasosProyectoClaude('anuncios')],
  chatgpt: ['resenas', 'anuncios', 'carteles'].flatMap((t) => pasosProyectoChatgpt(t)),
  gemini: ['resenas', 'anuncios', 'carteles'].flatMap((t) => pasosHabilidadGemini(t)),
  cambiar: Object.entries(CAMBIAR).flatMap(([app, pasos]) => pasos.map(([accion, captura, marca, nota]) => ({
    accion, captura, marca, nota, app, grupo: app, id: 'cambiar-' + app.toLowerCase(),
  }))),
};
const NOMBRES_HERRAMIENTAS = { claude: 'Claude', chatgpt: 'ChatGPT', gemini: 'Gemini' };

// ---------------------------------------------------------------- El guardado
let estado = { respuestas: {}, pantalla: 'inicio', desdeResumen: false };
try {
  const guardado = JSON.parse(localStorage.getItem(CLAVE));
  if (guardado && guardado.respuestas) estado = Object.assign(estado, guardado);
} catch (e) { /* sin guardado */ }
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* navegador sin guardado */ }
}
const R = () => estado.respuestas;

// ---------------------------------------------------------------- Montar los textos
// Una respuesta de varias líneas se junta en una, para que no rompa la lista del texto.
function enUnaLinea(valor) {
  const lineas = String(valor || '').split('\n').map((l) => l.trim()).filter(Boolean);
  if (lineas.length < 2) return lineas.join('');
  // Si la línea ya acaba en signo (. , ; : ! ? … o un paréntesis), no se le pone punto.
  return lineas.map((l, i) => (i < lineas.length - 1 && !/[.,;:!?…)]$/.test(l) ? l + '.' : l)).join(' ');
}
function listaConY(cosas) {
  if (cosas.length < 2) return cosas.join('');
  return cosas.slice(0, -1).join(', ') + ' y ' + cosas[cosas.length - 1];
}
// «Nada» también vale entre comillas o con signos: "Nada", «Nada», Nada!, nada.
function sinNada(valor) { return /^[\s"'«»“”¡!.]*nada[\s"'«»“”!.…]*$/i.test(valor || ''); }

// tarea: resenas, anuncios o carteles. herramienta: claude, chatgpt o gemini.
function montar(tarea, herramienta) {
  const r = R();
  let texto = TEXTOS[tarea];
  if (sinNada(r.nunca)) texto = texto.split('\n').filter((l) => !l.includes('{lo que no quieres}')).join('\n');
  const huecos = {
    '{nombre}': enUnaLinea(r.nombre),
    '{tipo}': TIPO[r.tipo] || '',
    '{qué hacéis}': enUnaLinea(r.que),
    '{para quién}': enUnaLinea(r.quien),
    '{por qué te eligen}': enUnaLinea(r.porque),
    '{cómo les hablas}': enUnaLinea(r.tono),
    '{datos}': enUnaLinea(r.datos),
    '{sitios}': listaConY((r.sitios || []).map((s) => NOMBRES_SITIOS[s])),
    '{firma}': enUnaLinea(r.firma),
    '{lo que no quieres}': enUnaLinea(r.nunca),
    '{colores}': enUnaLinea(r.colores),
    '{logo}': LOGO_CONTEXTO[r.logo] || '',
    '{la regla del logo}': r.logo === 'si' ? REGLA_LOGO[herramienta] : REGLA_LOGO.sinLogo,
    '{la línea de la imagen}': LINEA_IMAGEN[herramienta],
  };
  for (const [hueco, valor] of Object.entries(huecos)) texto = texto.split(hueco).join(valor);
  return texto;
}
// El mensaje que crea la habilidad en Gemini.
function mensajeGemini(tarea) {
  const h = HABILIDADES[tarea];
  return TEXTOS.gemini
    .split('{nombre de la habilidad}').join(h.nombre)
    .split('{descripción}').join(h.descripcion.split('{nombre}').join(enUnaLinea(R().nombre)))
    .split('{el texto}').join(montar(tarea, 'gemini'));
}

// Lo que se copia en cada herramienta: en Gemini, el mensaje que crea la habilidad; en las otras, el texto.
function paraPegar(tarea, herramienta) {
  return herramienta === 'gemini' ? mensajeGemini(tarea) : montar(tarea, herramienta);
}

// ---------------------------------------------------------------- Las pantallas de las preguntas
const crear = (etiqueta, atributos = {}, texto) => {
  const el = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos)) el.setAttribute(k, v);
  if (texto !== undefined) el.textContent = texto;
  return el;
};

function pintarPreguntas() {
  const sitio = document.getElementById('preguntas');
  PREGUNTAS.forEach((p, i) => {
    const s = crear('section', { class: 'pantalla', id: 'p-' + p.id, 'data-parte': 'negocio', 'data-pregunta': i + 1 });
    s.appendChild(crear('h1', { class: 'pregunta-titulo', id: 'titulo-' + p.id }, p.pregunta));
    if (p.ayuda) s.appendChild(crear('p', { class: 'ayuda-pregunta', 'data-ayuda': p.id }));

    if (p.tipo === 'linea' || p.tipo === 'texto') {
      const campo = p.tipo === 'linea'
        ? crear('input', { type: 'text', autocomplete: 'off' })
        : crear('textarea', { rows: 3 });
      campo.setAttribute('data-campo', p.id);
      campo.setAttribute('aria-labelledby', 'titulo-' + p.id);
      s.appendChild(campo);
      const ej = crear('p', { class: 'ejemplo' });
      ej.appendChild(crear('strong', {}, 'Por ejemplo: '));
      ej.appendChild(crear('span', { 'data-ejemplo': p.id }));
      s.appendChild(ej);
    } else {
      const grupo = crear('div', { class: 'opciones', role: p.tipo === 'una' ? 'radiogroup' : 'group', 'aria-labelledby': 'titulo-' + p.id });
      for (const [valor, texto] of p.opciones) {
        const opcion = crear('label', { class: 'opcion' });
        const input = crear('input', { type: p.tipo === 'una' ? 'radio' : 'checkbox', name: p.id, value: valor, 'data-campo': p.id });
        opcion.appendChild(input);
        opcion.appendChild(crear('span', {}, texto));
        grupo.appendChild(opcion);
      }
      s.appendChild(grupo);
      if (p.notas) s.appendChild(crear('p', { class: 'recuadro nota-respuesta', 'data-nota': p.id }));
    }

    s.appendChild(crear('p', { class: 'aviso-falta', role: 'alert' },
      p.tipo === 'texto' || p.tipo === 'linea' ? 'Contesta para seguir. Si no se te ocurre, mira el ejemplo.' : 'Elige para seguir.'));

    const botones = crear('div', { class: 'botones' });
    botones.appendChild(crear('button', { class: 'atras', type: 'button' }, 'Atrás'));
    botones.appendChild(crear('button', { class: 'siguiente', type: 'button' }, 'Siguiente'));
    s.appendChild(botones);
    sitio.appendChild(s);
  });
}

// Lo que cambia según la pregunta 0 y según la respuesta: ejemplos, ayudas y notas.
function actualizarPreguntas() {
  const tipo = R().tipo || 'negocio';
  for (const p of PREGUNTAS) {
    const ayuda = document.querySelector(`[data-ayuda="${p.id}"]`);
    if (ayuda) ayuda.textContent = p.ayuda + (p.ayudaExtra && p.ayudaExtra[tipo] ? ' ' + p.ayudaExtra[tipo] : '');
    const ej = document.querySelector(`[data-ejemplo="${p.id}"]`);
    if (ej) ej.textContent = p.ejemplo[tipo];
    const nota = document.querySelector(`[data-nota="${p.id}"]`);
    if (nota) {
      const valor = R()[p.id];
      nota.textContent = valor ? p.notas[valor] : '';
      nota.classList.toggle('visible', !!valor);
    }
  }
}

function rellenarCampos() {
  for (const el of document.querySelectorAll('[data-campo]')) {
    const valor = R()[el.dataset.campo];
    if (el.type === 'radio') el.checked = valor === el.value;
    else if (el.type === 'checkbox') el.checked = Array.isArray(valor) && valor.includes(el.value);
    else el.value = valor || '';
  }
}

function leerCampo(el) {
  const campo = el.dataset.campo;
  if (el.type === 'checkbox') {
    R()[campo] = [...document.querySelectorAll(`[data-campo="${campo}"]:checked`)].map((c) => c.value);
  } else if (el.type === 'radio') {
    if (el.checked) R()[campo] = el.value;
  } else {
    R()[campo] = el.value;
  }
  guardar();
  actualizarPreguntas();
  const aviso = el.closest('.pantalla').querySelector('.aviso-falta');
  if (aviso && contestada(PREGUNTAS.find((p) => p.id === campo))) aviso.classList.remove('visible');
}

function contestada(p) {
  const valor = R()[p.id];
  if (p.tipo === 'varias') return Array.isArray(valor) && valor.length > 0;
  return typeof valor === 'string' && valor.trim() !== '';
}

// ---------------------------------------------------------------- Las pantallas de los pasos
function figura(nombre, herramienta, marca, tam, cuadro) {
  // Las capturas están hechas al 125 %: no se ven más grandes que en la pantalla de verdad.
  const f = crear('figure', { class: 'marcado' });
  const img = crear('img', {
    class: 'captura', src: 'img/' + nombre + '.png', loading: 'lazy',
    alt: marca
      ? `Captura de ${herramienta}, con un círculo rojo donde hay que pulsar.`
      : `Captura de cómo debería verse ${herramienta}.`,
  });
  img.addEventListener('load', () => { f.style.maxWidth = Math.round(img.naturalWidth / 1.25) + 'px'; });
  f.appendChild(img);
  if (marca) {
    const [ancho, alto] = tam || [960, 1032];
    const [x, y, w, h] = marca;
    const pct = (v, total) => (v / total * 100).toFixed(2) + '%';
    f.appendChild(crear('span', {
      class: 'marca' + (cuadro ? ' cuadro' : ''), 'aria-hidden': 'true',
      style: `left:${pct(x - w / 2, ancho)};top:${pct(y - h / 2, alto)};width:${pct(w, ancho)};height:${pct(h, alto)}`,
    }));
  }
  return f;
}

function pintarPasos() {
  for (const sitio of document.querySelectorAll('[data-pasos]')) {
    const lista = sitio.dataset.pasos;
    const parte = sitio.dataset.parte || lista; // la parte de la barra de arriba
    const vistos = {};
    for (const p of PASOS[lista]) {
      const herramienta = p.app || NOMBRES_HERRAMIENTAS[lista];
      vistos[p.id] = (vistos[p.id] || 0) + 1;
      const s = crear('section', { class: 'pantalla', id: `${p.id}-${vistos[p.id]}`, 'data-parte': parte, 'data-paso': '', 'data-grupo': p.grupo });
      s.appendChild(crear('p', { class: 'accion' }, p.accion));
      if (p.nota) s.appendChild(crear('p', {}, p.nota));
      if (p.abrir) {
        s.appendChild(crear('p', {}, '')).appendChild(
          crear('button', { class: 'abrir', type: 'button', 'data-abrir': p.abrir }, 'Abrir ' + NOMBRES_HERRAMIENTAS[p.abrir]));
      }

      if (p.copiar) {
        const fila = crear('p', { class: 'fila-copiar' });
        fila.appendChild(crear('button', { class: 'abrir', type: 'button', 'data-copiar': p.copiar, 'data-herramienta': p.herramienta },
          (p.herramienta === 'gemini' ? 'Copiar el mensaje de ' : 'Copiar el texto de ') + HABILIDADES[p.copiar].nombre));
        fila.appendChild(crear('span', { class: 'copiado', role: 'status' }));
        s.appendChild(fila);
        if (p.explicar) s.appendChild(crear('p', { class: 'recuadro' }, EXPLICAR_TEXTO));
        // Solo si tiene logo: se enseña o se esconde al entrar en la pantalla (mostrar).
        if (p.notaLogo) s.appendChild(crear('p', { class: 'recuadro', 'data-solo-logo': '' }, p.notaLogo));
        const ver = crear('details', { class: 'ayuda ver-texto' });
        ver.appendChild(crear('summary', {}, 'Ver el texto'));
        ver.appendChild(crear('pre', { 'data-ver-texto': p.copiar, 'data-herramienta': p.herramienta }));
        s.appendChild(ver);
      }
      if (p.captura) s.appendChild(figura(p.captura, herramienta, p.marca, p.tam, p.cuadro));
      if (p.despues) {
        s.appendChild(crear('h2', {}, 'Tu pantalla debería verse así'));
        s.appendChild(figura(p.despues, herramienta));
        if (p.despuesNota) s.appendChild(crear('p', { class: 'nota-despues' }, p.despuesNota));
      }
      if (p.ayuda) {
        const ayuda = crear('details', { class: 'ayuda' });
        ayuda.appendChild(crear('summary', {}, '¿Ves otra cosa?'));
        for (const linea of p.ayuda) ayuda.appendChild(crear('p', {}, linea));
        s.appendChild(ayuda);
      }
      const botones = crear('div', { class: 'botones' });
      botones.appendChild(crear('button', { class: 'atras', type: 'button' }, 'Atrás'));
      botones.appendChild(crear('button', { class: 'siguiente', type: 'button' }, 'Siguiente'));
      s.appendChild(botones);
      sitio.appendChild(s);
    }
  }
}

// Las capturas de las pantallas del día a día, que están en index.html (data-figura).
function pintarFiguras() {
  for (const sitio of document.querySelectorAll('[data-figura]')) {
    const marca = sitio.dataset.marca.split(',').map(Number);
    sitio.replaceWith(figura(sitio.dataset.figura, sitio.dataset.app, marca));
  }
}

// ---------------------------------------------------------------- La chuleta para imprimir
// Copia lo marcado «va-en-chuleta» en las pantallas del día a día. Sin logo, lo del logo no va.
function imprimirChuleta() {
  const hoja = document.getElementById('hoja-chuleta');
  hoja.textContent = '';
  hoja.appendChild(crear('h1', {}, 'Reseñas, anuncios y carteles'));
  for (const s of document.querySelectorAll('[data-chuleta]')) {
    if (s.dataset.chuleta) hoja.appendChild(crear('h2', {}, s.dataset.chuleta));
    for (const el of s.querySelectorAll('.va-en-chuleta')) {
      if (el.hasAttribute('data-solo-logo') && R().logo !== 'si') continue;
      const copia = el.cloneNode(true);
      copia.hidden = false;
      hoja.appendChild(copia);
    }
  }
  window.print();
}

// ---------------------------------------------------------------- Copiar
async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch (e) {
    const caja = crear('textarea', { 'aria-hidden': 'true', style: 'position:fixed;left:-9999px' });
    caja.value = texto;
    document.body.appendChild(caja);
    caja.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    caja.remove();
    return ok;
  }
}
async function copiar(boton) {
  const aviso = boton.parentNode.querySelector('.copiado');
  const ok = await copiarTexto(paraPegar(boton.dataset.copiar, boton.dataset.herramienta));
  aviso.textContent = ok ? 'Copiado ✓' : 'No se ha podido copiar. Abre «Ver el texto», selecciónalo y cópialo.';
  aviso.classList.toggle('error', !ok);
}

// ---------------------------------------------------------------- El resumen
function pintarResumen() {
  const dl = document.querySelector('.resumen');
  dl.textContent = '';
  for (const p of PREGUNTAS) {
    const fila = crear('div', { class: 'fila' });
    fila.appendChild(crear('dt', {}, p.resumen));
    let valor = R()[p.id];
    if (p.tipo === 'una') valor = (p.opciones.find((o) => o[0] === valor) || [])[1];
    if (p.tipo === 'varias') valor = (valor || []).map((v) => p.opciones.find((o) => o[0] === v)[1]).join(', ');
    fila.appendChild(crear('dd', {}, valor || '—'));
    const boton = crear('button', { class: 'cambiar', type: 'button', 'data-cambiar': p.id }, 'Cambiar');
    boton.setAttribute('aria-label', 'Cambiar: ' + p.resumen);
    fila.appendChild(boton);
    dl.appendChild(fila);
  }
}

// ---------------------------------------------------------------- Abrir la IA en la mitad derecha
// La primera vez abre una ventana y la coloca en la mitad derecha. Después, Claude, ChatGPT y Gemini
// se abren en esa misma ventana, que ya está colocada.
function abrirIA(cual) {
  const ancho = Math.round(screen.availWidth / 2);
  const alto = screen.availHeight;
  const izquierda = (screen.availLeft || 0) + ancho;
  const arriba = screen.availTop || 0;
  const ventana = window.open('', 'ia-taller', `popup=yes,left=${izquierda},top=${arriba},width=${ancho},height=${alto}`);
  if (!ventana) {
    window.open(DIRECCIONES[cual], '_blank');
    return;
  }
  let nueva = false;
  try { nueva = ventana.location.href === 'about:blank'; } catch (e) { /* ya tiene otra IA abierta */ }
  if (nueva) {
    try { ventana.resizeTo(ancho, alto); ventana.moveTo(izquierda, arriba); } catch (e) { /* se queda como la abra el navegador */ }
  }
  ventana.location.href = DIRECCIONES[cual];
  ventana.focus();
}

// ---------------------------------------------------------------- Ir de una pantalla a otra
const pantallas = () => [...document.querySelectorAll('.pantalla')];
const PARTES = ['negocio', 'ventanas', 'claude', 'chatgpt', 'gemini', 'dia', 'cambiar'];

// ---------------------------------------------------------------- Cambiar las instrucciones
// Solo salen los pasos de las herramientas marcadas, en este orden. Las pantallas: cambiar-claude-1, -2…
const ORDEN_CAMBIAR = ['claude', 'chatgpt', 'gemini'];
const elegidasCambiar = () => ORDEN_CAMBIAR.filter((h) => (estado.cambiarEn || []).includes(h));
const pasosDe = (h) => [...document.querySelectorAll(`[data-pasos="cambiar"] .pantalla[id^="cambiar-${h}-"]`)];
// Si la pantalla es un paso de cambiar: su herramienta y si es el primero o el último de ella.
function pasoCambiar(seccion) {
  const m = /^cambiar-([a-z]+)-(\d+)$/.exec(seccion.id);
  if (!m) return null;
  const n = Number(m[2]);
  return { h: m[1], primero: n === 1, ultimo: n === pasosDe(m[1]).length };
}
// La siguiente (o la anterior) herramienta marcada, o ninguna.
function otraElegida(h, sentido) {
  const i = ORDEN_CAMBIAR.indexOf(h);
  const lista = elegidasCambiar().filter((x) => (sentido > 0 ? ORDEN_CAMBIAR.indexOf(x) > i : ORDEN_CAMBIAR.indexOf(x) < i));
  return sentido > 0 ? lista[0] : lista[lista.length - 1];
}

function mostrar(id, enfocar) {
  const lista = pantallas();
  const actual = lista.find((s) => s.id === id) || lista[0];
  for (const s of lista) s.classList.toggle('visible', s === actual);
  estado.pantalla = actual.id;
  guardar();
  if (location.hash !== '#' + actual.id) history.replaceState(null, '', '#' + actual.id);

  document.body.classList.toggle('en-inicio', actual.id === 'inicio');
  const parte = actual.dataset.parte;
  const indice = PARTES.indexOf(parte);
  // Hasta dónde ha llegado: las partes hasta ahí se pueden pulsar en la barra para volver a ellas.
  estado.hasta = Math.max(estado.hasta ?? -1, indice);
  guardar();
  const iCambiar = PARTES.indexOf('cambiar');
  for (const li of document.querySelectorAll('.partes li')) {
    const i = PARTES.indexOf(li.dataset.parte);
    // «Cambiar instrucciones» no es un paso que se acabe: se puede pulsar desde el día a día, sin ✓.
    const alcanzada = i === iCambiar ? estado.hasta >= iCambiar - 1 : i <= estado.hasta;
    li.classList.toggle('ahora', i === indice);
    li.classList.toggle('hecha', alcanzada && i !== indice && i !== iCambiar);
    li.classList.toggle('disponible', alcanzada && i !== indice && i === iCambiar);
    li.querySelector('button').disabled = !alcanzada || i === indice;
    if (i === indice) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  }

  if (actual.id === 'resumen') { pintarResumen(); estado.desdeResumen = false; guardar(); }
  if (actual.id === 'cambiar') {
    for (const c of actual.querySelectorAll('[name="cambiar-en"]')) c.checked = (estado.cambiarEn || []).includes(c.value);
  }
  // En el último paso de una herramienta: «Siguiente» si queda otra marcada; si no, «Hecho».
  const paso = pasoCambiar(actual);
  if (paso && paso.ultimo) actual.querySelector('.siguiente').textContent = otraElegida(paso.h, 1) ? 'Siguiente' : 'Hecho';
  const siguiente = actual.querySelector('.siguiente');
  if (actual.dataset.pregunta && siguiente) siguiente.textContent = estado.desdeResumen ? 'Volver al resumen' : 'Siguiente';
  for (const aviso of actual.querySelectorAll('.aviso-falta')) aviso.classList.remove('visible');
  for (const aviso of actual.querySelectorAll('.copiado')) aviso.textContent = '';
  for (const nota of actual.querySelectorAll('[data-solo-logo]')) nota.hidden = R().logo !== 'si';
  for (const pre of actual.querySelectorAll('[data-ver-texto]')) pre.textContent = paraPegar(pre.dataset.verTexto, pre.dataset.herramienta);

  window.scrollTo(0, 0);
  if (enfocar) {
    const campo = actual.querySelector('input[type="text"], textarea');
    const destino = campo || actual.querySelector('h1, .cuenta, .accion');
    if (destino) {
      if (!campo) destino.setAttribute('tabindex', '-1');
      destino.focus({ preventScroll: true });
    }
  }
}

function ir(desplazamiento) {
  const lista = pantallas();
  const i = lista.findIndex((s) => s.id === estado.pantalla);
  const destino = lista[Math.min(Math.max(i + desplazamiento, 0), lista.length - 1)];
  mostrar(destino.id, true);
}

function siguiente(seccion) {
  const n = seccion.dataset.pregunta;
  if (n) {
    const p = PREGUNTAS[n - 1];
    if (!contestada(p)) {
      seccion.querySelector('.aviso-falta').classList.add('visible');
      return;
    }
    if (estado.desdeResumen) { mostrar('resumen', true); return; }
  }
  if (seccion.id === 'cambiar') {
    const primera = elegidasCambiar()[0];
    if (!primera) { seccion.querySelector('.aviso-falta').classList.add('visible'); return; }
    mostrar(pasosDe(primera)[0].id, true);
    return;
  }
  const paso = pasoCambiar(seccion);
  if (paso && paso.ultimo) {
    const otra = otraElegida(paso.h, 1);
    if (otra) { mostrar(pasosDe(otra)[0].id, true); return; }
    // «Hecho»: vuelve a la portada, con las casillas sin marcar para la próxima vez.
    estado.cambiarEn = [];
    mostrar('cambiar', true);
    return;
  }
  ir(1);
}

function atras(seccion) {
  const paso = pasoCambiar(seccion);
  if (paso && paso.primero) {
    const otra = otraElegida(paso.h, -1);
    mostrar(otra ? pasosDe(otra).slice(-1)[0].id : 'cambiar', true);
    return;
  }
  ir(-1);
}

// "Pregunta 3 de 12" y "Paso 1 de 2", contando dentro de cada parte.
function ponerCuentas() {
  for (const s of document.querySelectorAll('[data-pregunta]')) {
    s.insertBefore(crear('p', { class: 'cuenta' }, `Pregunta ${s.dataset.pregunta} de ${PREGUNTAS.length}`), s.firstChild);
  }
  // Dentro de cada parte, por grupos si los hay: "Reseñas · Paso 3 de 8".
  const grupos = {};
  for (const s of document.querySelectorAll('[data-paso]')) {
    const clave = s.dataset.parte + '|' + (s.dataset.grupo || '');
    (grupos[clave] = grupos[clave] || []).push(s);
  }
  for (const lista of Object.values(grupos)) {
    lista.forEach((s, i) => {
      const grupo = s.dataset.grupo ? s.dataset.grupo + ' · ' : '';
      s.insertBefore(crear('p', { class: 'cuenta' }, `${grupo}Paso ${i + 1} de ${lista.length}`), s.firstChild);
    });
  }
}

// Desde la barra de arriba, a la primera pantalla de cada parte. «Tu negocio», al resumen si ya lo ha pasado.
function irAParte(parte) {
  if (parte === 'negocio' && estado.hasta > 0) mostrar('resumen', true);
  else mostrar(parte, true);
}

// Borrar las respuestas y volver al inicio, después de confirmarlo.
function borrarTodo() {
  try { localStorage.removeItem(CLAVE); } catch (e) { /* navegador sin guardado */ }
  history.replaceState(null, '', location.pathname + location.search);
  location.reload();
}

// ---------------------------------------------------------------- Arranque
pintarPreguntas();
pintarPasos();
pintarFiguras();
ponerCuentas();
rellenarCampos();
actualizarPreguntas();

document.addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (!boton) return;
  const seccion = boton.closest('.pantalla');
  const dialogo = document.getElementById('borrar');
  if (boton.dataset.irParte) irAParte(boton.dataset.irParte);
  else if (boton.dataset.ir) mostrar(boton.dataset.ir, true);
  else if (boton.hasAttribute('data-borrar-abrir')) dialogo.showModal();
  else if (boton.hasAttribute('data-borrar-no')) dialogo.close();
  else if (boton.hasAttribute('data-borrar-si')) borrarTodo();
  else if (boton.hasAttribute('data-imprimir')) imprimirChuleta();
  else if (boton.classList.contains('siguiente')) siguiente(seccion);
  else if (boton.classList.contains('atras')) atras(seccion);
  else if (boton.dataset.cambiar) { estado.desdeResumen = true; mostrar('p-' + boton.dataset.cambiar, true); }
  else if (boton.dataset.abrir) abrirIA(boton.dataset.abrir);
  else if (boton.dataset.copiar) copiar(boton);
});
document.addEventListener('input', (e) => { if (e.target.dataset.campo) leerCampo(e.target); });
document.addEventListener('change', (e) => {
  if (e.target.dataset.campo) leerCampo(e.target);
  if (e.target.name === 'cambiar-en') {
    estado.cambiarEn = [...document.querySelectorAll('[name="cambiar-en"]:checked')].map((c) => c.value);
    guardar();
    if (estado.cambiarEn.length) e.target.closest('.pantalla').querySelector('.aviso-falta').classList.remove('visible');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('input[type="text"]')) {
    e.preventDefault();
    siguiente(e.target.closest('.pantalla'));
  }
});
window.addEventListener('hashchange', () => mostrar(location.hash.slice(1), true));

mostrar(location.hash.slice(1) || estado.pantalla, false);
