const MODULES = [
  {id:"burrow",name:"Burrow",category:"Combat",desc:"A positioning utility placeholder for supported game modes.",icon:"▰",enabled:false,settings:[{label:"Mode",type:"select",options:["Normal","Legit"]}]},
  {id:"anchor-aura",name:"AnchorAura",category:"Combat",desc:"Anchor-related combat module placeholder. Runtime integration is not included in this preview.",icon:"◈",enabled:false,settings:[{label:"Range",type:"range",min:1,max:6,value:4}]},
  {id:"hit-select",name:"HitSelect",category:"Combat",desc:"Combat timing module placeholder.",icon:"⌖",enabled:false,settings:[{label:"Only while holding attack",type:"check",value:true}]},
  {id:"hit-flick",name:"HitFlick",category:"Combat",desc:"View adjustment module placeholder.",icon:"➤",enabled:false,settings:[{label:"Strength",type:"range",min:1,max:10,value:5}]},
  {id:"auto-clicker",name:"AutoClicker",category:"Combat",desc:"Click-rate module placeholder. This toggle does not generate clicks.",icon:"⌁",enabled:false,settings:[{label:"CPS",type:"range",min:1,max:20,value:10},{label:"Randomize",type:"check",value:false}]},
  {id:"surround",name:"Surround",category:"Combat",desc:"A defensive block-placement module placeholder.",icon:"▣",enabled:false,settings:[{label:"Place delay",type:"range",min:0,max:10,value:2}]},
  {id:"auto-crystal",name:"AutoCrystal",category:"Combat",desc:"Automatically places and breaks end crystals. UI preview only; no game actions are connected.",icon:"✧",enabled:false,settings:[{label:"Place range",type:"range",min:1,max:6,value:4},{label:"Break range",type:"range",min:1,max:6,value:4},{label:"Pause while using item",type:"check",value:true}]},
  {id:"auto-totem",name:"AutoTotem",category:"Combat",desc:"Totem-management module placeholder. Inventory access is not connected in this preview.",icon:"♦",enabled:false,settings:[{label:"Health threshold",type:"range",min:1,max:20,value:10},{label:"Offhand priority",type:"check",value:true}]},
  {id:"stun-slam",name:"StunSlam",category:"Combat",desc:"Combo module placeholder.",icon:"✦",enabled:false,settings:[{label:"Delay",type:"range",min:0,max:5,value:1}]},
  {id:"criticals",name:"Criticals",category:"Combat",desc:"Attack timing module placeholder.",icon:"✧",enabled:false,settings:[{label:"Mode",type:"select",options:["Default","Packet"]}]},
  {id:"player-pearl",name:"PlayerPearl",category:"Combat",desc:"Pearl utility placeholder.",icon:"◉",enabled:false,settings:[{label:"Range",type:"range",min:1,max:8,value:5}]},
  {id:"fast-bow",name:"FastBow",category:"Combat",desc:"Bow utility placeholder.",icon:"➶",enabled:false,settings:[{label:"Mode",type:"select",options:["Default","Charge"]}]},
  {id:"kill-aura",name:"KillAura",category:"Combat",desc:"Targeting module placeholder; not connected to player actions.",icon:"◎",enabled:false,settings:[{label:"Range",type:"range",min:1,max:6,value:3},{label:"Target players",type:"check",value:true}]},
  {id:"hitbox",name:"Hitbox",category:"Combat",desc:"Hitbox visualization placeholder.",icon:"▢",enabled:false,settings:[{label:"Width",type:"range",min:1,max:5,value:2}]},
  {id:"crystal-macro",name:"CrystalMacro",category:"Combat",desc:"Crystal combo macro placeholder.",icon:"✧",enabled:false,settings:[{label:"Keybind",type:"text",value:"V"}]},
  {id:"triggerbot",name:"Triggerbot",category:"Combat",desc:"Crosshair-triggered attack placeholder; no attacks are performed.",icon:"⌖",enabled:false,settings:[{label:"Delay",type:"range",min:0,max:500,value:80}]},
  {id:"web-aura",name:"WebAura",category:"Combat",desc:"Web placement utility placeholder.",icon:"✳",enabled:false,settings:[{label:"Range",type:"range",min:1,max:6,value:4}]},
  {id:"auto-trap",name:"AutoTrap",category:"Combat",desc:"Defensive block-placement placeholder.",icon:"▦",enabled:false,settings:[{label:"Range",type:"range",min:1,max:6,value:4}]},

  {id:"esp",name:"ESP",category:"Visual",desc:"Entity outline visualization placeholder.",icon:"◉",enabled:false,settings:[{label:"Show players",type:"check",value:true},{label:"Show mobs",type:"check",value:false}]},
  {id:"tracers",name:"Tracers",category:"Visual",desc:"Line-to-entity visualization placeholder.",icon:"╱",enabled:false,settings:[{label:"Line width",type:"range",min:1,max:5,value:1}]},
  {id:"fullbright",name:"Fullbright",category:"Visual",desc:"Brightness option placeholder.",icon:"☼",enabled:false,settings:[{label:"Brightness",type:"range",min:1,max:10,value:10}]},
  {id:"nametags",name:"Nametags",category:"Visual",desc:"Player-name display placeholder.",icon:"▤",enabled:false,settings:[{label:"Scale",type:"range",min:50,max:150,value:100}]},
  {id:"zoom",name:"Zoom",category:"Visual",desc:"A configurable zoom control placeholder.",icon:"⌕",enabled:false,settings:[{label:"Zoom level",type:"range",min:2,max:10,value:4}]},

  {id:"sprint",name:"Sprint",category:"Movement",desc:"Sprint quality-of-life toggle placeholder.",icon:"➜",enabled:false,settings:[{label:"Toggle mode",type:"check",value:true}]},
  {id:"safewalk",name:"SafeWalk",category:"Movement",desc:"Movement assistance placeholder.",icon:"⌑",enabled:false,settings:[{label:"Edge sneak",type:"check",value:true}]},
  {id:"step",name:"Step",category:"Movement",desc:"Step-height option placeholder.",icon:"↟",enabled:false,settings:[{label:"Height",type:"range",min:1,max:3,value:1}]},

  {id:"auto-totem-player",name:"Totem HUD",category:"Player",desc:"Displays a placeholder for offhand and inventory status.",icon:"♦",enabled:false,settings:[{label:"Show offhand",type:"check",value:true}]},
  {id:"auto-armor",name:"AutoArmor",category:"Player",desc:"Armor-management module placeholder.",icon:"⬡",enabled:false,settings:[{label:"Durability threshold",type:"range",min:1,max:100,value:20}]},
  {id:"inventory",name:"Inventory Manager",category:"Player",desc:"Inventory organization placeholder.",icon:"▦",enabled:false,settings:[{label:"Auto-sort",type:"check",value:true}]},

  {id:"autogg",name:"AutoGG",category:"Misc",desc:"Chat convenience module placeholder.",icon:"✉",enabled:false,settings:[{label:"Message",type:"text",value:"gg"}]},
  {id:"chat-tweaks",name:"Chat Tweaks",category:"Misc",desc:"Chat display customization placeholder.",icon:"▤",enabled:false,settings:[{label:"Compact chat",type:"check",value:false}]},

  {id:"fps",name:"FPS",category:"HUD",desc:"FPS counter widget placeholder.",icon:"◷",enabled:true,settings:[{label:"Position",type:"select",options:["Top left","Top right","Bottom left","Bottom right"]}]},
  {id:"cps",name:"CPS",category:"HUD",desc:"Clicks-per-second widget placeholder.",icon:"⌁",enabled:false,settings:[{label:"Show left and right",type:"check",value:true}]},
  {id:"keystrokes",name:"Keystrokes",category:"HUD",desc:"WASD and mouse-key display placeholder.",icon:"⌨",enabled:true,settings:[{label:"Show mouse buttons",type:"check",value:true}]},
  {id:"coordinates",name:"Coordinates",category:"HUD",desc:"Position display placeholder.",icon:"⌖",enabled:false,settings:[{label:"Show direction",type:"check",value:true}]},
  {id:"ping",name:"Ping",category:"HUD",desc:"Network latency widget placeholder.",icon:"⌁",enabled:false,settings:[{label:"Show milliseconds",type:"check",value:true}]},
  {id:"armor-hud",name:"Armor HUD",category:"HUD",desc:"Armor durability widget placeholder.",icon:"⬡",enabled:false,settings:[{label:"Show durability",type:"check",value:true}]}
];

