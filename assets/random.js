(function(){
  var card=document.getElementById('randomCard');
  if(!card) return;
  fetch('catalog.json').then(function(r){return r.json();}).then(function(cat){
    var pool=[];
    cat.forEach(function(a){
      if(!a.images||!a.images.length) return;
      a.images.forEach(function(im){
        pool.push({img:im.thumb, slug:a.slug, title:a.title});
      });
    });
    if(!pool.length) return;
    var pick=pool[Math.floor(Math.random()*pool.length)];
    var url='spieltag/'+pick.slug+'/index.html';
    card.setAttribute('href',url);
    var img=document.getElementById('randomImg');
    img.src=pick.img;
    img.alt=pick.title;
    document.getElementById('randomCap').innerHTML='<span>Saison 6</span><br><span>'+pick.title.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>';
  }).catch(function(){});
})();
