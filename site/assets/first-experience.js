/* Local teaching interaction: fixed sample, no data access or network calls. */
(function(){
"use strict";
function decide(request){return request==="read"?{tone:"allowed",title:"LOCAL REVIEW ALLOWED",message:"You allowed reading the sample on this device. Nothing is sent anywhere."}:request==="send"?{tone:"blocked",title:"REQUEST BLOCKED",message:"Sending the sample is a different action. Permission to read it is not permission to send it."}:{tone:"neutral",title:"WAITING FOR YOUR CHOICE",message:"Choose a request and see what a limited permission rule allows."};}
const panel=document.getElementById("first-experience");
if(!panel)return;
const outcome=document.getElementById("first-outcome"),explain=document.getElementById("first-explain");
function show(request){const result=decide(request);panel.dataset.tone=result.tone;outcome.textContent=result.title;explain.textContent=result.message;}
panel.querySelectorAll("button[data-request]").forEach(button=>button.addEventListener("click",()=>show(button.dataset.request)));
})();