const CATEGORIES = ["Play","Combat","Visual","Movement","Player","Misc","HUD","Config","Cloud","ClickGUI"];
const LABELS = {
  Play:"Launch the Eaglercraft 26.2 browser client.",
  Combat:"Configure combat module preferences.",
  Visual:"Adjust visual and world-display modules.",
  Movement:"Movement quality-of-life options.",
  Player:"Player and inventory utilities.",
  Misc:"Extra client utilities.",
  HUD:"Choose the widgets shown in your HUD layout.",
  Config:"Manage local preview configurations.",
  Cloud:"Cloud features are not connected in this preview.",
  ClickGUI:"Customize the HighSix module menu."
};
const STORAGE_KEY="highsix-client-ui-v1";
const defaults=()=>({enabled:Object.fromEntries(MODULES.map(m=>[m.id,m.enabled])),settings:{},notice:true,accent:"#e43b4f",lastCategory:"Combat"});
let state;
try{state=Object.assign(defaults(),JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"));}catch{state=defaults();}
state.enabled=Object.assign(defaults().enabled,state.enabled||{});
let activeCategory=CATEGORIES.includes(state.lastCategory)?state.lastCategory:"Combat";
let toastTimer=null;
const $=s=>document.querySelector(s);
const save=()=>{state.lastCategory=activeCategory;localStorage.setItem(STORAGE_KEY,JSON.stringify(state));};
const toast=message=>{const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1900);};
const titleCase=s=>s==="ClickGUI"?"ClickGUI":s;
function renderTabs(){
  $("#categoryTabs").innerHTML="";
  CATEGORIES.forEach(name=>{const b=document.createElement("button");b.className="category"+(name===activeCategory?" active":"");b.textContent=titleCase(name);b.dataset.category=name;b.addEventListener("click",()=>selectCategory(name));$("#categoryTabs").append(b);});
}
function selectCategory(name){activeCategory=name;save();renderTabs();renderModules();}
function moduleEnabledCount(category){return MODULES.filter(m=>(!category||m.category===category)&&state.enabled[m.id]).length;}
function getVisibleModules(){
  const q=$("#searchInput").value.trim().toLowerCase();
  return MODULES.filter(m=>m.category===activeCategory&&(!q||m.name.toLowerCase().includes(q)||m.desc.toLowerCase().includes(q)));
}
function makeToggle(m){
  const b=document.createElement("button");b.className="toggle";b.type="button";b.setAttribute("role","switch");b.setAttribute("aria-label","Toggle "+m.name);b.setAttribute("aria-checked",String(!!state.enabled[m.id]));
  b.addEventListener("click",()=>{state.enabled[m.id]=!state.enabled[m.id];save();renderModules();toast(m.name+(state.enabled[m.id]?" enabled in preview":" disabled in preview"));});
  return b;
}
function makeCard(m){
  const card=document.createElement("article");card.className="module-card"+(state.enabled[m.id]?" enabled":"");
  const info=document.createElement("div");info.className="module-info";
  const row=document.createElement("div");row.className="module-title-row";
  const h=document.createElement("h2");h.className="module-title";h.textContent=m.name;
  const open=document.createElement("button");open.className="settings-trigger";open.type="button";open.textContent="▸";open.setAttribute("aria-label","Open "+m.name+" settings");open.addEventListener("click",()=>openSettings(m));
  row.append(h,open);
  const desc=document.createElement("p");desc.className="module-desc";desc.textContent=m.desc;
  info.append(row,desc);
  const right=document.createElement("div");right.className="module-right";right.append(makeToggle(m));
  card.append(info,right);return card;
}
function renderSpecial(){
  const panel=$("#specialPanel");
  if(activeCategory==="Config"){
    panel.innerHTML='<article class="special-card"><h2>Local configuration</h2><p>Save the current module selections and settings in this browser, or restore the defaults.</p><button class="primary-button" id="saveConfig">Save configuration</button> <button class="secondary-button" id="resetConfig">Reset</button></article><article class="special-card"><h2>Current profile</h2><p>HighSix · Local preview profile</p><p id="configSummary"></p></article>';
    $("#saveConfig").onclick=()=>{save();toast("Configuration saved locally");};
    $("#resetConfig").onclick=()=>{state=defaults();save();renderModules();toast("Preview reset");};
    $("#configSummary").textContent=moduleEnabledCount()+" enabled modules";
  }else if(activeCategory==="Cloud"){
    panel.innerHTML='<article class="special-card"><h2>Cloud sync</h2><p>Cloud sync is not connected. The preview stores preferences only in this browser.</p><button class="secondary-button" id="cloudInfo">Connection status</button></article>';
    $("#cloudInfo").onclick=()=>toast("Cloud connection is not configured");
  }else if(activeCategory==="ClickGUI"){
    panel.innerHTML='<article class="special-card"><h2>Menu appearance</h2><p>Choose the accent colour used by the HighSix module interface.</p><button class="secondary-button accent-choice" data-color="#e43b4f">Crimson red</button> <button class="secondary-button accent-choice" data-color="#b92035">Deep scarlet</button> <button class="secondary-button accent-choice" data-color="#ff7483">Ruby red</button></article><article class="special-card"><h2>Menu controls</h2><p>Use the search field to find modules. Use the arrow beside a module name to open its settings.</p><p>Changes in this prototype do not affect the game.</p></article>';
    document.querySelectorAll(".accent-choice").forEach(b=>b.onclick=()=>setAccent(b.dataset.color));
  }else panel.innerHTML="";
}
function renderModules(){
  const normal=["Combat","Visual","Movement","Player","Misc","HUD"].includes(activeCategory);
  const play=activeCategory==="Play";
  $("#categoryTitle").textContent=activeCategory;
  $("#categoryEyebrow").textContent=activeCategory.toUpperCase();
  $("#categoryDescription").textContent=LABELS[activeCategory]||"";
  $("#enabledCount").textContent=moduleEnabledCount(activeCategory);
  const grid=$("#moduleGrid");grid.innerHTML="";grid.hidden=!normal;
  $("#specialPanel").hidden=normal||play;
  $("#playPanel").hidden=!play;
  $("#contentHeading").hidden=play;
  if(play){return;}
  if(normal){
    const list=getVisibleModules();
    if(!list.length){const empty=document.createElement("div");empty.className="empty";empty.textContent="No modules match your search.";grid.append(empty);}
    else list.forEach(m=>grid.append(makeCard(m)));
  }else renderSpecial();
}
function setAccent(color){
  state.accent=color;
  document.documentElement.style.setProperty("--accent",color);
  const hex=color.replace("#","");
  const n=parseInt(hex,16);
  const r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  document.documentElement.style.setProperty("--accent-rgb",r+","+g+","+b);
  save();toast("Accent colour updated");
}
function openSettings(m){
  $("#dialogTitle").textContent=m.name;
  const body=$("#dialogBody");body.innerHTML="";
  const current=state.settings[m.id]||{};
  (m.settings||[]).forEach((s,index)=>{
    const row=document.createElement("label");row.className="setting-line";
    const text=document.createElement("span");text.textContent=s.label;
    let control;
    const key=String(index);
    if(s.type==="range"){
      control=document.createElement("input");control.type="range";control.min=s.min;control.max=s.max;control.value=current[key]??s.value;
      control.addEventListener("input",()=>{state.settings[m.id]=state.settings[m.id]||{};state.settings[m.id][key]=Number(control.value);save();});
    }else if(s.type==="check"){
      control=document.createElement("input");control.type="checkbox";control.checked=current[key]??s.value;
      control.addEventListener("change",()=>{state.settings[m.id]=state.settings[m.id]||{};state.settings[m.id][key]=control.checked;save();});
    }else if(s.type==="select"){
      control=document.createElement("select");control.className="secondary-button";
      s.options.forEach(option=>{const o=document.createElement("option");o.textContent=option;o.value=option;control.append(o);});
      control.value=current[key]??s.options[0];
      control.addEventListener("change",()=>{state.settings[m.id]=state.settings[m.id]||{};state.settings[m.id][key]=control.value;save();});
    }else{
      control=document.createElement("input");control.type="text";control.value=current[key]??s.value;control.className="secondary-button";
      control.addEventListener("change",()=>{state.settings[m.id]=state.settings[m.id]||{};state.settings[m.id][key]=control.value;save();});
    }
    row.append(text,control);body.append(row);
  });
  const note=document.createElement("p");note.className="setting-note";note.textContent="Prototype settings only — this module is not connected to the Eaglercraft runtime yet.";note.style.cssText="font-size:10px;color:#958a9e;margin:5px 0 0";
  body.append(note);
  $("#settingsDialog").showModal();
}
$("#searchInput").addEventListener("input",renderModules);
$("#dismissNotice").addEventListener("click",()=>{$("#previewNotice").hidden=true;state.notice=false;save();});
$("#doneSettings").addEventListener("click",()=>$("#settingsDialog").close());
$("#settingsDialog").addEventListener("click",e=>{if(e.target===$("#settingsDialog"))$("#settingsDialog").close();});
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}
  if(e.key==="Escape"&&$("#settingsDialog").open)$("#settingsDialog").close();
});
if(!state.notice)$("#previewNotice").hidden=true;
const DEFAULT_GAME_URL="https://eaglercraft-26-2-u1-cdn.u2471966200.workers.dev/eaglercraft-26.2-u1.html?v=u1";
state.gameUrl=typeof state.gameUrl==="string"&&state.gameUrl.startsWith("https://")?state.gameUrl:DEFAULT_GAME_URL;
$("#gameUrl").value=state.gameUrl;
$("#gameFrame").src=state.gameUrl;
$("#openGame").href=state.gameUrl;
$("#loadGame").addEventListener("click",()=>{
  const value=$("#gameUrl").value.trim();
  try{
    const parsed=new URL(value);
    if(parsed.protocol!=="https:")throw new Error("https required");
    state.gameUrl=parsed.href;save();
    $("#gameFrame").src=parsed.href;$("#openGame").href=parsed.href;
    toast("Game client loaded");
  }catch{toast("Enter a valid https:// game address");}
});
$("#gameUrl").addEventListener("keydown",e=>{if(e.key==="Enter")$("#loadGame").click();});
// HighSix browser-side HUD foundation. This measures the HighSix page only;
// cross-origin game iframe telemetry is intentionally not claimed.
const hudElements={fps:$("#hudFps"),cps:$("#hudCps"),keystrokes:$("#hudKeys")};
const hudState={frames:0,lastFrame:performance.now(),fps:0,clicks:[],keys:new Set(),drag:null};
function syncHudVisibility(){
  for(const [id,el] of Object.entries(hudElements)){if(el)el.hidden=!state.enabled[id];}
  const any=Object.values(hudElements).some(el=>el&&!el.hidden);
  $("#highsixHud").hidden=!any;
}
function hudFrame(now){
  hudState.frames++;
  const elapsed=now-hudState.lastFrame;
  if(elapsed>=500){hudState.fps=Math.round(hudState.frames*1000/elapsed);hudState.frames=0;hudState.lastFrame=now;$("#hudFpsValue").textContent=String(hudState.fps);}
  hudState.clicks=hudState.clicks.filter(t=>now-t<1000);
  $("#hudCpsValue").textContent=String(hudState.clicks.length);
  requestAnimationFrame(hudFrame);
}
requestAnimationFrame(hudFrame);
document.addEventListener("pointerdown",e=>{
  if(e.target.closest("#hudDragHandle"))return;
  hudState.clicks.push(performance.now());
});
document.addEventListener("keydown",e=>{
  const key=e.key.toLowerCase();
  if(["w","a","s","d"].includes(key)){hudState.keys.add(key);document.querySelectorAll(".key").forEach(el=>el.classList.toggle("pressed",hudState.keys.has(el.dataset.key)));}
});
document.addEventListener("keyup",e=>{
  const key=e.key.toLowerCase();hudState.keys.delete(key);
  document.querySelectorAll(".key").forEach(el=>el.classList.toggle("pressed",hudState.keys.has(el.dataset.key)));
});
window.addEventListener("blur",()=>{hudState.keys.clear();document.querySelectorAll(".key").forEach(el=>el.classList.remove("pressed"));});
const hudHandle=$("#hudDragHandle"),hudPanel=$("#highsixHud"),hudStage=$(".game-stage");
hudHandle.addEventListener("pointerdown",e=>{
  if(e.button!==0)return;
  const r=hudPanel.getBoundingClientRect(),s=hudStage.getBoundingClientRect();
  hudState.drag={x:e.clientX-r.left,y:e.clientY-r.top,stage:s};
  hudHandle.setPointerCapture(e.pointerId);
});
hudHandle.addEventListener("pointermove",e=>{
  if(!hudState.drag)return;
  const s=hudStage.getBoundingClientRect();
  const left=Math.max(0,Math.min(s.width-hudPanel.offsetWidth,e.clientX-s.left-hudState.drag.x));
  const top=Math.max(0,Math.min(s.height-hudPanel.offsetHeight,e.clientY-s.top-hudState.drag.y));
  hudPanel.style.left=left+"px";hudPanel.style.top=top+"px";hudPanel.style.right="auto";
});
hudHandle.addEventListener("pointerup",()=>{hudState.drag=null;});
hudHandle.addEventListener("pointercancel",()=>{hudState.drag=null;});
const originalRenderModules=renderModules;
renderModules=function(){originalRenderModules();syncHudVisibility();};
syncHudVisibility();

const legacyAccents={"#bd8cff":"#e43b4f","#e39bff":"#b92035","#9e9cff":"#ff7483"};
if(legacyAccents[state.accent])state.accent=legacyAccents[state.accent];
if(state.accent)setAccent(state.accent);
renderTabs();renderModules();
