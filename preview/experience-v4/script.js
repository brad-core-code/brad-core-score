(function(){
const details={
d:{n:"CORE 01 / DETERMINISTIC AUTHORITY",t:"D-Core",d:"Deterministic frame owner and sole positive actuation / execution authority within the governed C11 runtime, under the Constitution of Autonomy.",note:"D-Core evaluates and authorizes within the defined execution boundary. Intelligence may propose; it cannot grant itself permission."},
m:{n:"CORE 02 / EVIDENCE & CRYPTOGRAPHY",t:"M-Core",d:"Sentinel cryptographic engine, evidence admission through Myrna, and WORM-ledger custody. M-Core does not actuate.",note:"Evidence custody and cryptographic integrity are distinct from authority to execute."},
g:{n:"CORE 03 / GOVERNANCE WATCHDOG",t:"G-Core",d:"Governance watchdog implementing the Emmy Axiom, deadman stall protection, and the forward/reverse Chaos Engine responsibilities.",note:"Critical signals must not be silently dismissed. G-Core does not own actuation authority."},
p:{n:"CORE 04 / BOUNDED INTELLIGENCE",t:"P-Core",d:"Elastic, advisory proposal capability. Worker scaling and intelligence generation remain bounded by the governed interfaces.",note:"P-Core proposes. It does not authorize or execute its own proposals."},
s:{n:"CORE 05 / SUPERVISORY VETO",t:"Sheriff OS / Aegis",d:"The fifth Penta-Core member, preserving supervisory, veto, and interlock authority within the primary architecture. Sheriff OS also handles Amy Infinity and authorizes warrant packets.",note:"Sheriff/Aegis is a core member—not an external clamp. Amy Infinity remains a separate out-of-band continuity blade."}
};
const buttons=[...document.querySelectorAll(".core-node")];
buttons.forEach(b=>b.addEventListener("click",()=>{
buttons.forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));});
const d=details[b.dataset.core];if(!d)return;
document.getElementById("core-number").textContent=d.n;
document.getElementById("core-title").textContent=d.t;
document.getElementById("core-description").textContent=d.d;
document.getElementById("core-note").textContent=d.note;
}));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.querySelector("span").textContent=open?"−":"＋";});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.querySelector("span").textContent="＋";}));}
})();
/* Living companion controls: browser speech + curated, non-generative site guide. */
(function(){
 const stage=document.getElementById("companion-stage");if(!stage)return;
 const units={merlin:document.querySelector('[data-character="merlin"]'),tess:document.querySelector('[data-character="tess"]')};
 const names={merlin:"Merlin",tess:"Tess"};let active="merlin",lastAnswer="Welcome. Ask me about the architecture, the mission, or what we're building.";
 const status=document.getElementById("companion-status"),bubble=document.getElementById("companion-bubble"),input=document.getElementById("companion-question");
 const synth=window.speechSynthesis;let recognition=null;
 const guide=[
  {keys:["penta","five core","sheriff","aegis","architecture","d-core","m-core","g-core","p-core"],answer:"INVAXIOM uses a five-member Penta-Core: D-Core, M-Core, G-Core, P-Core, and Sheriff OS or Aegis. D-Core owns deterministic execution authority. M-Core handles cryptography and evidence custody. G-Core is the governance watchdog. P-Core is advisory. Sheriff Aegis is the fifth core, with supervisory veto and interlock responsibilities."},
  {keys:["amy","infinity","continuity","blade"],answer:"Amy Infinity is a separate out-of-band continuity blade, not a sixth member of the primary Penta-Core. Sheriff OS is Amy's handler and warrant-packet authorizer. M-Core retains evidence custody."},
  {keys:["tess"],answer:"Tess is the operating-system embodiment, with her own D-Core and evolving P-Core. She is not a robot controlled by an external INVAXIOM D-Core."},
  {keys:["guardian","pilot","commercial","price","beta"],answer:"Guardian version 1.4.2 is the current Windows 10 and 11 x64 private-beta baseline. The Engineering Team Pilot is fifteen seats for thirty days at fifteen hundred dollars, with founder onboarding. Android is not included."},
  {keys:["mission","purpose","emmy","promise"],answer:"The mission is to protect human life and preserve human authority. Our doctrine is: Intelligence proposes. Architecture authorizes. The Constitution governs."},
  {keys:["test","evidence","verified","validation","hardware"],answer:"We distinguish implemented software, tested behavior, independent verification, and physical hardware validation. A software test or simulation is not proof of physical validation."},
  {keys:["what is","invaxiom","platform","company"],answer:"INVAXIOM is a human-centered operating architecture for governed intelligent systems. It separates intelligence proposing actions from the architecture that authorizes them, under human-defined constitutional rules."}
 ];
 function answerFor(q){const s=q.toLowerCase();const hit=guide.find(item=>item.keys.some(k=>s.includes(k)));return hit?hit.answer:"I can guide you through the published INVAXIOM overview in this preview. Try asking about the Penta-Core, Amy Infinity, Tess, Guardian, our mission, or the evidence boundaries. A live AI knowledge service is not connected yet."}
 function setStatus(s){status.textContent=names[active].toUpperCase()+" · "+s}
 function speak(text){if(!synth){setStatus("TEXT MODE · SPEECH UNAVAILABLE");return}synth.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=.96;u.pitch=active==="tess"?1.08:.94;u.onstart=()=>{units[active].classList.add("is-speaking");setStatus("SPEAKING")};u.onend=()=>{units[active].classList.remove("is-speaking");setStatus("READY")};u.onerror=()=>{units[active].classList.remove("is-speaking");setStatus("SPEECH UNAVAILABLE")};synth.speak(u)}
 function respond(q){if(!q.trim())return;lastAnswer=answerFor(q);bubble.textContent=lastAnswer;units[active].classList.add("is-speaking");window.setTimeout(()=>units[active].classList.remove("is-speaking"),1100);speak(lastAnswer)}
 document.querySelectorAll("[data-select]").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.select;document.querySelectorAll("[data-select]").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});Object.keys(units).forEach(k=>units[k].classList.toggle("is-selected",k===active));setStatus("HERE · PREVIEW MODE");bubble.textContent=active==="merlin"?"I'm Merlin. Ask me about the architecture, the design, or the engineering behind INVAXIOM.":"I'm Tess. Ask me about the operating system, its mission, or how its parts work together.";if(synth)synth.cancel()}));
 document.querySelectorAll("[data-wings]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.wings,portrait=units[k].querySelector(".companion-portrait");const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));b.textContent="WINGS: "+(on?"ON":"OFF");portrait.classList.toggle("wings-off",!on);portrait.classList.toggle("wings-on",on)}));
 document.getElementById("companion-form").addEventListener("submit",e=>{e.preventDefault();respond(input.value);input.value=""});
 document.getElementById("companion-approach").addEventListener("click",()=>{units[active].classList.toggle("is-approaching");setStatus(units[active].classList.contains("is-approaching")?"APPROACHED":"AT YOUR STATION")});
 document.getElementById("companion-speak").addEventListener("click",()=>speak(lastAnswer));
 document.getElementById("companion-mic").addEventListener("click",()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){bubble.textContent="Voice input is not supported in this browser. You can type your question instead.";setStatus("VOICE INPUT UNAVAILABLE");return}if(recognition){recognition.stop();recognition=null;return}recognition=new SR();recognition.lang="en-US";recognition.interimResults=false;recognition.maxAlternatives=1;recognition.onstart=()=>{units[active].classList.add("is-listening");setStatus("LISTENING · SPEAK NOW")};recognition.onresult=e=>{input.value=e.results[0][0].transcript;respond(input.value);input.value=""};recognition.onerror=e=>{bubble.textContent="I couldn't hear that clearly ("+e.error+"). Try again or type your question.";setStatus("VOICE INPUT ISSUE")};recognition.onend=()=>{units[active].classList.remove("is-listening");recognition=null;if(status.textContent.includes("LISTENING"))setStatus("READY")};recognition.start()});
 units.merlin.classList.add("is-selected");setStatus("HERE · PREVIEW MODE");
})();
