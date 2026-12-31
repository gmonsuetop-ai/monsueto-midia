// cara-nova.js (2026-12-31): covers, sample pages and texts of the e-books remade for beginners (photo of the start and the end of each
// movement, 3 levels, "first workout" page). Called at the end of 2026-12-30-final/final.js. Prices, checkouts and refund stay as they were.
module.exports=async({fs,get,pub})=>{
 const read=r=>fs.readFileSync(pub(r),'utf8'),write=(r,b)=>{fs.mkdirSync(require('path').dirname(pub(r)),{recursive:true});fs.writeFileSync(pub(r),b)};
 const edit=(rel,L)=>{let h=read(rel);for(const [a,b,n] of L){const k=h.split(a).length-1;if(k!==n)throw new Error('cara-nova: '+rel+' expected '+n+' found '+k+': '+a);h=h.split(a).join(b)}write(rel,h);console.log('cara-nova: '+rel)};
 const img=async(from,to,must)=>{if(must&&!fs.existsSync(pub(to)))throw new Error('cara-nova: no '+to);write(to,await get('img/'+from+'.webp'))};
 // The "book" box shows the real cover, so the title written over the old photo goes away
 const book=(rel,src,alt)=>{let h=read(rel),re=/<div class="book"><img [^>]*><div class="t">[\s\S]*?<\/span><\/div><\/div>/g,k=(h.match(re)||[]).length;if(k!==1)throw new Error('cara-nova: book '+rel+' '+k);write(rel,h.replace(re,()=>'<div class="book" style="aspect-ratio:210/297"><img src="'+src+'" width="840" height="1188" loading="lazy" alt="'+alt+'"></div>'))};
 const J=[];

 // 1. Brazil, products page
 for(const n of 'gluteos queime abdomen celulite forca prato rotinas receitas pack-gluteos pack-queime'.split(' '))J.push(img(n+'-pt','produtos/img/'+n+'.webp',true));
 edit('produtos/index.html',[
  ['17 exercícios com foto, 13 deles com vídeo.','17 exercícios em 3 níveis, com foto do começo e do fim e vídeo em 13 deles. Feito para quem nunca treinou.',1],
  ['Cada pack junta o plano principal e 3 guias em uma única compra.','Cada pack junta o plano principal e 3 guias em uma única compra, com um guia que mostra por onde começar.',1],
  ['Celulite + Força em Casa, em um só PDF.','Celulite + Força em Casa. São 4 PDFs e um guia para saber por onde começar.',1],['Receitas Low Carb, em 4 PDFs.','Receitas Low Carb. São 4 PDFs e um guia para saber por onde começar.',1],
  ['Tem opção sem saltos.','Tem opção sem saltos e foto do começo e do fim de cada movimento.',1],
  ['uma rotina de pernas de 15 minutos.','uma rotina de pernas de 15 minutos, com foto do começo e do fim de cada movimento.',1],
  ['3 rotinas de 10 minutos, 12 exercícios explicados passo a passo e um plano de 4 semanas.','3 rotinas de 10 minutos e um plano de 4 semanas, com 12 exercícios em 3 níveis explicados passo a passo.',1],
  ['Plano de 4 semanas para braços, costas e pernas com garrafas e mochila.','Plano de 4 semanas para braços, costas e pernas com garrafas e mochila. 22 exercícios, 16 deles com vídeo.',1],
  ['O método do prato, cardápio de 7 dias e lista de compras.','O método do prato, cardápio de 7 dias, 6 receitas e lista de compras.',1],
  ['58 receitas fáceis com ingredientes de supermercado.','58 receitas fáceis, com foto e ingredientes de supermercado.',1]]);

 // 2. Brazil, Queime e Tonifique
 const Q='queime-e-tonifique/';
 J.push(img('qpt-capa',Q+'img/capa.webp',true),img('qpt-calendario',Q+'img/pg6.webp',true),img('qpt-treino',Q+'img/pg7.webp',true),img('qpt-ficha',Q+'img/pg9.webp',true));
 edit(Q+'index.html',[
  ['PDF de 28 páginas','PDF de 31 páginas',2],['width="1200" height="1698"','width="840" height="1188"',1],
  ['Cada treino mostra os exercícios em ordem, com o tempo, uma dica e o botão para ver o vídeo ou a foto com o passo a passo.','O treino do dia já vem em ordem, e cada exercício mostra a foto do começo e do fim, onde você deve sentir e como respirar.',1],
  ['alt="Página dos treinos de força"><p>Treinos de Força</p>','alt="Página do treino Queima B, com 3 níveis em cada exercício"><p>Treinos com 3 níveis e versão sem pulo</p>',1],
  ['alt="Página dos treinos de queima com versão sem saltos"><p>Treinos de Queima, com versão sem saltos</p>','alt="Página com a foto do começo e do fim do agachamento e da ponte de glúteos"><p>Foto do começo e do fim, passo a passo</p>',1],
  ['<li>21 exercícios explicados passo a passo, com uma versão mais fácil e outra mais difícil</li>','<li>21 exercícios em 3 níveis, com foto do começo e do fim, passo a passo, onde sentir e como respirar</li>\n        <li>Página "Seu primeiro treino", para quem nunca treinou</li>',1],
  ['alt="Mergulho na cadeira"><p>Mergulho na cadeira</p>','alt="Tríceps na cadeira"><p>Tríceps na cadeira</p>',1],
  ['<li>21 exercícios, com opção sem saltos</li>','<li>21 exercícios em 3 níveis, com opção sem saltos</li>',1]]);
 book(Q+'index.html','img/capa.webp','Capa do e-book Queime e Tonifique em Casa');

 // 3. Gluteos, Brazil and Spain
 const G='gluteos-em-casa/',E='gluteos-en-casa/';
 for(const [d,k] of [[G,'gpt'],[E,'ges']])J.push(img(k+'-capa',d+'img/capa.webp'),img(k+'-calendario',d+'img/pg6.webp',true),img(k+'-treino',d+'img/pg7.webp',true),img(k+'-ficha',d+'img/pg19.webp',true));
 for(const n of ['abdomen','celulite','forca','rotinas'])J.push(img(n+'-pt',G+'img/'+n+'.webp',true));
 edit(G+'index.html',[
  ['E-book em PDF de 28 páginas','E-book em PDF de 34 páginas',1],['E-book de 28 páginas','E-book de 34 páginas',1],['<span>12 min</span>','<span>8 min</span>',1],['<span>22 min</span>','<span>20 min</span>',2],['22 a 24 min por dia','22 min por dia',1],['mini band são opcionais','faixa elástica são opcionais',1],
  ['alt="Rotinas prontas"><p>Rotinas prontas</p>','alt="Rotina A, com 3 níveis em cada exercício"><p>Rotinas prontas, em 3 níveis</p>',1],
  ['alt="Exercícios com vídeo"><p>Exercícios com vídeo</p>','alt="Ponte de glúteos com a foto do começo e do fim"><p>Foto do começo e do fim, e vídeo</p>',1],
  ['<li>17 exercícios com foto, passos, erro para evitar, versão mais fácil e mais difícil</li>','<li>17 exercícios em 3 níveis, com foto do começo e do fim, passo a passo, onde sentir e como respirar</li><li>Página "Seu primeiro treino", para quem nunca treinou</li>',1],
  ['<p>Sim. Todo exercício tem uma versão mais fácil.</p>','<p>Sim. O e-book abre com a página "Seu primeiro treino", e todo exercício tem uma versão mais fácil, com foto do começo e do fim.</p>',1]]);
 book(G+'index.html','img/capa.webp','Capa do e-book Glúteos em Casa');
 edit(E+'index.html',[
  ['Ebook en PDF de 28 páginas','Ebook en PDF de 34 páginas',1],['Ebook de 28 páginas','Ebook de 34 páginas',1],['<span>12 min</span>','<span>8 min</span>',1],['<span>22 min</span>','<span>20 min</span>',2],['22 a 24 min al día','22 min al día',1],['la mini band son opcionales','la banda elástica son opcionales',1],
  ['<li>17 ejercicios con foto, pasos, fallo que evitar, versión más fácil y más difícil</li>','<li>17 ejercicios en 3 niveles, con foto del principio y del final, paso a paso, dónde notarlo y cómo respirar</li><li>Página "Tu primer entrenamiento", para quien nunca ha entrenado</li>',1],
  ['<p>Sí. Cada ejercicio tiene una versión más fácil.</p>','<p>Sí. El ebook empieza con la página "Tu primer entrenamiento", y cada ejercicio tiene una versión más fácil, con foto del principio y del final.</p>',1],
  ['alt="Rutinas listas"><p>Rutinas listas</p>','alt="Rutina A, con 3 niveles en cada ejercicio"><p>Rutinas listas, en 3 niveles</p>',1],
  ['alt="Ejercicios con vídeo"><p>Ejercicios con vídeo</p>','alt="Puente de glúteos con la foto del principio y del final"><p>Foto del principio y del final, y vídeo</p>',1]]);
 book(E+'index.html','img/capa.webp','Portada del ebook Glúteos en Casa');
 // The covers are square: the box of the extras too, or the title would be cut
 for(const d of [G,E])write(d+'estilo.css',read(d+'estilo.css')+'\n.bump img{aspect-ratio:1}\n');

 // 4. Spain: covers used by several pages
 for(const n of 'gluteos queime abdomen celulite forca prato rotinas receitas'.split(' '))J.push(img(n+'-es','img/capas/'+n+'.webp'));
 J.push(img('queime-es-home','img/capas/queime-home.webp')); // the woman on the left, so the narrow card of the home page does not cut her
 edit(E+'index.html',[['src="img/b-abdomen.webp"','src="../img/capas/abdomen.webp"',1],['src="img/b-celulitis.webp"','src="../img/capas/celulite.webp"',1],['src="img/fuerza.webp"','src="../img/capas/forca.webp"',1]]);
 edit('index.html',[
  ['<img src="img/gluteos-portada.webp" loading="lazy" alt','<img src="img/capas/gluteos.webp" loading="lazy" style="object-position:left top" alt',1],
  ['<img src="img/quema-portada.webp" loading="lazy" alt','<img src="img/capas/queime-home.webp" loading="lazy" style="object-position:left top" alt',1],
  ['17 ejercicios con versión fácil y difícil, y un calendario día a día.','17 ejercicios en 3 niveles, con foto del principio y del final, y un calendario día a día.',1],
  ['para todo el cuerpo, con opción sin saltos.','para todo el cuerpo, en 3 niveles y con opción sin saltos.',1]]);

 // 5. Spain, Quema y Tonifica: real cover and a section with pages of the e-book
 const S='quema-y-tonifica/';J.push(img('qes-capa',S+'img/capa.webp'),img('qes-calendario',S+'img/pg-calendario.webp'),img('qes-treino',S+'img/pg-entreno.webp'),img('qes-ficha',S+'img/pg-ficha.webp'));
 const pg=(f,alt,t)=>'<div><img src="img/'+f+'.webp" width="1080" height="1528" loading="lazy" alt="'+alt+'"><p>'+t+'</p></div>';
 edit(S+'index.html',[
  ['</head>','<style>.inside{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}.inside img{width:100%;border-radius:12px;box-shadow:0 10px 24px -14px rgba(0,0,0,.35);background:#fff}.inside p{font-size:14px;color:var(--muted);text-align:center;margin-top:8px}@media(max-width:700px){.inside{grid-template-columns:1fr 1fr}.inside div:last-child{grid-column:1/-1;max-width:60%;margin:0 auto}}.bump img{aspect-ratio:1}</style>\n</head>',1],
  ['PDF de 28 páginas','PDF de 31 páginas',2],
  ['<li>21 ejercicios explicados paso a paso</li>','<li>21 ejercicios en 3 niveles, con foto del principio y del final, paso a paso, dónde notarlo y cómo respirar</li>\n        <li>Vídeo en 16 de los 21 ejercicios</li>\n        <li>Página "Tu primer entrenamiento", para quien nunca ha entrenado</li>',1],
  ['<li>21 ejercicios y opción sin saltos</li>','<li>21 ejercicios en 3 niveles, con opción sin saltos</li>\n        <li>Vídeo en 16 de los 21 ejercicios</li>',1],
  ['src="img/b-plato.webp"','src="../img/capas/prato.webp"',1],['src="img/b-express.webp"','src="../img/capas/rotinas.webp"',1],['src="img/b-recetario.webp"','src="../img/capas/receitas.webp"',1]]);
 {let h=read(S+'index.html');const A='<img src="img/portada.webp" width="420" height="561" loading="lazy" ',i=h.indexOf(A);if(i<0||h.split(A).length!==2)throw new Error('cara-nova: quema cover');
  h=h.replace(new RegExp(A.replace(/[.]/g,'\\.')+'alt="[^"]*">'),()=>'<img src="img/capa.webp" width="840" height="1188" loading="lazy" alt="Portada del ebook Quema y Tonifica en Casa">');
  const j=h.lastIndexOf('<section',h.indexOf('<img src="img/capa.webp"'));
  h=h.slice(0,j)+'<section>\n  <div class="wrap">\n    <div class="narrow">\n      <span class="eyebrow">Míralo por dentro</span>\n      <h2>Páginas reales del ebook</h2>\n      <p class="lead">La sesión del día ya viene en orden, y cada ejercicio muestra la foto del principio y del final, dónde debes notarlo y cómo respirar.</p>\n    </div>\n    <div class="inside">'+pg('pg-calendario','Calendario de 30 días','Calendario de 30 días')+pg('pg-entreno','Sesión Quema B, con 3 niveles en cada ejercicio','Sesiones con 3 niveles y versión sin saltos')+pg('pg-ficha','Sentadilla y puente de glúteos con la foto del principio y del final','Foto del principio y del final, paso a paso')+'</div>\n  </div>\n</section>\n\n'+h.slice(j);write(S+'index.html',h)}
 book(S+'index.html','img/capa.webp','Portada del ebook Quema y Tonifica en Casa');

 // 6. Spain, pages shown after the purchase: new covers, and the pack is 5 files (the guide and 4 ebooks)
 const cv=(rel,list)=>{let h=read(rel);for(const [n,alt] of list){const re=new RegExp('<img src="\\.\\./[^"]*"( width="\\d+" height="\\d+")? alt="'+alt+'">','g'),k=(h.match(re)||[]).length;if(k!==1)throw new Error('cara-nova: '+rel+' cover '+n+' '+k);h=h.replace(re,'<img src="../img/capas/'+n+'.webp" width="800" height="800" alt="'+alt+'">')}
  if(h.split('</head>').length!==2)throw new Error('cara-nova: head '+rel);write(rel,h.replace('</head>','<style>.covers img{aspect-ratio:1}</style>\n</head>'))};
 cv('oferta-gluteos/index.html',[['gluteos','Glúteos en Casa · Reto 21 Días'],['abdomen','Abdomen Firme en 10 Minutos'],['celulite','Celulitis: Lo que Sí Funciona'],['forca','Fuerza en Casa · Cuerpo Completo']]);
 cv('oferta-quema/index.html',[['queime','Quema y Tonifica en Casa · Plan 30 Días'],['prato','Plato Inteligente'],['rotinas','Rutinas Express de 10 Minutos'],['receitas','Recetario Low Carb']]);
 edit('oferta-gluteos/index.html',[['4 ebooks en un solo archivo','una guía y 4 ebooks',1],['un solo PDF con índice para ir a cada ebook.','5 PDF: una guía para saber por dónde empezar y los 4 ebooks.',1]]);
 edit('oferta-quema/index.html',[['4 PDF, uno para cada ebook.','5 PDF: una guía para saber por dónde empezar y los 4 ebooks.',1]]);
 // 7. The sample pages open in full size with a tap, and the page with the photos takes the whole width on phones
 for(const [rel,t] of [[Q+'index.html','Toque em uma página para ver em tamanho grande.'],[G+'index.html','Toque em uma página para ver em tamanho grande.'],[E+'index.html','Toca una página para verla en grande.'],[S+'index.html','Toca una página para verla en grande.']]){
  let h=read(rel),n=0;h=h.replace(/<div><img src="(img\/pg[^"]+)"([^>]*)>/g,(m,a,b)=>{n++;return '<div><a href="'+a+'" target="_blank" rel="noopener"><img src="'+a+'"'+b+'></a>'});
  if(n!==3||h.split('</head>').length!==2||h.split('<div class="inside">').length!==2)throw new Error('cara-nova: sample pages '+rel+' '+n);
  const i=h.indexOf('<div class="inside">');let d=0,j=i;const re=/<div|<\/div>/g;re.lastIndex=i;for(let m;(m=re.exec(h));){d+=m[0]==='<div'?1:-1;if(!d){j=re.lastIndex;break}}
  h=h.slice(0,j)+'<p class="note" style="text-align:center">'+t+'</p>'+h.slice(j);
  write(rel,h.replace('</head>','<style>@media(max-width:700px){.inside div:last-child{max-width:100%}}</style>\n</head>'))}

 // 8. Forte depois dos 40 / Fuerte despues de los 40, remade for beginners too (2026-12-31, 32 pages)
 const F='fuerte-despues-de-los-40/';J.push(img('fes-calendario',F+'img/pg-calendario.webp'),img('fes-treino',F+'img/pg-sesion.webp'),img('fes-ficha',F+'img/pg-ficha.webp'));
 edit('produtos/index.html',[['em casa, sem saltos, e cada exercício em 3 níveis. Para mulheres de 40 anos ou mais.','em casa, sem saltos. 22 exercícios em 3 níveis, com fotos do movimento e vídeo em 13 deles. Feito para mulheres de 40 anos ou mais que nunca treinaram.',1]]);
 const pf=(f,alt,t)=>'<div><a href="img/'+f+'.webp" target="_blank" rel="noopener"><img src="img/'+f+'.webp" width="1080" height="1528" loading="lazy" alt="'+alt+'"></a><p>'+t+'</p></div>';
 const EX='<section style="background:var(--sand)">\n  <div class="wrap">\n    <div class="narrow">\n      <span class="eyebrow">Algunos ejercicios del plan</span>';
 edit(F+'index.html',[
  ['</head>','<style>.inside{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}.inside img{width:100%;height:auto;border-radius:12px;box-shadow:0 10px 24px -14px rgba(0,0,0,.35);background:#fff}.inside p{font-size:14px;color:var(--muted);text-align:center;margin-top:8px}@media(max-width:700px){.inside{grid-template-columns:1fr 1fr}.inside div:last-child{grid-column:1/-1}}</style>\n</head>',1],
  ['Un ebook en PDF de 30 páginas, con foto en cada ejercicio, para leer','Un ebook en PDF de 32 páginas, hecho para quien nunca ha entrenado, para leer',1],['<li>Ebook en PDF de 30 páginas</li>','<li>Ebook en PDF de 32 páginas</li>',1],
  ['<li>22 fichas paso a paso, 13 de ellas con vídeo</li>','<li>Página "Tu primer entrenamiento": el día 1 en 6 pasos</li><li>22 fichas con fotos del movimiento, el paso a paso, dónde notarlo, cómo respirar y el error más común</li><li>Vídeo en 13 de los 22 ejercicios</li><li>Qué cambiar si te molesta la rodilla, la espalda o el hombro, y cuidados para quien tiene osteoporosis o la tensión alta</li>',1],
  ['Sentadilla, puente, flexiones inclinadas y press de hombros con botellas.','Sentadilla, puente, flexiones en el sofá y botellas hacia arriba.',1],
  ['Remo con mochila, peso muerto con mochila y ejercicios para la espalda alta, el agarre y el abdomen.','Remo e inclinación con mochila, y ejercicios para la espalda, las manos y la barriga.',1],
  ['Cada ejercicio tiene un nivel 1 con apoyo y sin peso, pensado para empezar desde cero.','El ebook empieza con la página "Tu primer entrenamiento", y cada ejercicio tiene un nivel 1 más fácil, pensado para empezar desde cero.',1],
  ['El plan no tiene saltos y cada ejercicio tiene una versión más fácil.','El plan no tiene saltos, cada ejercicio tiene una versión más fácil y una página te muestra qué cambiar si te molesta la rodilla.',1],
  [EX,'<section>\n  <div class="wrap">\n    <div class="narrow">\n      <span class="eyebrow">Míralo por dentro</span>\n      <h2>Páginas reales del ebook</h2>\n      <p class="lead">La sesión del día ya viene en orden, y cada ejercicio muestra las fotos del movimiento, dónde debes notarlo y cómo respirar.</p>\n    </div>\n    <div class="inside">'+pf('pg-calendario','Calendario de 28 días','Calendario de 28 días')+pf('pg-sesion','Sesión A, con 3 niveles en cada ejercicio','La sesión del día, en 3 niveles')+pf('pg-ficha','Puente de glúteos y botellas hacia arriba, con la foto del inicio y del final','Foto del inicio y del final, paso a paso')+'</div>\n    <p class="note" style="text-align:center">Toca una página para verla en grande.</p>\n  </div>\n</section>\n\n'+EX,1]]);
 await Promise.all(J);
};
