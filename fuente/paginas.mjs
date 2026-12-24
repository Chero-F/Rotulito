import { VENDEDOR } from './datos.mjs';
const v = VENDEDOR;
const mail = `<a href="mailto:${v.mail}">${v.mail}</a>`;
export const formPedido = tipo => `<div><form id="fpedido" data-tipo="${tipo}" autocomplete="off" novalidate>
      <fieldset><legend>¿Qué necesitás?</legend><div class="fila" id="ptipos"></div></fieldset>
      <label><span id="pque-t">Contanos qué necesitás</span><textarea id="pque" maxlength="1500"></textarea><small id="pque-n"></small></label>
      <div class="dos">
        <label>¿Para cuándo?<input id="pcuando" maxlength="40" placeholder="Antes del 1 de marzo"></label>
        <label>Tu mail o WhatsApp<input id="pcontacto" maxlength="80" placeholder="Para contestarte"></label>
      </div>
      <input id="pweb" class="trampa" tabindex="-1" aria-hidden="true" autocomplete="off">
      <p class="error" id="perror" role="alert" hidden></p>
      <div><button class="btn" type="submit" id="penviar">Mandar el pedido</button></div>
    </form><div id="rpedido" role="status" tabindex="-1" hidden><h3>Recibimos tu pedido</h3><p>Te contestamos al contacto que dejaste, con una muestra y el precio. No tenés que pagar nada hasta aprobarla.</p><button class="btn claro" type="button" id="otroPedido">Hacer otro pedido</button></div></div>`;


