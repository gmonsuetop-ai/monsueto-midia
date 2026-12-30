// es.js: Spanish pages of Fuerte despues de los 40 and Reto 21 dias (new covers, photos and texts of the 2026-12-29 PDFs).
// Runs in the site build after inject.js. Publish ONLY after the new Spanish PDFs are in the seller's Hotmart.
module.exports=async({fs,get,pub})=>{
 const F='fuerte-despues-de-los-40/',R='reto-21-dias-sin-azucar/',SVG=/<svg viewBox="0 0 600 600"[\s\S]*?<\/svg>/g;
 const edit=(rel,L)=>{let h=fs.readFileSync(pub(rel),'utf8');for(const [a,b,n] of L){const k=typeof a==='string'?h.split(a).length-1:(h.match(a)||[]).length;if(k!==n)throw new Error('es: '+rel+' expected '+n+' found '+k+': '+a);h=typeof a==='string'?h.split(a).join(b):h.replace(a,()=>b)}fs.writeFileSync(pub(rel),h);console.log('es: '+rel)};
 const cover=t=>'<img src="img/portada.webp" width="880" height="880" alt="Portada del ebook '+t+'">';
 for(const [r,o] of [['fuerte/portada.webp',F],['fuerte/silla.webp',F],['fuerte/remo.webp',F],['fuerte/granjero.webp',F],['reto/portada.webp',R]])fs.writeFileSync(pub(o+'img/'+r.split('/')[1]),await get(r));
 edit(F+'index.html',[[SVG,cover('Fuerte después de los 40'),3],
  ['Un ebook en PDF de 20 páginas','Un ebook en PDF de 30 páginas, con foto en cada ejercicio',1],['<li>Ebook en PDF de 20 páginas</li>','<li>Ebook en PDF de 30 páginas</li>',1],
  ['Calendario de 28 días con caminatas y descanso','Calendario de 28 días: tocas el día y se abre la sesión',1],
  ['22 ejercicios explicados paso a paso, muchos con vídeo','22 fichas paso a paso, 13 de ellas con vídeo',1],
  ['Pruebas de progreso del día 1 y del día 26, y diario de entrenamiento','6 pruebas para comparar el día 1 con el día 26, y diario de entrenamiento',1],
  ['Sentadilla goblet con mochila','Levantarse de la silla',2],['img/sentadilla.webp','img/silla.webp',1],
  // Wording for Spain, and names as in the PDF
  ['el celular','el móvil',1],['tu sala','tu salón',2],['cargar las compras','cargar la compra',1],['peso muerto rumano','peso muerto con mochila',1],['Paseo del granjero','Paseo con bolsas',2],
  ['por eso cada sesión incluye equilibrio','por eso entrenas el equilibrio cada semana',1],['Nunca hiciste fuerza','Nunca has hecho fuerza',1],['Nunca hice ejercicio de fuerza','Nunca he hecho ejercicio de fuerza',1],
  ['un bidón','una garrafa',1],['colchoneta','esterilla',1]]);
 edit(R+'index.html',[[SVG,cover('Reto 21 días sin azúcar'),3],
  ['Un ebook en PDF de 16 páginas','Un ebook en PDF de 32 páginas',1],['<li>Ebook en PDF de 16 páginas</li>','<li>Ebook en PDF de 32 páginas</li>',1],
  ['Calendario de 21 días con un reto pequeño cada día','Calendario de 21 días: tocas el día y se abre la tarea, con 3 pasos y qué comer',1],
  ['16 recetas: bebidas, desayunos, comidas y postres sin azúcar añadida','16 recetas con foto: bebidas, desayunos, comidas y postres sin azúcar añadida',1],
  ['Vacía tu cocina de refrescos y jugos.','Quita de la vista refrescos y zumos.',1],['Cambia el cereal de caja por avena.','Cambia los cereales por avena.',1],['Postre de fruta: plátano congelado o manzana asada.','Postre de fruta: manzana asada con canela.',1],
  // Wording for Spain, and the sweeteners answer as in the PDF
  ['guía de endulzantes','qué dice la OMS de los edulcorantes',1],['¿Puedo usar endulzantes?','¿Puedo usar edulcorantes?',1],
  ['La guía explica qué dicen los estudios sobre los endulzantes y cómo usarlos con moderación mientras tu paladar se acostumbra.','Durante el reto, la idea es intentar no usarlos, para acostumbrar el paladar a menos dulce. La guía cuenta qué dice la OMS. Si tu médico te los indicó, sigue sus indicaciones.',1],
  ['azúcar añadida','azúcar añadido',14],['está escondida','está escondido',1],['azúcar escondida','azúcar escondido',1],['el celular','el móvil',1],['un pan dulce','un bollo',1],['jugos','zumos',1],['snacks','meriendas',1],
  ['lista del mercado','lista de la compra',3],['ingredientes del mercado','ingredientes del súper',2],['Pudín','Pudin',2]]);
 edit('index.html',[['<img src="fuerte-despues-de-los-40/img/sentadilla.webp" loading="lazy" alt="Mujer haciendo una sentadilla con mochila en la sala">','<img src="fuerte-despues-de-los-40/img/portada.webp" loading="lazy" style="object-position:center top" alt="Portada de Fuerte después de los 40">',1],
  ['<img src="reto-21-dias-sin-azucar/img/b1.webp" loading="lazy" alt="Agua de pepino, limón y menta">','<img src="reto-21-dias-sin-azucar/img/portada.webp" loading="lazy" style="object-position:center top" alt="Portada de Reto 21 días sin azúcar">',1],
  ['azúcar añadida','azúcar añadido',1],['lista del mercado','lista de la compra',1]]);
};
