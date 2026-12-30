// O navegador e a geração local dos artigos usam o mesmo conteúdo.
const journal = (() => {
 const images = typeof module === 'undefined' ? fotos : require('./fotos.js')
 const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const categories = en => en ? ['News','Projects','Behind the scenes'] : ['Notícias','Trabalhos','Bastidores']
 const url = id => 'blog-' + encodeURIComponent(id) + '.html'
 const custom = p => /^data:image\/(jpeg|png|webp);base64,/.test(p.cover)
 const cover = p => custom(p) ? escape(p.cover) : 'site/' + Number(p.image) + '.jpg'
 const title = (p,en) => en && p.en || p.title
 const language = (en,translation) => en && !translation ? ' lang="pt-BR"' : ''
 function card(p,en,href=url(p.id)){
  return '<a class="post" data-post="'+escape(p.id)+'" href="'+escape(href)+'">'+
   '<span class="frame"><img loading="lazy" src="'+cover(p)+'" alt=""></span>'+
   '<small>'+categories(en)[p.type]+(p.date?'<br>'+escape(p.date):'')+'</small>'+
   '<span'+language(en,p.en)+'>'+escape(title(p,en))+'</span></a>'
 }
 function article(p,en){
  const alt = id => escape(images[id]?.[+en] || title(p,en))
  const caption = custom(p) ? escape((en && p.altEn) || p.alt || title(p,en)) : alt(p.image)
  const video = Number(p.video)
  return '<a class="backblog go-back" href="blog.html">'+(en?'Back to blog':'Voltar ao blog')+'</a>'+
   '<article><small>'+categories(en)[p.type]+' / Patrick Araújo</small>'+
   '<h1'+language(en,p.en)+'>'+escape(title(p,en))+'</h1>'+
   '<img src="'+cover(p)+'" alt="'+caption+'">'+
   '<p'+language(en,p.english)+'>'+escape(en && p.english || p.body)+'</p>'+
   (p.extra?'<img src="site/'+Number(p.extra)+'.jpg" alt="'+alt(p.extra)+'">':'')+
   (video?'<video controls playsinline preload="none" aria-label="'+escape(title(p,en))+'" poster="site/'+video+'.jpg" style="width:100%" src="site/'+video+'.mp4"></video>':'')+'</article>'
 }
 return {categories,url,title,card,article}
})()
if (typeof module !== 'undefined') module.exports = journal