export const PAGINAS = [
{ ruta: '/como-imprimir/', titulo: 'Cómo imprimir etiquetas escolares en A4 sin que salgan chicas', guia: 1,
  desc: 'Tamaño real, papel adhesivo o común y qué pedir en la librería: cómo imprimir etiquetas escolares en PDF para que salgan de la medida justa.',
  h1: 'Cómo imprimir las etiquetas sin que salgan chicas',
  intro: 'Imprimí a color, en la hoja que elegiste al armar el kit y en <b>tamaño real, 100&nbsp;%</b>. El error más común es dejar puesto "Ajustar a la página", que las achica. Para controlarlo, medí la línea del pie de la hoja: tiene que dar 5&nbsp;cm.',
  cuerpo: `
<img class="ancha" src="/img/utiles.webp" width="1040" height="524" alt="Cuadernos, lápices, una botella y una vianda con las etiquetas puestas" loading="lazy">
<h2>Desde la computadora</h2>
<ul><li><b>Adobe Reader:</b> en Tamaño, elegí "Tamaño real".</li><li><b>Chrome o Edge:</b> abrí "Más opciones" y, en Escala, poné 100.</li><li><b>Mac, con Vista Previa:</b> marcá Escala 100&nbsp;%, no "Ajustar al papel".</li></ul>
<p>Antes de usar el papel adhesivo, probá una hoja en papel común y medí la línea.</p>
<h2>En la librería</h2>
<p>Mandales el PDF por WhatsApp como documento, no como foto, con un mensaje así:</p>
<blockquote>Hola, necesito imprimir este PDF a color y en tamaño real, sin ajustar. Las hojas de etiquetas en papel adhesivo y el resto en papel común.</blockquote>
<p>¿Te ofrecen el adhesivo en otro tamaño? Abrí tu link, cambiá la hoja y bajá el PDF de nuevo, sin pagar otra vez.</p>
<h2>Qué medida elegir</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Carpeta o cuaderno</th><th>Etiqueta</th><th>Carátula</th></tr></thead><tbody>
<tr><td>Chico, 16 × 21 cm</td><td>7,5 × 5,1 cm</td><td>Dos por hoja; se recortan por el borde del dibujo</td></tr>
<tr><td>N.º 3 o ABC, 19 × 24 cm</td><td>9,2 × 6,2 cm</td><td>19 × 24 cm, con línea de corte y margen para los agujeros</td></tr>
<tr><td>A4, 21 × 29,7 cm</td><td>11,5 × 7,8 cm</td><td>La hoja entera</td></tr></tbody></table></div>
<p>La hoja para imprimir puede ser A4, carta, oficio o A3. En A3 salen dos hojas A4 juntas. Las etiquetas para útiles, lápices y botella miden siempre lo mismo.</p>
<h2>Qué papel conviene</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Papel</th><th>Cómo queda</th><th>Para qué</th></tr></thead><tbody>
<tr><td>Adhesivo mate (obra)</td><td>Se puede escribir encima con lapicera</td><td>Cuadernos y carpetas</td></tr>
<tr><td>Adhesivo brillante (ilustración)</td><td>Colores más vivos; la lapicera se corre</td><td>Útiles, lápices y tapas</td></tr>
<tr><td>Vinilo adhesivo imprimible</td><td>Aguanta mejor el agua y el roce; es el más caro</td><td>Botella y vianda</td></tr>
<tr><td>Común, con plasticola</td><td>El más barato</td><td>Tapas que después se forran</td></tr>
<tr><td>Común o más grueso</td><td>Sin pegar</td><td>Carátulas, horario y hoja para pintar</td></tr></tbody></table></div>
<h2>Para que duren todo el año</h2>
<p>Pasales cinta ancha transparente o contact por encima, un poco más grande que la etiqueta. En los lápices, dejá la tirita cerca de la punta de atrás, así no se va al sacar punta. El papel adhesivo común no aguanta el lavavajillas.</p>
<h2>Si querés gastar menos tinta</h2>
<p>Las hojas que más usan son las carátulas y las etiquetas por materia. Cada hoja es independiente: imprimí solo las que vas a usar.</p>` },

{ ruta: '/que-rotular/', titulo: 'Qué rotular para empezar las clases: lista por nivel', guia: 1,
  desc: 'Lista de lo que conviene rotular con el nombre en jardín, primaria y secundaria, y qué etiqueta va en cada cosa.',
  h1: 'Qué rotular para empezar las clases',
  intro: 'Todo lo que sale de casa y puede volver en otra mochila. En jardín, lo personal: botella, vianda, delantal y muda. En primaria, los útiles, y los lápices de a uno. En secundaria, carpetas y calculadora.',
  cuerpo: `
<h2>La lista, por nivel</h2>
<div class="tres"><div><h3>Jardín</h3><ul><li>Mochila y bolsita</li><li>Botella y vaso</li><li>Vianda y cubiertos</li><li>Delantal o pintor</li><li>Muda de ropa, en su bolsa</li><li>Toallita</li><li>Cuaderno de comunicaciones</li></ul></div>
<div><h3>Primaria</h3><ul><li>Cuadernos y carpetas</li><li>Libros y manuales</li><li>Cartuchera</li><li>Lápices, uno por uno</li><li>Regla, tijera y plasticola</li><li>Botella y vianda</li><li>Delantal y campera</li></ul></div>
<div><h3>Secundaria</h3><ul><li>Carpetas y separadores</li><li>Libros</li><li>Calculadora</li><li>Regla y escuadra</li><li>Compás</li><li>Bolso de Educación Física</li></ul></div></div>
<h2>Qué etiqueta va en cada cosa</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Cosa</th><th>Etiqueta</th><th>Vienen en el kit</th></tr></thead><tbody>
<tr><td>Cuaderno o carpeta</td><td>De 7,5 a 11,5 cm de ancho según el cuaderno, con grado y escuela</td><td>8 o más</td></tr>
<tr><td>Cuaderno de una materia</td><td>Mismo ancho, más baja, con la materia escrita</td><td>Una por materia o más</td></tr>
<tr><td>Regla, tijera, plasticola, cartuchera</td><td>4,5 × 1,9 cm</td><td>44 o más</td></tr>
<tr><td>Lápiz, marcador, pincel</td><td>Tirita de 6 × 0,8 cm</td><td>78 o más</td></tr>
<tr><td>Botella, vaso, vianda</td><td>Redonda de 4 cm</td><td>20 o más</td></tr></tbody></table></div>
<h2>Lo que no va con papel</h2>
<p>La ropa. Las etiquetas de papel no aguantan el lavado: para el delantal, la campera y la muda usá marcador para tela o cinta bordada. Lo que se guarda en una bolsa, como la muda, se puede rotular en la bolsa.</p>
<h2>Qué escribir</h2>
<p>Nombre y apellido siempre; hay más de una Valentina por grado. El grado y la escuela sirven en cuadernos, libros y mochila. No pongas la dirección ni el teléfono a la vista: si querés dejar un contacto, que vaya adentro de la mochila.</p>` },

{ ruta: '/que-letra-elegir/', titulo: 'Mayúscula, imprenta o cursiva: qué letra poner en las etiquetas', guia: 1,
  desc: 'Qué letra reconoce cada chico según el grado y por qué conviene la imprenta mayúscula en jardín.',
  h1: 'Mayúscula, imprenta o cursiva: qué letra poner en las etiquetas',
  intro: 'En jardín y al empezar primer grado, <b>imprenta mayúscula</b>: en general es la primera que reconocen. Cuando ya leen libros, <b>imprenta</b> común. La <b>cursiva</b>, cuando la están aprendiendo. Cada escuela tiene sus tiempos, así que ante la duda preguntale a la maestra.',
  cuerpo: `
<div class="tres letras3"><figure><img src="/img/letra-may.webp" width="552" height="372" alt="Etiqueta con el nombre en imprenta mayúscula" loading="lazy"><figcaption><b>Mayúscula</b>Jardín y comienzo de primer grado</figcaption></figure><figure><img src="/img/letra-imp.webp" width="552" height="372" alt="Etiqueta con el nombre en imprenta" loading="lazy"><figcaption><b>Imprenta</b>Se lee fácil a cualquier edad</figcaption></figure><figure><img src="/img/letra-cur.webp" width="552" height="372" alt="Etiqueta con el nombre en cursiva" loading="lazy"><figcaption><b>Cursiva</b>Cuando ya la están aprendiendo</figcaption></figure></div>
<h2>Por qué mayúscula al principio</h2>
<p>Los trazos son más rectos y cada letra va suelta, así que al chico le resulta más fácil escribirla y contar cuántas puso. Lo explica un <a href="https://www.bnm.me.gov.ar/giga1/documentos/EL005370.pdf" rel="noopener">material de alfabetización de Mirta Torres y María Elena Cuter</a>, que está en la Biblioteca Nacional de Maestros. El mismo texto ubica la enseñanza del trazo de la cursiva hacia principios o mediados de segundo grado.</p>
<h2>No es igual en todas las provincias</h2>
<p>En Corrientes, por ejemplo, una <a href="https://www.mec.gob.ar/PCA/Corrientes%20Aprende/Gu%C3%ADa%201%20grado-3cohorte-marzo-2025.pdf" rel="noopener">guía oficial de 2025</a> indica que primer grado empieza escribiendo en cursiva y leyendo en imprenta. Si el jardín o la escuela te pide una letra, elegí esa.</p>
<h2>Que la cursiva sea la de la escuela</h2>
<p>Las cursivas decorativas tienen letras que un chico no reconoce. La que usamos se llama Playwrite Argentina: la hizo el estudio TypeTogether a partir de su investigación sobre cómo se enseña a escribir en cada país. Las letras se unen como en el cuaderno, y cambian según cuál va antes y cuál después.</p>` },

{ ruta: '/kits-para-la-sala/', titulo: 'Etiquetas escolares para toda la sala o el grado', pedido: 'sala',
  desc: 'Mandá la lista de nombres y armamos un kit de etiquetas para cada chico de la sala o el grado, listo para imprimir.',
  h1: 'Etiquetas para toda la sala, con una sola lista',
  intro: 'Pegá los nombres, uno por renglón, y armamos el kit de cada chico: todos con el mismo dibujo o cada uno con el suyo. Sirve para maestras, para el que junta la plata del grado y para la cooperadora.',
  cuerpo: `<ul class="puntos"><li><b>Te mandamos una muestra</b> con dos o tres nombres y el precio según la cantidad.</li><li><b>Cuando la aprobás, pagás</b> con Mercado Pago, en un solo pago.</li><li><b>Recibís los archivos</b> ordenados por chico, listos para imprimir.</li></ul><img class="ancha" src="/img/utiles.webp" width="1040" height="524" alt="Cuadernos, lápices, una botella y una vianda con las etiquetas puestas" loading="lazy">` },

{ ruta: '/contacto/', titulo: 'Contacto y reclamos',
  desc: 'Cómo escribirnos por un error en el nombre, un pago o un reclamo.',
  h1: 'Escribinos', intro: `A ${mail}. Contestamos por mail, en días hábiles.`,
  cuerpo: `<h2>Para resolverlo más rápido</h2><ul><li><b>Error en el nombre:</b> mandanos el link de tu kit y cómo tiene que quedar. Lo corregimos sin cargo.</li><li><b>Perdiste el link:</b> decinos el mail que usaste en Mercado Pago y la fecha de la compra.</li><li><b>Pagaste y no aparece:</b> mandanos el comprobante de Mercado Pago.</li><li><b>Querés cancelar:</b> usá el <a href="/arrepentimiento/">botón de arrepentimiento</a>.</li></ul>
<p>¿Querés otro dibujo o kits para toda la sala? <a href="/#pedidos">Hacé un pedido</a>.</p>` },

{ ruta: '/arrepentimiento/', titulo: 'Botón de arrepentimiento', script: 'arrepentimiento.js',
  desc: 'Pedí la cancelación de tu compra. No hace falta registrarse.',
  h1: 'Botón de arrepentimiento',
  intro: 'Tenés 10 días corridos desde la compra para arrepentirte, sin explicar por qué y sin costo. Completá esto y te damos un código en el momento.',
  cuerpo: `<form id="farre" class="ficha" autocomplete="on" novalidate>
<label>Nombre y apellido<input id="anombre" maxlength="80" autocomplete="name"></label>
<label>Mail o WhatsApp<input id="acontacto" maxlength="80"></label>
<label>Link del kit o número de operación de Mercado Pago<input id="acompra" maxlength="200"><small>Si no lo tenés, dejalo vacío: lo buscamos con tu mail.</small></label>
<label>¿Querés contarnos algo? Es opcional<textarea id="amotivo" maxlength="600"></textarea></label>
<input id="aweb" class="trampa" tabindex="-1" aria-hidden="true" autocomplete="off"><p class="error" id="aerror" role="alert" hidden></p>
<div><button class="btn" type="submit" id="aenviar">Pedir la cancelación</button></div></form>
<div id="alisto" class="avisa" role="status" tabindex="-1" hidden><h2>Recibimos tu pedido</h2><p>Tu código es <b id="acodigo"></b>. Anotalo. Te contestamos por el contacto que dejaste.</p></div>
<h2>Cuándo se devuelve la plata</h2>
<p>Si todavía no bajaste el PDF, te devolvemos el total por Mercado Pago. Si ya lo bajaste, la ley no obliga a aceptar la devolución de un archivo digital ni de algo hecho a medida (artículo 1116 del Código Civil y Comercial). Igual escribinos: si el problema es nuestro, lo corregimos o te devolvemos la plata.</p>` },

{ ruta: '/terminos/', sinIndexar: 1, titulo: 'Términos y condiciones',
  desc: 'Condiciones de compra de los kits de etiquetas para imprimir.',
  h1: 'Términos y condiciones', intro: 'Son las condiciones para comprar un kit. Están escritas para que se entiendan; si algo no queda claro, escribinos antes de pagar.',
  cuerpo: `<h2>Contacto</h2><p>Rotulito, ${mail}. Los datos de quien vende se muestran antes de pagar.</p>
<h2>Qué comprás</h2><p>Un archivo PDF en el tamaño de hoja que elegís, armado con tus datos y el dibujo elegido. Desde tu link podés cambiar la medida y bajarlo de nuevo. No se envía nada impreso.</p>
<h2>Precio y pago</h2><p>El precio es el que ves en la página al comprar, en pesos y final. Se paga una sola vez con Mercado Pago. No hay abonos ni renovaciones.</p>
<h2>Entrega</h2><p>Cuando Mercado Pago confirma el pago, el kit aparece en un link propio. Podés volver a bajarlo durante 12 meses. Si el medio de pago tarda en acreditarse, el kit aparece cuando se acredita.</p>
<h2>Si hay un error</h2><p>Antes de pagar te mostramos cómo queda el nombre. Si igual hay un error, tuyo o nuestro, lo corregimos sin cargo durante esos 12 meses. No reemplazamos un nombre por el de otro chico.</p>
<h2>Arrepentimiento</h2><p>Tenés 10 días corridos para arrepentirte con el <a href="/arrepentimiento/">botón de arrepentimiento</a>. Ahí explicamos qué pasa si ya bajaste el archivo.</p>
<h2>Uso</h2><p>El kit es para uso personal: podés imprimirlo las veces que quieras. No se puede vender el archivo ni usar los dibujos en otros productos.</p>
<h2>Pedidos a medida</h2><p>Pasamos una muestra y un precio antes de cobrar. No hacemos personajes, marcas ni escudos que tengan dueño.</p>
<h2>Reclamos</h2><p>Escribinos a ${mail}. También podés reclamar ante la oficina de Defensa del Consumidor de tu provincia o municipio.</p>` },

{ ruta: '/privacidad/', titulo: 'Privacidad',
  desc: 'Qué datos usamos para armar el kit, para qué y por cuánto tiempo.',
  h1: 'Qué hacemos con los datos', intro: 'Usamos el nombre del chico solo para armar sus etiquetas. No lo publicamos, no lo vendemos y no lo usamos para publicidad.',
  cuerpo: `<h2>Qué guardamos</h2><ul><li><b>Mientras armás el kit:</b> nada. Lo que escribís queda en tu dispositivo.</li><li><b>Cuando vas a pagar:</b> nombre, apellido, grado, escuela y diseño, para poder entregarte el archivo.</li><li><b>Cuando pagás:</b> el número de operación y el mail que informa Mercado Pago. No vemos tu tarjeta.</li><li><b>Si hacés un pedido o nos escribís:</b> lo que nos contás y tu contacto.</li></ul>
<h2>Quiénes intervienen</h2><p>El sitio y la base de datos están en Cloudflare, que puede guardar información fuera de la Argentina. Los pagos los procesa Mercado Pago, al que no le pasamos el nombre del chico. Los pedidos y los mensajes nos llegan a una casilla de Gmail.</p>
<h2>Por cuánto tiempo</h2><p>Los datos del kit, 12 meses desde la compra, que es lo que dura el link. Los de facturación, el plazo que pide la ley.</p>
<h2>Tus derechos</h2><p>Podés pedir ver, corregir o borrar tus datos escribiendo a ${mail}. Dar los datos es voluntario, pero sin el nombre no podemos armar el kit. El responsable de los datos es quien vende: su nombre y domicilio se muestran antes de pagar.</p>
<p>La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.</p>
<h2>Cookies</h2><p>No usamos cookies de publicidad ni de seguimiento. El navegador recuerda el último kit que armaste, solo en tu dispositivo.</p>` },

{ ruta: '/mi-kit/', titulo: 'Tu kit', oculta: 1, desc: 'Descarga del kit.', script: 'mi-kit.js', kit: 1 },
{ ruta: '/404.html', titulo: 'Esa página no está', oculta: 1, desc: '', h1: 'Esa página no está', intro: 'Puede que el link esté cortado. Desde el inicio podés armar un kit.', cuerpo: '<p><a class="btn" href="/">Ir al inicio</a></p>' }
];
