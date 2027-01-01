// paginas-pt.js (2027-01-01): sales pages in Portuguese for "Forte depois dos 40" and "Desafio 21 Dias sem Açúcar", and the two cards of
// /produtos/ now lead to them instead of going straight to the checkout. Called at the end of 2026-12-30-final/final.js.
module.exports=async({fs,get,pub})=>{
 const write=(r,b)=>{fs.mkdirSync(require('path').dirname(pub(r)),{recursive:true});fs.writeFileSync(pub(r),b)};
 const L={'forte-depois-dos-40':'antes capa depois escada ex-cadeira ex-garrafas ex-passo ex-ponte ex-remada ex-sacolas ex-sofa fim hero pg-calendario pg-ficha pg-primeiro pg-treino treino-a treino-b treino-c',
  'desafio-21-dias-sem-acucar':'antes capa depois fim hero pg-calendario pg-dia pg-receita pg-rotulo rec-agua rec-chia rec-frango rec-maca rec-molho rec-ovos rec-picole semana1 semana2 semana3 vontade'};
 for(const d in L){const F=['index.html','estilo.css','img/selo.png',...L[d].split(' ').map(n=>'img/'+n+'.webp')];
  await Promise.all(F.map(async f=>write(d+'/'+f,await get(d+'/'+f))));
  const h=fs.readFileSync(pub(d+'/index.html'),'utf8');for(const [,u] of h.matchAll(/"(img\/[^"]+)"/g))if(!fs.existsSync(pub(d+'/'+u)))throw new Error('paginas-pt: '+d+' misses '+u);console.log('paginas-pt: '+d)}
 const P='produtos/index.html';let h=fs.readFileSync(pub(P),'utf8');
 for(const [k,d,t] of [['forte40','forte-depois-dos-40','Conhecer o plano'],['desafio21','desafio-21-dias-sem-acucar','Conhecer o desafio']]){
  const a='<a class="btn small" data-p="'+k+'" href="#">Quero este</a>';if(h.split(a).length!==2)throw new Error('paginas-pt: card '+k);h=h.replace(a,'<a class="btn small" href="/'+d+'/">'+t+'</a>')}
 write(P,h);
};
