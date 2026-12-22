import {catalog} from './media-catalog.js?v=watch01';
import {playable,embedURL} from './media-player.js?v=final04';
const dialog=document.getElementById('cinema'),player=document.getElementById('cinemaPlayer');
let opener;
function clearPlayer(){player.querySelectorAll('video,audio').forEach(m=>{m.pause();m.removeAttribute('src');m.load()});player.replaceChildren()}
function openMedia(id,trigger){
  const item=catalog.find(item=>item.id===id);if(!playable(item))return;
  document.querySelectorAll('video,audio').forEach(m=>m.pause());
  clearPlayer();opener=trigger;player.classList.toggle('is-reel',item.format==='reel');
  document.getElementById('cinemaTitle').textContent=item.title;
  document.getElementById('cinemaNote').textContent=item.note;
  if(item.kind==='local'){
    const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.src=item.src;video.poster=item.poster;video.setAttribute('aria-label',item.title);player.append(video);
    video.addEventListener('error',()=>{document.getElementById('cinemaNote').textContent='This video could not load. Please close and try again; the direct title-sequence link is also available.'});
  }else{
    const iframe=document.createElement('iframe');iframe.src=embedURL(item.url);iframe.title=item.title;iframe.allow='encrypted-media; fullscreen; picture-in-picture';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';player.append(iframe);
    const link=document.createElement('a');link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open on YouTube ↗';link.className='text-link';player.append(link);
  }
  document.body.classList.add('cinema-open');dialog.showModal();document.getElementById('closeCinema').focus();
}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-media]');if(!trigger)return;if(trigger.matches('a')){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault()}openMedia(trigger.dataset.media,trigger)});
document.getElementById('closeCinema').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{clearPlayer();document.body.classList.remove('cinema-open');opener?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.addEventListener('play',e=>{if(dialog.open&&!dialog.contains(e.target))dialog.close()},true);
function watchCard(item){
  const card=document.createElement('article');card.className='watch-card';
  const cover=document.createElement('a');cover.className='watch-cover';cover.href=item.url;cover.target='_blank';cover.rel='noopener noreferrer';cover.dataset.media=item.id;cover.setAttribute('aria-label',`Play ${item.title}, ${item.meta}`);
  const img=document.createElement('img');img.src=item.poster;img.alt='';img.loading='lazy';img.decoding='async';
  const disc=document.createElement('span');disc.className='watch-play';disc.setAttribute('aria-hidden','true');disc.textContent='▶';
  cover.append(img,disc);
  const copy=document.createElement('div');copy.className='watch-copy';
  const title=document.createElement('h4');title.textContent=item.title;
  const meta=document.createElement('p');meta.textContent=item.meta;
  const link=document.createElement('a');link.className='text-link';link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Watch on YouTube ↗';link.setAttribute('aria-label',`Watch ${item.title} on YouTube, ${item.meta}`);
  copy.append(title,meta,link);card.append(cover,copy);return card;
}
for(const [format,id] of [['video','watchVideos'],['reel','watchReels']]){
  const list=document.getElementById(id),items=catalog.filter(item=>item.format===format&&playable(item));
  list.append(...items.map(watchCard));list.parentElement.hidden=items.length===0;
}
