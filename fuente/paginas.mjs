import { VENDEDOR, PRECIO } from './datos.mjs';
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


// ---------- hojas gratis y páginas que responden a lo que se busca ----------
const muestra = (img, alt, w, h, pdf, boton = 'Bajar el PDF') => `<figure><a href="/gratis/${pdf}.pdf" download><img src="/img/${img}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy"></a><figcaption><b>${alt.split(',')[0]}</b><a class="btn claro" href="/gratis/${pdf}.pdf" download>${boton}</a></figcaption></figure>`;
const MEDIDAS = `<div class="scroll"><table class="stack"><thead><tr><th>Carpeta o cuaderno</th><th>Rótulo</th><th>Etiqueta por materia</th></tr></thead><tbody>
<tr><td>Cuaderno chico, 16 × 21 cm</td><td>7,5 × 5,1 cm</td><td>7,5 × 3,3 cm</td></tr>
<tr><td>Carpeta N.º 3 o cuaderno ABC, 19 × 24 cm</td><td>9,2 × 6,2 cm</td><td>9,2 × 4 cm</td></tr>
<tr><td>Carpeta o cuaderno A4</td><td>11,5 × 7,8 cm</td><td>11,5 × 5 cm</td></tr></tbody></table></div>`;
const DIBUJOS = [
  ['capibara', 'Capibara', 'Con la naranja en la cabeza, sobre papel verde agua.'], ['dino', 'Dinosaurio', 'Un triceratops con huellas y huevos.'],
  ['unicornio', 'Unicornio', 'Con arcoíris y corazones.'], ['hornero', 'Fútbol', 'Un hornero con camiseta a rayas y pelota.'],
  ['tiburon', 'Tiburón', 'Con olas y anclas.'], ['bomberos', 'Bomberos', 'Una autobomba con casco y fuego.'],
  ['espacio', 'Espacio', 'Un perro astronauta con estrellas y planetas.'], ['robot', 'Robot', 'Sobre papel negro, con tuercas y rayos.'],
  ['gato', 'Gato', 'Con pescaditos y ovillos.'], ['conejo', 'Conejo', 'Con zanahorias y tréboles.'],
  ['ajolote', 'Ajolote', 'Rosa, con burbujas y algas.'], ['zorro', 'Zorro', 'Con hongos y bellotas.'],
  ['pinguino', 'Pingüino', 'Con gorro de lana y copos de nieve.'], ['llama', 'Llama', 'Con pompones y cardones del norte.'],
  ['yaguarete', 'Yaguareté', 'Con garras y flores de ceibo.'], ['auto', 'Camioneta', 'Con ruedas y conos.']];
const GRATIS = '2026-12-29', de = n => (n === 'Espacio' ? 'del ' : 'de ') + n.toLocaleLowerCase('es');

