import{a as h,i as a,S as P}from"./assets/vendor-BPYGh_14.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&c(n)}).observe(document,{childList:!0,subtree:!0});function o(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function c(e){if(e.ep)return;e.ep=!0;const s=o(e);fetch(e.href,s)}})();h.defaults.baseURL="https://pixabay.com/api/";const E="43800208-301c21487611dae4b6f535cf2",g=15,y=async(r,t)=>{const{data:o}=await h.get("",{params:{key:E,q:r,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:g,page:t}});return o},L=document.querySelector(".loader"),q=document.querySelector(".gallery"),u=document.querySelector(".load-more-btn"),b=r=>r.map(({largeImageURL:t,webformatURL:o,tags:c,likes:e,views:s,comments:n,downloads:S})=>`<li class="gallery-item">
      <a href="${t}">
      <div class="image-wrapper">
      <img class="gallery-item-photo" src="${o}" alt="${c}">
      </div>
      </a>
      <div class="stats">
      <span class="stats-item">
      <p>Likes</p>
      <p>${e}</p>
      </span>
      <span class="stats-item">
      <p>Views</p>
      <p>${s}</p>
      </span>
      <span class="stats-item">
      <p>Comments</p>
      <p>${n}</p>
      </span>
      <span class="stats-item">
      <p>Downloads</p>
      <p>${S}</p>
      </span>
      </div>
    </li>`).join(""),M=()=>{q.innerHTML=""},O=()=>{L.classList.remove("is-hidden")},R=()=>{L.classList.add("is-hidden")},B=()=>{u.classList.remove("is-hidden")},v=()=>{u.classList.add("is-hidden")},m=document.querySelector(".gallery"),w=document.querySelector(".search-form"),f=w.querySelector('button[type="submit"]');let l,d,i,p;const $=async r=>{if(r.preventDefault(),M(),v(),l=r.target.elements.searchText.value.trim(),i=1,!l){a.warning({message:"Please enter a search term!",position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3});return}f.disabled=!0,O();try{const{totalHits:t,hits:o}=await y(l,i);if(p=Math.ceil(t/g),!o.length){a.warning({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3});return}m.insertAdjacentHTML("beforeend",b(o)),i<p&&B(),a.success({message:"Successfully found images!",position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3}),d||(d=new P(".gallery a",{captionsData:"alt",captionsDelay:250}))}catch(t){a.error({message:t.message,position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3})}finally{f.disabled=!1,R()}},x=()=>{const t=m.querySelector("li.gallery-item:last-child").getBoundingClientRect().bottom;window.scrollBy({top:t,behavior:"smooth"})},I=async()=>{i+=1;try{O();const{hits:r}=await y(l,i);m.insertAdjacentHTML("beforeend",b(r)),d&&d.refresh(),x(),i===p&&(v(),u.removeEventListener("click",I),a.warning({message:"We're sorry, but you've reached the end of search results.",position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3}))}catch(r){a.error({message:r.message,position:"topRight",transitionIn:"fadeInLeft",transitionOut:"fadeOutRight",timeout:3e3})}finally{R()}};w.addEventListener("submit",$);u.addEventListener("click",I);
//# sourceMappingURL=index.js.map
