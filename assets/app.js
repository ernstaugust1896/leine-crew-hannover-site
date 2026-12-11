(function(){
  var body=document.body;
  var nav=document.getElementById('sidenav');
  var btn=document.getElementById('archivBtn');
  var backdrop=document.getElementById('backdrop');
  var menu=document.querySelector('.menu-btn');

  function setDrawer(open){
    body.classList.toggle('archiv-open',open);
    if(nav)nav.setAttribute('aria-hidden',open?'false':'true');
    if(btn)btn.setAttribute('aria-expanded',open?'true':'false');
  }
  function toggle(){setDrawer(!body.classList.contains('archiv-open'));}

  if(btn)btn.addEventListener('click',toggle);
  if(menu)menu.addEventListener('click',toggle);
  if(backdrop)backdrop.addEventListener('click',function(){setDrawer(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setDrawer(false);});

  /* gallery lightbox */
  var lb=document.getElementById('lightbox');
  if(!lb)return;
  var img=lb.querySelector('.lb-img'),counter=lb.querySelector('.counter');
  var items=[],idx=0;
  function show(i){
    idx=(i+items.length)%items.length;
    var el=items[idx];
    img.src=el.getAttribute('href');
    counter.textContent=(idx+1)+' / '+items.length;
    lb.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function close(){lb.classList.remove('open');document.body.style.overflow='';img.src='';}
  document.querySelectorAll('.gallery .shot').forEach(function(a){
    items.push(a);
    a.addEventListener('click',function(e){e.preventDefault();show(items.indexOf(a));});
  });
  lb.querySelector('.close').addEventListener('click',close);
  lb.querySelector('.prev').addEventListener('click',function(e){e.stopPropagation();show(idx-1);});
  lb.querySelector('.next').addEventListener('click',function(e){e.stopPropagation();show(idx+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')show(idx-1);
    else if(e.key==='ArrowRight')show(idx+1);
  });
})();
