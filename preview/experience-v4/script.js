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