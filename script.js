"use strict";
const langButton=document.querySelector("#lang");
let language="en";
try{if(localStorage.getItem("rc231-language")==="uk")language="uk"}catch(_){}
function applyLanguage(){document.documentElement.lang=language;document.querySelectorAll("[data-en][data-uk]").forEach(el=>el.textContent=el.dataset[language]);langButton.textContent=language==="en"?"UA":"EN";langButton.lang=language==="en"?"uk":"en";langButton.setAttribute("aria-label",language==="en"?"Перемкнути на українську":"Switch to English")}
langButton.addEventListener("click",()=>{language=language==="en"?"uk":"en";try{localStorage.setItem("rc231-language",language)}catch(_){}applyLanguage()});applyLanguage();
const tabs=[...document.querySelectorAll(".tabs button")], image=document.querySelector("#previewImage");
function selectTab(tab){tabs.forEach(t=>{t.setAttribute("aria-selected",String(t===tab));t.tabIndex=t===tab?0:-1});image.src="assets/"+tab.dataset.img;image.alt=tab.dataset.alt}
tabs.forEach((tab,i)=>{tab.addEventListener("click",()=>selectTab(tab));tab.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight"||ev.key==="ArrowLeft"){ev.preventDefault();const next=tabs[(i+(ev.key==="ArrowRight"?1:tabs.length-1))%tabs.length];selectTab(next);next.focus()}})});
selectTab(tabs[0]);
