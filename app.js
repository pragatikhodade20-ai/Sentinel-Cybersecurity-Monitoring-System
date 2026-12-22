const events = [
 {time:"13:24:08",event:"Repeated sign-in failures",source:"192.0.2.18",severity:"High",status:"Open"},
 {time:"13:21:42",event:"New device sign-in",source:"198.51.100.7",severity:"Medium",status:"Open"},
 {time:"13:18:11",event:"Unusual access time",source:"203.0.113.24",severity:"Medium",status:"Open"},
 {time:"13:10:36",event:"Password policy check",source:"Local demo",severity:"Low",status:"Reviewed"}
];
const rows=document.getElementById("eventRows");
let currentFilter="all";
function render(){
 rows.innerHTML="";
 events.filter(e=>currentFilter==="all"||e.severity===currentFilter).forEach((e,index)=>{
  const tr=document.createElement("tr");
  tr.innerHTML=`<td>${e.time}</td><td>${e.event}</td><td>${e.source}</td><td><span class="severity ${e.severity}">${e.severity}</span></td><td><span class="state ${e.status==="Reviewed"?"reviewed":""}">${e.status}</span></td><td><button class="action" data-index="${index}">${e.status==="Reviewed"?"View":"Mark reviewed"}</button></td>`;
  rows.appendChild(tr);
 });
 document.getElementById("totalEvents").textContent=128+events.length-4;
 document.getElementById("openAlerts").textContent=events.filter(e=>e.status==="Open").length;
 document.getElementById("highCount").textContent=events.filter(e=>e.severity==="High").length;
 document.getElementById("mediumCount").textContent=events.filter(e=>e.severity==="Medium").length;
 document.getElementById("lowCount").textContent=events.filter(e=>e.severity==="Low").length;
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");currentFilter=btn.dataset.filter;render();
}));
rows.addEventListener("click",e=>{
 if(e.target.matches("button[data-index]")){events[Number(e.target.dataset.index)].status="Reviewed";render();}
});
document.getElementById("simulateBtn").addEventListener("click",()=>{
 const samples=[
  ["New administrator login detected","Local demo","High"],
  ["Multiple access requests in short period","Local demo","Medium"],
  ["Device security update recorded","Local demo","Low"],
  ["Access outside usual schedule","Local demo","Medium"]
 ];
 const s=samples[Math.floor(Math.random()*samples.length)];
 events.unshift({time:new Date().toLocaleTimeString("en-GB"),event:s[0],source:s[1],severity:s[2],status:"Open"});
 render();
});
function tick(){document.getElementById("clock").textContent=new Date().toLocaleTimeString("en-GB");}
tick();setInterval(tick,1000);render();
