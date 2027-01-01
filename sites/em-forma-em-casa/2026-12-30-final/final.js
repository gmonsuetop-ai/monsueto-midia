// final.js (2026-12-30): Spanish pages sell through the owner's own Hotmart, and the new Gluteos pages (Brazil and Spain, separate) go live.
// Runs after inject.js, img.js and novo.js. Keep it, and the commit it is read at, in future deploys.
module.exports=async({fs,get,pub})=>{
 const HERE='2026-12-30-final/',OLD='2026-12-22/gluteos-em-casa/',read=r=>fs.readFileSync(pub(r),'utf8'),write=(r,b)=>{fs.mkdirSync(require('path').dirname(pub(r)),{recursive:true});fs.writeFileSync(pub(r),b)};
 const edit=(rel,L)=>{let h=read(rel);for(const [a,b,n] of L){const k=h.split(a).length-1;if(k!==n)throw new Error('final: '+rel+' expected '+n+' found '+k+': '+a);h=h.split(a).join(b)}write(rel,h);console.log('final: '+rel)};
 const copy=async(from,to,list)=>{await Promise.all(list.map(async f=>write(to+'img/'+f,await get(from+f))))};
 const w=s=>s.split(' ').map(x=>x+'.webp');

 // 1. Fuerte and Reto: covers, photos and texts of the new PDFs
 write('es-pages.js',await get('2026-12-30-es/es.js'));
 await require(require('path').resolve(pub('es-pages.js')))({fs,pub,get:r=>get('2026-12-30-es/'+r)});fs.unlinkSync(pub('es-pages.js'));

 // 2. Gluteos, Spain: new page, with the pixel that inject.js wrote on the old one (value 12.90)
 const ES='gluteos-en-casa/',old=read(ES+'index.html'),px=old.match(/<script>!function\(f,b,e,v,n,t,s\)[\s\S]*?<\/script>/);
 if(!px||px[0].split('value:6.90').length!==2)throw new Error('final: pixel of the Spanish Gluteos page not found');
 let h=(await get(HERE+ES+'index.html')).toString('utf8');if(h.split('</head>').length!==2)throw new Error('final: head');
 write(ES+'index.html',h.replace('</head>',()=>px[0].replace('value:6.90','value:12.90')+'</head>'));
 write(ES+'estilo.css',await get(HERE+ES+'estilo.css'));
 await copy(HERE+ES+'img/',ES,[...w('fase1 fase2 fase3 fim rua express fuerza b-abdomen b-celulitis pg6 pg7 pg19'),'selo.png']);
 await copy(OLD,ES,w('almeja bulgara hero patada portada puente sentadilla sofia sumo zancada'));

 // 3. Gluteos, Brazil: new page (it carries its own pixel). The photos it shares with the old page are already there from img.js
 const PT='gluteos-em-casa/';write(PT+'index.html',await get(HERE+PT+'index.html'));write(PT+'estilo.css',await get(HERE+PT+'estilo.css'));
 await copy(HERE+PT+'img/',PT,[...w('fase1 fase2 fase3 fim rua abdomen celulite forca rotinas'),'selo.png']);

 // 4. Checkouts, prices and wording for Spain
 edit('index.html',[['Reto de 21 días · US$ 6,90','Reto de 21 días · US$ 12,90',1],['sobre una colchoneta en la sala','sobre una esterilla en el salón',1]]);
 const M1='Hotmart te muestra el precio en tu moneda. En algunos países, como México, se suma el impuesto local.',M2='Hotmart te muestra el total en tu moneda antes de pagar.';
 edit('quema-y-tonifica/index.html',[['D108955267U','K109297683T',3],['en el celular','en el móvil',1],['en tu sala','en tu salón',1],['en la sala','en el salón',2],['apartamentos','pisos',2],['un apartamento','un piso',2],['videos sueltos','vídeos sueltos',1],['Cómo armar tus comidas','Cómo montar tus comidas',1],['lista de compras','lista de la compra',1],[M1,M2,1],
  ['Hotmart te muestra el importe en tu moneda y las formas de pago disponibles en tu país. En algunos países, como México, la ley obliga a sumar el impuesto local (IVA) en la página de pago.','Hotmart te muestra el total en tu moneda y las formas de pago disponibles en tu país.',1]]);
 const M3=['Hotmart te muestra el importe en tu moneda y las formas de pago de tu país. En algunos países, como México, la ley obliga a sumar el impuesto local (IVA).','Hotmart te muestra el total en tu moneda y las formas de pago de tu país.',1];
 edit('fuerte-despues-de-los-40/index.html',[[M1,M2,1],M3]);edit('reto-21-dias-sin-azucar/index.html',[[M1,M2,1],M3]);
 edit('gracias/index.html',[['en tu celular o computadora','en tu móvil u ordenador',1]]);

 // 5. Pages shown after the purchase, for the funnels in the owner's Hotmart (the old /oferta-pack-* pages stay as they were)
 for(const p of ['oferta-gluteos/index.html','oferta-quema/index.html'])write(p,await get(HERE+p));

 // 5b. Products page, Brazil: two phrases that had no basis (no sales yet to call it the most chosen; 13 of the 17 exercises have a video)
 edit('produtos/index.html',[['<span class="eyebrow">O mais escolhido</span>','<span class="eyebrow">Treino guiado em casa</span>',1],['17 exercícios com vídeo.','17 exercícios com foto, 13 deles com vídeo.',1],
  ['Cada pack junta o plano principal e 3 guias em um só PDF, com índice.','Cada pack junta o plano principal e 3 guias em uma única compra.',1],
  ['Rotinas Express + Receitas Low Carb, em um só PDF.','Rotinas Express + Receitas Low Carb, em 4 PDFs.',1],
  ['3 rotinas de 10 minutos e um plano de 4 semanas, com vídeos.','3 rotinas de 10 minutos, 12 exercícios explicados passo a passo e um plano de 4 semanas.',1],
  ['8 rotinas curtas para os dias corridos, com vídeo de cada exercício.','8 rotinas curtas para os dias corridos, com 22 exercícios em vídeo.',1]]);
 // 5c. Queime page: 16 of the 21 exercises have a video
 edit('queime-e-tonifique/index.html',[['<li>Botão para ver o vídeo dos exercícios</li>','<li>Vídeo em 16 dos 21 exercícios</li>',2],
  ['com o tempo, uma dica e o botão para ver o vídeo.','com o tempo, uma dica e o botão para ver o vídeo ou a foto com o passo a passo.',1]]);

 // 5d. Sample pages of the e-books, as they are in the corrected PDFs (2026-12-31)
 for(const [f,to] of [['gluteos-pt-pg7','gluteos-em-casa/img/pg7'],['gluteos-es-pg7','gluteos-en-casa/img/pg7'],['queime-pt-pg7','queime-e-tonifique/img/pg7'],['queime-pt-pg9','queime-e-tonifique/img/pg9']]){if(!fs.existsSync(pub(to+'.webp')))throw new Error('final: no '+to);write(to+'.webp',await get(HERE+'paginas/'+f+'.webp'))}

 // 6. No page on sale may still point to the old account
 for(const p of ['index.html','gluteos-en-casa/index.html','quema-y-tonifica/index.html','fuerte-despues-de-los-40/index.html','reto-21-dias-sin-azucar/index.html','gluteos-em-casa/index.html','oferta-gluteos/index.html','oferta-quema/index.html'])
  for(const c of ['C108955254F','D108955267U','B109071852B','M109071908X','U109001758D','A108977706B'])if(read(p).includes(c))throw new Error('final: old checkout in '+p);

 // 7. E-books remade for beginners (2026-12-31): covers, sample pages and texts
 const CN='2026-12-31-cara-nova/';write('cara-nova.js',await get(CN+'cara-nova.js'));
 await require(require('path').resolve(pub('cara-nova.js')))({fs,pub,get:r=>get(CN+r)});fs.unlinkSync(pub('cara-nova.js'));
 // 8. Brazil: own pages for Forte depois dos 40 and Desafio 21 Dias sem Acucar (2027-01-01)
 const PP='2027-01-01-paginas-pt/';write('paginas-pt.js',await get(PP+'paginas-pt.js'));
 await require(require('path').resolve(pub('paginas-pt.js')))({fs,pub,get:r=>get(PP+r)});fs.unlinkSync(pub('paginas-pt.js'));
};
