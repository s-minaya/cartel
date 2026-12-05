// La web de la práctica: guarda lo que escribe cada uno en su navegador,
// rellena los textos con sus respuestas y los deja listos para copiar.
// Los textos salen de textos.js, que se genera desde la guía de configuración.
(function () {
  'use strict';

  var CLAVE = 'taller-cartel-v1';
  var T = window.TEXTOS;

  if (!T) {
    var error = document.createElement('p');
    error.className = 'aviso-amarillo';
    error.textContent = 'No se han podido cargar los textos de esta página. Recárgala.';
    document.querySelector('main').prepend(error);
    return;
  }

  // ---------- Lo que escribe cada uno, guardado solo en este navegador ----------

  var estado = leer();
  porDefecto();

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; }
  }

  // El cartel se hace con Gemini, mientras no elija ChatGPT en el paso 5.
  function porDefecto() {
    if (estado.generador !== 'chatgpt') estado.generador = 'gemini';
  }

  function nombreGenerador() {
    return estado.generador === 'chatgpt' ? 'ChatGPT' : 'Gemini';
  }

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento, la página sigue funcionando */ }
  }

  // ---------- Rellenar los textos ----------

  // Lo que va entre corchetes en la guía y el campo que lo rellena.
  var HUECOS = {
    'negocio': 'negocio',
    'qué es': 'que_es',
    'para qué es': 'para_que',
    'para quién': 'para_quien',
    'qué tienen que recordar': 'recordar',
    'qué tiene que salir': 'salir',
    'dónde se va a ver': 'donde',
    'la que elijas': 'eleccion'
  };

  function valor(campo) {
    var v = String(estado[campo] || '').trim();
    if (campo === 'eleccion') v = v.replace(/^la\s+/i, '');
    if (/[^.]\.$/.test(v)) v = v.slice(0, -1); // el punto final ya lo pone el texto
    return v;
  }

  function enLista(cosas) {
    if (cosas.length < 2) return cosas.join('');
    return cosas.slice(0, -1).join(', ') + ' y ' + cosas[cosas.length - 1];
  }

  // Lo que adjunta, en primera persona, para el mensaje a Claude.
  function adjuntosMensaje() {
    var a = [];
    if (estado.adj_logo) a.push('mi logo');
    if (estado.adj_fotos) a.push('unas fotos del local o del rótulo');
    if (estado.adj_carteles) a.push('carteles que ya he hecho');
    return enLista(a);
  }

  // Lo mismo, dicho a quien usa la página.
  function adjuntosInstruccion() {
    if (estado.identidad === 'guia') return 'tu logo y tu guía de marca';
    var a = [];
    if (estado.adj_logo) a.push('tu logo');
    if (estado.adj_fotos) a.push('las fotos del local o del rótulo');
    if (estado.adj_carteles) a.push('los carteles que ya has hecho');
    return a.length ? enLista(a) : 'lo que tengas (márcalo arriba)';
  }

  // Parte un texto en trozos fijos, rellenos y huecos sin rellenar.
  function trozos(plantilla) {
    var res = [];
    var ultimo = 0;
    var re = /\[([^\]]+)\]/g;
    var m;
    while ((m = re.exec(plantilla))) {
      if (m.index > ultimo) res.push({ t: plantilla.slice(ultimo, m.index), c: 'fijo' });
      var dentro = m[1];
      var v = null;
      var nombre = dentro;
      if (dentro.indexOf('lo que tengas') === 0) { v = adjuntosMensaje(); nombre = 'qué adjuntas'; }
      else if (dentro === 'Gemini o ChatGPT') v = nombreGenerador();
      else if (Object.prototype.hasOwnProperty.call(HUECOS, dentro)) v = valor(HUECOS[dentro]);
      if (v === null) res.push({ t: m[0], c: 'fijo' });
      else if (v) res.push({ t: v, c: 'relleno' });
      else res.push({ t: m[0], c: 'hueco', nombre: nombre });
      ultimo = m.index + m[0].length;
    }
    if (ultimo < plantilla.length) res.push({ t: plantilla.slice(ultimo), c: 'fijo' });
    return res;
  }

  // Qué texto va en cada recuadro de copiar.
  function texto(nombre) {
    switch (nombre) {
      case 'instrucciones': return { texto: T.instrucciones };
      case 'reglas': return { texto: T.reglas };
      case 'c1':
        if (estado.identidad === 'guia') return { texto: T.c1.guia, rellenar: true };
        if (estado.identidad === 'nada') return { texto: T.c1.nada, rellenar: true };
        if (estado.identidad === 'algo') {
          return { texto: T.c1.algo + (estado.adj_logo ? '' : ' ' + T.c1.sinLogo), rellenar: true };
        }
        return { texto: '', vacio: 'Marca arriba qué tienes de la imagen de tu negocio.' };
      case 'c2-cartel': return { texto: T.c2.cartel, rellenar: true };
      case 'c2-eleccion': return { texto: T.c2.eleccion, rellenar: true };
      case 'c5-convence': return { texto: T.c5.convence };
      case 'c5-esta-bien': return { texto: T.c5.estaBien, rellenar: true };
      case 'habilidad': return { texto: String(estado.habilidad || '').trim() };
      case 'encargo': return { texto: String(estado.encargo || '').trim() };
    }
    return { texto: '' };
  }

  // ---------- Recuadros de copiar ----------

  var bloques = [].slice.call(document.querySelectorAll('.copiar'));

  bloques.forEach(function (el) {
    var barra = document.createElement('div');
    barra.className = 'copiar-barra';
    var titulo = document.createElement('span');
    titulo.textContent = el.getAttribute('data-titulo') || 'Para copiar';
    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'boton-copiar';
    boton.textContent = 'Copiar';
    boton.addEventListener('click', function () { copiar(el.getAttribute('data-copia') || '', boton); });
    barra.appendChild(titulo);
    barra.appendChild(boton);
    var pre = document.createElement('pre');
    pre.className = 'copiar-texto';
    pre.tabIndex = 0;
    var falta = document.createElement('p');
    falta.className = 'falta';
    falta.setAttribute('aria-live', 'polite');
    el.appendChild(barra);
    el.appendChild(pre);
    el.appendChild(falta);
  });

  function pintarBloque(el) {
    var t = texto(el.getAttribute('data-texto'));
    var pre = el.querySelector('.copiar-texto');
    var falta = el.querySelector('.falta');
    var boton = el.querySelector('.boton-copiar');
    pre.textContent = '';
    if (!t.texto) {
      var vacio = document.createElement('span');
      vacio.className = 'vacio';
      vacio.textContent = t.vacio || '';
      pre.appendChild(vacio);
      el.setAttribute('data-copia', '');
      boton.disabled = true;
      falta.textContent = '';
      return;
    }
    boton.disabled = false;
    var partes = t.rellenar ? trozos(t.texto) : [{ t: t.texto, c: 'fijo' }];
    var huecos = [];
    partes.forEach(function (x) {
      if (x.c === 'fijo') { pre.appendChild(document.createTextNode(x.t)); return; }
      var s = document.createElement('span');
      s.className = x.c;
      s.textContent = x.t;
      pre.appendChild(s);
      if (x.c === 'hueco') huecos.push(x.nombre);
    });
    el.setAttribute('data-copia', partes.map(function (x) { return x.t; }).join(''));
    falta.textContent = huecos.length ? 'Te falta rellenar: ' + huecos.join(', ') + '.' : '';
  }

  function copiar(contenido, boton) {
    function hecho() {
      boton.textContent = '¡Copiado!';
      boton.classList.add('hecho');
      setTimeout(function () { boton.textContent = 'Copiar'; boton.classList.remove('hecho'); }, 1600);
    }
    function fallo() {
      boton.textContent = 'Cópialo a mano';
      setTimeout(function () { boton.textContent = 'Copiar'; }, 2400);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(contenido).then(hecho, function () { if (copiarAntiguo(contenido)) hecho(); else fallo(); });
    } else if (copiarAntiguo(contenido)) {
      hecho();
    } else {
      fallo();
    }
  }

  function copiarAntiguo(contenido) {
    var ta = document.createElement('textarea');
    ta.value = contenido;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  // ---------- Campos ----------

  var campos = [].slice.call(document.querySelectorAll('[data-campo]'));

  function cargarCampos() {
    campos.forEach(function (el) {
      var k = el.getAttribute('data-campo');
      if (el.type === 'radio') el.checked = estado[k] === el.value;
      else if (el.type === 'checkbox') el.checked = !!estado[k];
      else el.value = estado[k] || '';
    });
  }

  campos.forEach(function (el) {
    var k = el.getAttribute('data-campo');
    var evento = (el.type === 'radio' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(evento, function () {
      if (el.type === 'radio') { if (el.checked) estado[k] = el.value; }
      else if (el.type === 'checkbox') estado[k] = el.checked;
      else estado[k] = el.value;
      guardar();
      pintar();
    });
  });

  // ---------- Lo que se ve según las respuestas ----------

  // data-si="identidad"         -> si hay algo elegido
  // data-si="!identidad"        -> si no hay nada elegido
  // data-si="identidad=guia|algo" -> si es una de esas
  // data-si="lleno=habilidad"   -> si ese campo tiene texto
  function cumple(condicion) {
    if (condicion.charAt(0) === '!') return !cumple(condicion.slice(1));
    var p = condicion.split('=');
    if (p[0] === 'lleno') return !!String(estado[p[1]] || '').trim();
    if (p.length === 1) return !!estado[p[0]];
    return p[1].split('|').indexOf(String(estado[p[0]] || '')) >= 0;
  }

  function pintar() {
    [].forEach.call(document.querySelectorAll('[data-si]'), function (el) {
      el.hidden = !cumple(el.getAttribute('data-si'));
    });
    [].forEach.call(document.querySelectorAll('[data-adjuntar]'), function (el) {
      el.textContent = adjuntosInstruccion();
    });
    [].forEach.call(document.querySelectorAll('[data-generador]'), function (el) {
      el.textContent = nombreGenerador();
    });
    bloques.forEach(pintarBloque);
  }

  // ---------- Pasos ----------

  var pasos = [].slice.call(document.querySelectorAll('.paso'));
  var botonesPaso = [].slice.call(document.querySelectorAll('.pasos [data-ir]'));
  var nav = document.querySelector('.pasos');
  var anterior = document.getElementById('anterior');
  var siguiente = document.getElementById('siguiente');
  var NOMBRES = ['Antes de empezar', 'Paso 1', 'Paso 2', 'Paso 3', 'Paso 4', 'Paso 5', 'Paso 6', 'Al acabar'];
  var actual = 0;

  function ir(n, desdeBoton) {
    n = Math.max(0, Math.min(pasos.length - 1, n));
    actual = n;
    pasos.forEach(function (p, i) { p.hidden = i !== n; });
    botonesPaso.forEach(function (b, i) {
      b.classList.toggle('activo', i === n);
      if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    anterior.hidden = n === 0;
    siguiente.hidden = n === pasos.length - 1;
    if (n > 0) anterior.textContent = '← ' + NOMBRES[n - 1];
    if (n < pasos.length - 1) siguiente.textContent = NOMBRES[n + 1] + ' →';
    estado.paso = n;
    guardar();
    if (location.hash !== '#' + pasos[n].id) {
      try { history.replaceState(null, '', '#' + pasos[n].id); } catch (e) { /* sin historial, no pasa nada */ }
    }
    if (desdeBoton) {
      var arriba = nav.getBoundingClientRect().top + window.pageYOffset - 12;
      if (window.pageYOffset > arriba) window.scrollTo(0, arriba);
      var h = pasos[n].querySelector('h2');
      if (h) h.focus({ preventScroll: true });
    }
  }

  function pasoDeLaDireccion() {
    var id = location.hash.slice(1);
    for (var i = 0; i < pasos.length; i++) if (pasos[i].id === id) return i;
    return -1;
  }

  botonesPaso.forEach(function (b) {
    b.addEventListener('click', function () { ir(Number(b.getAttribute('data-ir')), true); });
  });
  anterior.addEventListener('click', function () { ir(actual - 1, true); });
  siguiente.addEventListener('click', function () { ir(actual + 1, true); });
  window.addEventListener('hashchange', function () {
    var i = pasoDeLaDireccion();
    if (i >= 0 && i !== actual) ir(i, true);
  });

  // ---------- Borrar ----------

  [].forEach.call(document.querySelectorAll('[data-borrar]'), function (b) {
    b.addEventListener('click', function () {
      if (!window.confirm('¿Borrar todo lo que has escrito en esta página?')) return;
      estado = {};
      porDefecto();
      try { localStorage.removeItem(CLAVE); } catch (e) { /* nada que borrar */ }
      cargarCampos();
      pintar();
      ir(0, true);
    });
  });

  document.getElementById('otro-cartel').addEventListener('click', function () {
    var aviso = 'Se borran las respuestas de este cartel: las cinco preguntas, el estilo y el encargo. ' +
      'Tu negocio y tu habilidad se quedan. ¿Seguimos?';
    if (!window.confirm(aviso)) return;
    ['para_que', 'para_quien', 'recordar', 'salir', 'donde', 'eleccion', 'encargo'].forEach(function (k) { delete estado[k]; });
    guardar();
    cargarCampos();
    pintar();
    ir(1, true);
  });

  // ---------- Al cargar ----------

  cargarCampos();
  pintar();
  var inicial = pasoDeLaDireccion();
  ir(inicial >= 0 ? inicial : (Number(estado.paso) || 0), false);
})();