export const PAGINAS = [
{ ruta: '/rotulos-para-cuadernos/', titulo: 'Rótulos para cuadernos y carpetas para imprimir', guia: 1, gratis: 'Rótulos para cuadernos', fecha: GRATIS, img: 'rotulos-para-cuadernos-capibara',
  desc: 'Rótulos para cuadernos y carpetas en PDF: bajá gratis la hoja para completar a mano o armalos con el nombre impreso. Medidas y qué poner.',
  h1: 'Rótulos para cuadernos y carpetas, para imprimir',
  intro: 'Bajá gratis una hoja A4 con ocho rótulos para completar a mano. Si los querés con el nombre ya impreso, <a href="/">armalos en la página</a> y mirá cómo quedan antes de pagar.',
  cuerpo: `
<h2>Rótulos gratis, para completar a mano</h2>
<p>Traen renglones para nombre, grado, materia y escuela. Miden 9,2 × 6,2 cm, la medida que mejor queda en una carpeta N.º 3 y en un cuaderno ABC.</p>
<div class="tres bajar">${muestra('rotulos-para-cuadernos-capibara', 'Rótulos de capibara, para cuadernos y carpetas', 520, 735, 'rotulos-para-cuadernos-capibara')}${muestra('rotulos-para-cuadernos-dinosaurio', 'Rótulos de dinosaurio, para cuadernos y carpetas', 520, 735, 'rotulos-para-cuadernos-dinosaurio')}${muestra('rotulos-para-cuadernos-unicornio', 'Rótulos de unicornio, para cuadernos y carpetas', 520, 735, 'rotulos-para-cuadernos-unicornio')}</div>
<h2>Rótulos con el nombre, sin Word ni Canva</h2>
<p>Escribís el nombre, el grado y la escuela en la página, elegís la letra y <a href="/dibujos/">uno de los 16 dibujos</a>, y los rótulos cambian en el momento. El kit trae además una etiqueta por materia, <a href="/caratulas-para-carpetas/">carátulas</a>, <a href="/etiquetas-para-lapices-y-utiles/">etiquetas para lápices y útiles</a> y el horario. Cuesta ${PRECIO}, un solo pago.</p>
<p><a class="btn" href="/">Armar rótulos con nombre</a></p>
<h2>Medidas de los rótulos escolares</h2>
<p>El rótulo tiene que ocupar cerca de la mitad del ancho de la tapa: así se lee de lejos y no tapa el resto.</p>
${MEDIDAS}
<h2>Qué va en un rótulo</h2>
<ul><li><b>Nombre y apellido.</b> Es lo más grande: tiene que leerse sin abrir el cuaderno.</li><li><b>Grado y turno, o sala.</b> En las escuelas con varios cursos del mismo grado, es lo que evita que el cuaderno aparezca en otra aula.</li><li><b>Materia,</b> si hay un cuaderno o una carpeta para cada una.</li><li><b>Escuela,</b> sobre todo en lo que viaja: carpetas de plástica, música o inglés.</li></ul>
<p>El teléfono y la dirección, mejor adentro: la tapa la ve cualquiera.</p>
<h2>Cómo imprimirlos y pegarlos</h2>
<p>Usá papel adhesivo, o común con plasticola, y elegí tamaño real, 100&nbsp;%. Pegalos antes de forrar: el forro transparente los protege todo el año. En la <a href="/como-imprimir/">guía para imprimir</a> está qué pedir en la librería.</p>` },

{ ruta: '/caratulas-para-carpetas/', titulo: 'Carátulas para carpetas para imprimir, por materia', guia: 1, gratis: 'Carátulas para carpetas', fecha: GRATIS, img: 'caratula-de-matematica',
  desc: 'Carátulas escolares 2027 y separadores para carpeta N.º 3 y A4, en PDF. Bajá gratis Lengua, Matemática, Naturales, Sociales e Inglés.',
  h1: 'Carátulas para carpetas, para imprimir por materia',
  intro: 'Bajá gratis cinco carátulas 2027: Lengua, Matemática, Ciencias Naturales, Ciencias Sociales e Inglés. Tienen un renglón para escribir el nombre y vienen en dos tamaños: carpeta N.º 3 y A4.',
  cuerpo: `
<h2>Carátulas gratis, para completar a mano</h2>
<div class="tres chicas"><figure><img src="/img/caratula-de-lengua.webp" width="520" height="747" alt="Carátula de Lengua para imprimir, con un capibara" loading="lazy"><figcaption><b>Carátula de Lengua</b></figcaption></figure><figure><img src="/img/caratula-de-matematica.webp" width="520" height="747" alt="Carátula de Matemática para imprimir, con un capibara" loading="lazy"><figcaption><b>Carátula de Matemática</b></figcaption></figure><figure><img src="/img/caratula-de-ciencias-naturales.webp" width="520" height="747" alt="Carátula de Ciencias Naturales para imprimir, con un capibara" loading="lazy"><figcaption><b>Carátula de Ciencias Naturales</b></figcaption></figure><figure><img src="/img/caratula-de-ciencias-sociales.webp" width="520" height="747" alt="Carátula de Ciencias Sociales para imprimir, con un capibara" loading="lazy"><figcaption><b>Carátula de Ciencias Sociales</b></figcaption></figure><figure><img src="/img/caratula-de-ingles.webp" width="520" height="747" alt="Carátula de Inglés para imprimir, con un capibara" loading="lazy"><figcaption><b>Carátula de Inglés</b></figcaption></figure></div>
<div class="fila"><a class="btn" href="/gratis/caratulas-carpeta-n3.pdf" download>Bajar para carpeta N.º 3</a><a class="btn claro" href="/gratis/caratulas-a4.pdf" download>Bajar en A4</a></div>
<h2>Carátulas con nombre, para cualquier materia</h2>
<p>En el kit elegís vos las materias, hasta 12, y podés sumar las que no estén en la lista. Cada carátula sale con el nombre, el grado y el dibujo que le guste. Hay listas armadas para tres niveles:</p>
<ul><li><b><a href="/?nivel=jardin">Nivel inicial</a>:</b> Comunicaciones, Cuaderno viajero, Carpeta, Merienda, Muda de ropa, Música, Plástica y otras.</li><li><b><a href="/?nivel=primaria">Primaria</a>:</b> Lengua, Matemática, Ciencias Naturales, Ciencias Sociales, Inglés, Música, Plástica, Educación Física, Tecnología y Comunicaciones.</li><li><b><a href="/?nivel=secundaria">Secundaria</a>:</b> Lengua y Literatura, Matemática, Biología, Física, Química, Historia, Geografía, Inglés, Formación Ética y Educación Física.</li></ul>
<h2>Separadores para carpeta N.º 3</h2>
<p>Las mismas hojas sirven de separadores. Las de N.º 3 traen la línea de corte de 19 × 24 cm y el margen izquierdo libre para los agujeros. Imprimilas en un papel más grueso que el común, como opalina o cartulina, o guardalas en un folio.</p>
<h2>Qué se pone en una carátula</h2>
<ul><li><b>La materia,</b> grande y arriba.</li><li><b>Nombre y apellido.</b></li><li><b>Grado o curso, y el año.</b></li><li><b>Escuela y docente,</b> si la maestra o el profesor lo pide.</li></ul>
<h2>Tamaños</h2>
<ul><li><b>Cuaderno chico, 16 × 21 cm:</b> en el kit salen dos carátulas por hoja, para recortar y pegar en la primera página.</li><li><b>Carpeta N.º 3, 19 × 24 cm:</b> una por hoja, con línea de corte.</li><li><b>Carpeta A4:</b> la hoja entera.</li></ul>
<p>Para la tapa, mirá los <a href="/rotulos-para-cuadernos/">rótulos para cuadernos y carpetas</a>.</p>` },

{ ruta: '/horario-escolar-para-imprimir/', titulo: 'Horario escolar para imprimir y completar, en PDF', guia: 1, gratis: 'Horario escolar', fecha: GRATIS, img: 'horario-escolar-unicornio',
  desc: 'Horario escolar para completar e imprimir gratis, en PDF y A4: de lunes a viernes, con dibujos o para pintar. Para la heladera o la carpeta.',
  h1: 'Horario escolar para imprimir y completar',
  intro: 'Bajá gratis el horario de la semana en PDF, en hoja A4 acostada: de lunes a viernes, con ocho renglones y una columna para la hora. Hay tres con dibujos y uno para pintar.',
  cuerpo: `
<div class="dos bajar">${muestra('horario-escolar-capibara', 'Horario escolar de capibara, para completar', 620, 438, 'horario-escolar-capibara')}${muestra('horario-escolar-dinosaurio', 'Horario escolar de dinosaurio, para completar', 620, 438, 'horario-escolar-dinosaurio')}${muestra('horario-escolar-unicornio', 'Horario escolar de unicornio, para completar', 620, 438, 'horario-escolar-unicornio')}${muestra('horario-escolar-para-pintar', 'Horario escolar para pintar, con un dinosaurio', 620, 438, 'horario-escolar-para-pintar')}</div>
<h2>Cómo completarlo</h2>
<ul><li><b>La primera columna es para la hora</b> o para el número de módulo.</li><li><b>Marcá los recreos</b> dejando un renglón angosto o pintándolo entero.</li><li><b>Usá un color por materia.</b> Si todavía no lee, dibujá algo que la represente: una pelota para Educación Física, un pincel para Plástica.</li><li><b>Agregá lo que tiene que llevar</b> ese día: flauta, delantal, zapatillas.</li></ul>
<p>Si el horario cambia seguido, ponelo en un folio y escribí encima con marcador para pizarra: se borra con un pañuelo.</p>
<h2>Con el nombre y su dibujo</h2>
<p>El horario también viene en el <a href="/">kit de etiquetas</a>, con el nombre y el grado impresos y <a href="/dibujos/">el dibujo que elija</a>, junto con los rótulos y las carátulas.</p>` },

{ ruta: '/abecedario-para-imprimir/', titulo: 'Abecedario en cursiva e imprenta para imprimir, PDF', guia: 1, gratis: 'Abecedario', fecha: GRATIS, img: 'abecedario-imprenta-y-cursiva',
  desc: 'Abecedario en imprenta mayúscula, minúscula y cursiva, con la letra que se enseña en la Argentina. PDF gratis para imprimir y practicar.',
  h1: 'Abecedario para imprimir: imprenta mayúscula, minúscula y cursiva',
  intro: 'Un PDF gratis con tres hojas A4: las 27 letras en las tres formas, el abecedario en cursiva grande y una hoja para practicar repasando.',
  cuerpo: `
<p><a class="btn" href="/gratis/abecedario-imprenta-y-cursiva.pdf" download>Bajar el abecedario en PDF</a></p>
<div class="tres"><figure><img src="/img/abecedario-imprenta-y-cursiva.webp" width="520" height="735" alt="Abecedario en imprenta mayúscula, imprenta minúscula y cursiva" loading="lazy"><figcaption><b>Imprenta y cursiva</b>Para la pared o la carpeta</figcaption></figure><figure><img src="/img/abecedario-en-cursiva.webp" width="520" height="735" alt="Abecedario en cursiva, mayúscula y minúscula" loading="lazy"><figcaption><b>Cursiva mayúscula y minúscula</b>Letra grande</figcaption></figure><figure><img src="/img/cursiva-para-practicar.webp" width="520" height="735" alt="Abecedario en cursiva para practicar, con letras grises para repasar" loading="lazy"><figcaption><b>Cursiva para practicar</b>Con letras para repasar</figcaption></figure></div>
<h2>Qué es cada letra</h2>
<ul><li><b>Imprenta mayúscula:</b> A, B, C. Todas las letras tienen la misma altura y van separadas. En general es la primera que un chico reconoce y escribe.</li><li><b>Imprenta minúscula:</b> a, b, c. Es la de los libros. Algunas letras suben, como la b y la d, y otras bajan del renglón, como la p y la q.</li><li><b>Cursiva:</b> las letras de una palabra se unen sin levantar el lápiz. También tiene mayúscula y minúscula.</li></ul>
<p>El abecedario español tiene 27 letras: A, B, C, D, E, F, G, H, I, J, K, L, M, N, Ñ, O, P, Q, R, S, T, U, V, W, X, Y y Z.</p>
<h2>La imprenta mayúscula lleva tilde</h2>
<p>Sí, siempre que la palabra la lleve en minúscula: MARTÍN, SOFÍA, ÁLVARO. Lo dice el <a href="https://www.rae.es/dpd/MAY%C3%9ASCULAS" rel="noopener">Diccionario panhispánico de dudas</a> de la Real Academia. Vale también para el nombre en el cuaderno.</p>
<h2>La cursiva de la escuela</h2>
<p>Las hojas usan Playwrite Argentina, una letra libre hecha a partir de cómo se enseña a escribir en el país. Si tu escuela usa otro modelo, seguí el de la maestra. Y si dudás de cuál poner en sus cosas, leé <a href="/que-letra-elegir/">qué letra elegir según el grado</a>.</p>
<h2>El abecedario con su nombre</h2>
<p>El nombre propio es la primera palabra que muchos chicos aprenden a leer. Verlo todos los días en la botella, el cuaderno y los lápices ayuda. En el <a href="/">kit de etiquetas</a> elegís la letra y la probás con su nombre.</p>` },

{ ruta: '/etiquetas-para-lapices-y-utiles/', titulo: 'Etiquetas para lápices y útiles para imprimir', guia: 1, gratis: 'Etiquetas para lápices', fecha: GRATIS, img: 'etiquetas-para-lapices',
  desc: 'Etiquetas para lápices y útiles escolares: hoja gratis en PDF para escribir el nombre, medidas que entran y cómo pegarlas para que no se salgan.',
  h1: 'Etiquetas para lápices y útiles escolares, para imprimir',
  intro: 'Bajá gratis una hoja A4 con 81 tiritas para escribir el nombre en cada lápiz. O <a href="/">armalas con el nombre impreso</a>, junto con las de la regla, la tijera, la botella y la vianda.',
  cuerpo: `
<div class="lado"><figure><a href="/gratis/etiquetas-para-lapices.pdf" download><img src="/img/etiquetas-para-lapices.webp" width="520" height="735" alt="Hoja con 81 etiquetas para lápices, para escribir el nombre" loading="lazy"></a></figure><div>
<h2>81 tiritas para lápices, gratis</h2><p>Miden 6 × 0,8 cm: entran a lo largo de un lápiz común sin tapar la marca ni la punta. Alcanzan para una caja de 24, los marcadores y los repuestos.</p><p><a class="btn" href="/gratis/etiquetas-para-lapices.pdf" download>Bajar el PDF</a></p></div></div>
<h2>Medidas de las etiquetas</h2>
<div class="scroll"><table class="stack"><thead><tr><th>Para qué</th><th>Medida</th></tr></thead><tbody>
<tr><td>Lápiz, marcador, pincel</td><td>6 × 0,8 cm</td></tr><tr><td>Regla, tijera, plasticola, cartuchera</td><td>4,5 × 1,9 cm</td></tr><tr><td>Botella, vaso, vianda</td><td>Redonda, 4 cm</td></tr><tr><td>Cuaderno o carpeta</td><td><a href="/rotulos-para-cuadernos/">Según el tamaño</a></td></tr></tbody></table></div>
<h2>Cómo pegarlas para que no se salgan</h2>
<ul><li><b>Limpiá primero.</b> Pasá un paño seco: la grasitud de la mano es lo que más despega.</li><li><b>En el lápiz, del lado de atrás.</b> Así no se va al sacar punta.</li><li><b>Cubrila con cinta transparente</b> que dé una vuelta entera y se pegue sobre sí misma.</li><li><b>En la botella y la vianda,</b> mejor vinilo adhesivo. El papel adhesivo común no aguanta el lavavajillas.</li></ul>
<h2>Con el nombre y el dibujo que le gusta</h2>
<p>En el kit cada etiqueta sale con el nombre impreso y un dibujo chiquito que combina: naranjas con el <a href="/?dibujo=capibara">capibara</a>, huellas con el <a href="/?dibujo=dino">dinosaurio</a>, pelotas con <a href="/?dibujo=hornero">el de fútbol</a>. Para los que todavía no leen, el dibujo es lo que les dice cuál es suyo. Hay <a href="/dibujos/">16 para elegir</a>.</p>
<p>¿No sabés por dónde empezar? Mirá <a href="/que-rotular/">qué conviene rotular en cada nivel</a>.</p>` },

{ ruta: '/dibujos/', titulo: 'Etiquetas escolares de capibara, dinosaurio, fútbol y más', guia: 1, fecha: GRATIS, miga: 'Dibujos', ancho: 1,
  desc: 'Los 16 dibujos para las etiquetas escolares: capibara, dinosaurio, unicornio, fútbol, tiburón, bomberos y más. Tocá uno y ponele el nombre.',
  h1: 'Los dibujos para las etiquetas escolares',
  intro: 'Son 16 y los hicimos nosotros. Tocá uno, escribí el nombre y mirá el kit completo antes de pagar. También cambia el color del papel.',
  cuerpo: `<div class="galeria">${DIBUJOS.map(([id, n, t]) => `<a href="/?dibujo=${id}"><img src="/img/dibujos/etiquetas-escolares-${id}.webp" width="560" height="280" alt="Etiquetas escolares ${de(n)} con nombre" loading="lazy"><h2>Etiquetas ${de(n)}</h2><p>${t}</p></a>`).join('')}</div>
<h2>¿Quiere otro?</h2><p>Si busca su mascota, su deporte o un bicho raro, <a href="/#pedidos">pedilo</a> y te mandamos una muestra con el precio. No hacemos personajes de películas, juegos ni clubes, porque tienen dueño.</p>` },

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

{ ruta: '/que-rotular/', cambio: '2026-12-29', titulo: 'Qué rotular para empezar las clases: lista por nivel', guia: 1,
  desc: 'Lista de lo que conviene rotular con el nombre en jardín, primaria y secundaria, y qué etiqueta va en cada cosa.',
  h1: 'Qué rotular para empezar las clases',
  intro: 'Todo lo que sale de casa y puede volver en otra mochila. En jardín, lo personal: botella, vianda, delantal y muda. En primaria, los útiles, y los lápices de a uno. En secundaria, carpetas y calculadora.',
  cuerpo: `
<h2>La lista, por nivel</h2>
<div class="tres"><div><h3>Jardín</h3><ul><li>Mochila y bolsita</li><li>Botella y vaso</li><li>Vianda y cubiertos</li><li>Delantal o pintor</li><li>Muda de ropa, en su bolsa</li><li>Toallita</li><li>Cuaderno de comunicaciones</li></ul></div>
<div><h3>Primaria</h3><ul><li>Cuadernos y carpetas</li><li>Libros y manuales</li><li>Cartuchera</li><li>Lápices, uno por uno</li><li>Regla, tijera y plasticola</li><li>Botella y vianda</li><li>Delantal y campera</li></ul></div>
<div><h3>Secundaria</h3><ul><li>Carpetas y separadores</li><li>Libros</li><li>Calculadora</li><li>Regla y escuadra</li><li>Compás</li><li>Bolso de Educación Física</li></ul></div></div>
<p>Para arrancar ya, hay <a href="/rotulos-para-cuadernos/">rótulos</a> y <a href="/etiquetas-para-lapices-y-utiles/">etiquetas para lápices</a> gratis, para completar a mano.</p>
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

{ ruta: '/que-letra-elegir/', cambio: '2026-12-29', titulo: 'Mayúscula, imprenta o cursiva: qué letra poner en las etiquetas', guia: 1,
  desc: 'Qué letra reconoce cada chico según el grado y por qué conviene la imprenta mayúscula en jardín.',
  h1: 'Mayúscula, imprenta o cursiva: qué letra poner en las etiquetas',
  intro: 'En jardín y al empezar primer grado, <b>imprenta mayúscula</b>: en general es la primera que reconocen. Cuando ya leen libros, <b>imprenta</b> común. La <b>cursiva</b>, cuando la están aprendiendo. Cada escuela tiene sus tiempos, así que ante la duda preguntale a la maestra.',
  cuerpo: `
<div class="tres letras3"><figure><img src="/img/letra-may.webp" width="552" height="372" alt="Etiqueta con el nombre en imprenta mayúscula" loading="lazy"><figcaption><b>Mayúscula</b>Jardín y comienzo de primer grado</figcaption></figure><figure><img src="/img/letra-imp.webp" width="552" height="372" alt="Etiqueta con el nombre en imprenta" loading="lazy"><figcaption><b>Imprenta</b>Se lee fácil a cualquier edad</figcaption></figure><figure><img src="/img/letra-cur.webp" width="552" height="372" alt="Etiqueta con el nombre en cursiva" loading="lazy"><figcaption><b>Cursiva</b>Cuando ya la están aprendiendo</figcaption></figure></div>
<p>¿Querés tener las tres a mano? Bajá gratis el <a href="/abecedario-para-imprimir/">abecedario en imprenta mayúscula, minúscula y cursiva</a>, con una hoja para practicar.</p>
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
