(function(){
  'use strict';
  var params = new URLSearchParams(location.search);
  var lang = (params.get('lang') || document.documentElement.lang || 'pl').toLowerCase();
  if (!['pl','en','de'].includes(lang)) lang = 'pl';
  function routeSlug(slug){var s=String(slug||'').toLowerCase().replace(/ł/g,'l');try{s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}catch(e){}return s.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').replace(/-+/g,'-')}
  var currentRoute = decodeURIComponent(location.pathname.split('/').filter(Boolean).pop() || 'basen');
  function t(obj,key){var k=key+(lang==='en'?'_en':lang==='de'?'_de':'');return obj[k]||obj[key]||''}
  function floorLabel(f){var all={pl:{parter:'Parter',pietro:'Piętro',poddasze:'Poddasze'},en:{parter:'Ground floor',pietro:'First floor',poddasze:'Attic'},de:{parter:'Erdgeschoss',pietro:'Obergeschoss',poddasze:'Dachgeschoss'}};return (all[lang]||all.pl)[f]||f||''}
  function asset(p){if(!p)return '';if(/^(https?:|data:|blob:)/i.test(p))return p;return p.charAt(0)==='/'?p:'/'+p.replace(/^\.\//,'')}
  function escape(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function unique(list){var out=[];list.forEach(function(p){if(p&&out.indexOf(p)===-1)out.push(p)});return out}
  var T={
    pl:{kicker:'POMIESZCZENIE / GALERIA SZCZEGÓŁOWA',photos:'zdjęć',photo:'Zdjęcie',empty:'Galeria zostanie uzupełniona kolejnymi fotografiami.',closeups:'Detale i zbliżenia',houseGallery:'DODATKOWE ZDJĘCIA DOMU',houseTitle:'Górna 22A',back:'Dom',plans:'Rzuty',location:'Lokalizacja',potential:'Potencjał',contact:'Kontakt',disclaimer:'Prezentacja nieruchomości · Informacje i fotografie pomieszczenia można uzupełniać w bibliotece zdjęć.'},
    en:{kicker:'ROOM / DETAILED GALLERY',photos:'photos',photo:'Photo',empty:'More photos will be added to this gallery.',closeups:'Details and close-ups',houseGallery:'ADDITIONAL HOUSE PHOTOS',houseTitle:'Górna 22A',back:'Property',plans:'Floor plans',location:'Location',potential:'Potential',contact:'Contact',disclaimer:'Property presentation · Room information and photographs can be updated in the photo library.'},
    de:{kicker:'RAUM / DETAILGALERIE',photos:'Fotos',photo:'Foto',empty:'Weitere Fotos werden dieser Galerie hinzugefügt.',closeups:'Details und Nahaufnahmen',houseGallery:'WEITERE FOTOS DES HAUSES',houseTitle:'Górna 22A',back:'Immobilie',plans:'Grundrisse',location:'Lage',potential:'Potenzial',contact:'Kontakt',disclaimer:'Immobilienpräsentation · Raumdaten und Fotos können in der Fotobibliothek aktualisiert werden.'}
  }[lang];
  function addGrid(gallery, paths, photoList, title, startNumber, onPhotoError){
    if(!paths.length)return;
    var grid=document.createElement('div');grid.className='cms-room-gallery__grid';
    paths.forEach(function(path,i){
      var index=photoList.indexOf(path);
      if(index<0)return;
      var number=index+1;
      var b=document.createElement('button');b.type='button';b.className='cms-room-gallery__item';
      b.setAttribute('data-cms-photo-index',String(index));
      b.setAttribute('data-cms-photo-src',path);
      b.setAttribute('aria-label',T.photo+' '+number);
      var image=document.createElement('img');
      image.src=path;image.alt=title+' — '+number;image.loading='lazy';image.decoding='async';
      image.addEventListener('error',function(){if(onPhotoError)onPhotoError(path,b);},{once:true});
      var label=document.createElement('span');
      label.textContent=String(number).padStart(2,'0')+' / '+String(photoList.length).padStart(2,'0');
      b.append(image,label);
      grid.appendChild(b);
    });
    if(grid.children.length)gallery.appendChild(grid);
  }
  function init(){
    var container=document.querySelector('.framer-u05v26');
    var titleEl=document.querySelector('.framer-8r6alk h1');
    var kickerEl=document.querySelector('.framer-1xgx2d6 p');
    var descEl=document.querySelector('.framer-1mh0fzy p');
    if(!container)return;
    var normalizedRoute=routeSlug(currentRoute);
    fetch('/data/rooms.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(rooms){
      var room=rooms.find(function(x){return routeSlug(x.slug)===normalizedRoute && x.visible!==false});
      if(!room){container.innerHTML='<div class="cms-room-error">'+escape(lang==='en'?'Room not found in the photo library.':lang==='de'?'Dieser Raum wurde in der Fotobibliothek nicht gefunden.':'Nie znaleziono tego pomieszczenia w bibliotece zdjęć.')+'</div>';return;}
      document.documentElement.lang=lang;
      var title=t(room,'title')||room.slug;
      var description=t(room,'description')||'';
      document.title=title+' | Górna 22A, Szklarska Poręba';
      if(titleEl)titleEl.textContent=title;
      if(kickerEl)kickerEl.textContent=floorLabel(room.floor).toLocaleUpperCase(lang==='pl'?'pl-PL':lang==='de'?'de-DE':'en-US')+' · '+T.kicker;
      if(descEl)descEl.textContent=description;

      var cover=asset(room.cover||'');
      var normalPhotos=unique((Array.isArray(room.gallery)?room.gallery:[]).map(asset).filter(Boolean));
      var closeupPhotos=unique((Array.isArray(room.closeup_gallery)?room.closeup_gallery:[]).map(asset).filter(Boolean));
      if(!cover&&normalPhotos.length){cover=normalPhotos[0];}
      var photoList=unique([cover].concat(normalPhotos,closeupPhotos).filter(Boolean));
      var gallery=document.createElement('div');gallery.className='cms-room-gallery';
      var toolbar=document.createElement('div');toolbar.className='cms-room-gallery__toolbar';
      toolbar.innerHTML='<span>'+escape(T.kicker)+'</span><span>'+photoList.length+' '+escape(T.photos)+'</span>';
      gallery.appendChild(toolbar);
      function updatePhotoIndices(){
        Array.prototype.forEach.call(gallery.querySelectorAll('[data-cms-photo-src]'),function(button){
          var src=button.getAttribute('data-cms-photo-src');
          var nextIndex=photoList.indexOf(src);
          button.setAttribute('data-cms-photo-index',String(nextIndex));
          var number=nextIndex+1;
          button.setAttribute('aria-label',T.photo+' '+number);
          var label=button.querySelector('span');
          if(label && button.classList.contains('cms-room-gallery__item')) {
            label.textContent=String(number).padStart(2,'0')+' / '+String(photoList.length).padStart(2,'0');
          }
        });
        var count=toolbar.querySelector('span:last-child');
        if(count)count.textContent=photoList.length+' '+T.photos;
        if(!photoList.length && !gallery.querySelector('.cms-room-gallery__empty')){
          var empty=document.createElement('div');empty.className='cms-room-gallery__empty';empty.textContent=T.empty;gallery.appendChild(empty);
        }
      }
      function removeBrokenPhoto(path,button){
        var index=photoList.indexOf(path);
        if(index!==-1)photoList.splice(index,1);
        if(button)button.remove();
        updatePhotoIndices();
      }
      if(cover){
        var featured=document.createElement('button');featured.type='button';featured.className='cms-room-gallery__featured';
        featured.setAttribute('data-cms-photo-index',String(photoList.indexOf(cover)));
        featured.setAttribute('data-cms-photo-src',cover);
        featured.setAttribute('aria-label',T.photo+' 1');
        var featuredImage=document.createElement('img');featuredImage.src=cover;featuredImage.alt=title;featuredImage.loading='eager';featuredImage.decoding='async';
        featuredImage.addEventListener('error',function(){removeBrokenPhoto(cover,featured);},{once:true});
        var featuredLabel=document.createElement('span');featuredLabel.className='cms-room-gallery__featured-label';
        featuredLabel.textContent='01 / '+title;
        featured.append(featuredImage,featuredLabel);
        gallery.appendChild(featured);
      }
      var mainOthers=normalPhotos.filter(function(p){return p!==cover;});
      // Keep one continuous gallery: regular photos first, then close-ups.
      // The cover remains the featured first image and is never duplicated in the grid.
      var allOthers=unique(mainOthers.concat(closeupPhotos)).filter(function(p){return p!==cover;});
      addGrid(gallery,allOthers,photoList,title,2,removeBrokenPhoto);
      if(!photoList.length){
        var empty=document.createElement('div');empty.className='cms-room-gallery__empty';empty.textContent=T.empty;gallery.appendChild(empty);
      }
      container.innerHTML='';container.appendChild(gallery);

      // Localized navigation back to the homepage sections.
      var nav=[['.framer-2c9i21 a','',T.back],['.framer-1e43qci a','/#plans',T.plans],['.framer-rqvmn1 a','/#location',T.location],['.framer-15213yg a','/#potencjal',T.potential],['.framer-1i0cpt3 a','/#contact',T.contact]];
      nav.forEach(function(n){var a=document.querySelector(n[0]);if(a){a.href=n[1]||'/';a.textContent=n[2];}});
      var brand=document.querySelector('.framer-a44mph a');if(brand)brand.href='/';
      var disclaimer=document.querySelector('.framer-xrqur4 p');if(disclaimer)disclaimer.textContent=T.disclaimer;

      // One lightbox for the full gallery, including detail close-ups.
      var lb=document.createElement('div');lb.className='cms-room-lightbox';lb.setAttribute('aria-hidden','true');
      lb.innerHTML='<button type="button" class="cms-room-lightbox__btn cms-room-lightbox__close" aria-label="Close">×</button><button type="button" class="cms-room-lightbox__btn cms-room-lightbox__prev" aria-label="Previous">‹</button><img class="cms-room-lightbox__image" alt=""><button type="button" class="cms-room-lightbox__btn cms-room-lightbox__next" aria-label="Next">›</button><span class="cms-room-lightbox__counter"></span>';
      document.body.appendChild(lb);var lbImg=lb.querySelector('img'),counter=lb.querySelector('.cms-room-lightbox__counter'),index=0,activePhotoList=photoList;
      function render(){if(!activePhotoList.length)return;index=(index+activePhotoList.length)%activePhotoList.length;lbImg.src=asset(activePhotoList[index]);lbImg.alt=title+' — '+(index+1);counter.textContent=(index+1)+' / '+activePhotoList.length;}
      function open(i,list){activePhotoList=list||photoList;if(!activePhotoList.length)return;index=i;render();lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
      function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');lbImg.removeAttribute('src');document.body.style.overflow='';}
      container.querySelectorAll('[data-cms-photo-index]').forEach(function(btn){btn.addEventListener('click',function(){open(Number(btn.getAttribute('data-cms-photo-index'))||0,photoList);});});
      lb.querySelector('.cms-room-lightbox__close').addEventListener('click',close);
      lb.querySelector('.cms-room-lightbox__prev').addEventListener('click',function(){index--;render();});
      lb.querySelector('.cms-room-lightbox__next').addEventListener('click',function(){index++;render();});
      lb.addEventListener('click',function(e){if(e.target===lb)close();});
      document.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'){index--;render();}if(e.key==='ArrowRight'){index++;render();}});
    }).catch(function(err){console.error('[Room gallery]',err);container.innerHTML='<div class="cms-room-error">'+escape(T.empty)+'</div>';});
  }
  if(document.readyState==='complete'){setTimeout(init,40);}else{window.addEventListener('load',function(){setTimeout(init,40);},{once:true});}
})();
