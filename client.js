const MODULES = [
  {id:"keystrokes",name:"Keystrokes",desc:"Show the WASD and mouse input layout.",category:"HUD",icon:"⌨",bind:"K",enabled:true},
  {id:"fps",name:"FPS Counter",desc:"Show a performance counter in the HUD preview.",category:"HUD",icon:"◷",bind:"F",enabled:true},
  {id:"cps",name:"CPS Counter",desc:"Preview a clicks-per-second widget.",category:"HUD",icon:"⌁",bind:"C",enabled:false},
  {id:"coordinates",name:"Coordinates",desc:"Reserve a HUD slot for player coordinates.",category:"HUD",icon:"⌖",bind:"O",enabled:false},
  {id:"armor",name:"Armor HUD",desc:"Preview an armor status widget.",category:"HUD",icon:"⬡",bind:"R",enabled:false},
  {id:"potion",name:"Potion HUD",desc:"Preview active-effect status slots.",category:"HUD",icon:"♧",bind:"P",enabled:false},
  {id:"zoom",name:"Zoom",desc:"A quality-of-life zoom control placeholder.",category:"Visual",icon:"⌕",bind:"Z",enabled:false},
  {id:"fullbright",name:"Fullbright",desc:"A brightness option placeholder for game integration.",category:"Visual",icon:"☼",bind:"B",enabled:false},
  {id:"crosshair",name:"Crosshair",desc:"Show a crosshair in the HUD preview.",category:"Visual",icon:"⊕",bind:"X",enabled:true},
  {id:"toggle-sprint",name:"Toggle Sprint",desc:"Reserve a toggle-sprint control for the game adapter.",category:"Utility",icon:"➜",bind:"G",enabled:false},
  {id:"armor-alert",name:"Armor Alert",desc:"Preview a low-durability notification slot.",category:"Utility",icon:"◇",bind:"J",enabled:false},
  {id:"menu",name:"Click GUI",desc:"Open or close the AMETHYST interface.",category:"Utility",icon:"▦",bind:"RIGHT SHIFT",enabled:true}
];
const STORE_KEY = "amethyst-client-preview-v1";
const defaultState = () => ({enabled:Object.fromEntries(MODULES.map(m=>[m.id,m.enabled])),binds:Object.fromEntries(MODULES.map(m=>[m.id,m.bind])),accent:"#b78cff",compact:false,notice:true});
let state;
try { state = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); } catch { state = defaultState(); }
state.enabled = Object.assign(defaultState().enabled, state.enabled || {});
state.binds = Object.assign(defaultState().binds, state.binds || {});
let activeFilter = "All";
let currentView = "modules";
let waitingForBind = null;
let toastTimer = null;

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));
const showToast = message => {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>toast.classList.remove("show"),2100);
};
const setView = view => {
  currentView = view;
  $$(".page").forEach(page=>page.classList.remove("page-active"));
  const target = view==="hud" ? "#hudPage" : view==="settings" ? "#settingsPage" : "#modulesPage";
  $(target).classList.add("page-active");
  $$(".nav-item").forEach(btn=>btn.classList.toggle("active",btn.dataset.view===view));
  $("#crumb").textContent = view==="hud" ? "HUD preview" : view==="settings" ? "Settings" : "Modules";
  renderHud();
};
const enabledCount = () => MODULES.filter(m=>state.enabled[m.id]).length;
const renderModules = () => {
  const search = $("#search").value.trim().toLowerCase();
  const items = MODULES.filter(m=>(activeFilter==="All" || m.category===activeFilter) && (m.name.toLowerCase().includes(search) || m.desc.toLowerCase().includes(search)));
  const grid = $("#moduleGrid");
  grid.innerHTML = "";
  grid.classList.toggle("compact", !!state.compact);
  if (!items.length) grid.innerHTML = '<div class="empty-state">No modules match that search.</div>';
  items.forEach(m=>{
    const card = document.createElement("article"); card.className="module-card";
    const top=document.createElement("div"); top.className="module-top";
    const icon=document.createElement("span"); icon.className="module-icon"; icon.textContent=m.icon;
    const label=document.createElement("label"); label.className="switch";
    const input=document.createElement("input"); input.type="checkbox"; input.checked=!!state.enabled[m.id]; input.setAttribute("aria-label","Enable "+m.name);
    input.addEventListener("change",()=>{state.enabled[m.id]=input.checked;save();renderModules();renderHud();});
    const knob=document.createElement("span"); label.append(input,knob); top.append(icon,label);
    const title=document.createElement("h3"); title.textContent=m.name;
    const desc=document.createElement("p"); desc.textContent=m.desc;
    const meta=document.createElement("div"); meta.className="module-meta";
    const cat=document.createElement("span"); cat.className="category-label"; cat.textContent=m.category;
    const bind=document.createElement("button"); bind.className="bind-button"; bind.textContent="KEY · "+(state.binds[m.id]||"—");
    bind.addEventListener("click",()=>{waitingForBind=m.id;bind.textContent="PRESS KEY…";showToast("Press a key to bind "+m.name);});
    meta.append(cat,bind); card.append(top,title,desc,meta); grid.append(card);
  });
  $("#enabledCount").textContent=enabledCount(); $("#totalCount").textContent=MODULES.length;
};
const renderHud = () => {
  const hud=$("#hudStack"); if(!hud) return; hud.innerHTML="";
  const widgets = [
    ["fps","FPS  ·  144"],["cps","CPS  ·  0"],["coordinates","XYZ  ·  120 / 64 / -32"],
    ["armor","ARMOR  ·  Preview"],["potion","EFFECTS  ·  None"],["keystrokes","W  A  S  D  ·  LMB  RMB"]
  ];
  widgets.forEach(([id,label])=>{if(state.enabled[id]){const chip=document.createElement("div");chip.className="hud-chip";chip.textContent=label;hud.append(chip);}});
  if(!state.enabled.crosshair) $(".crosshair").style.display="none"; else $(".crosshair").style.display="block";
};
const setAccent = color => {
  state.accent=color; document.documentElement.style.setProperty("--accent",color);
  document.documentElement.style.setProperty("--accent2",color);
  $$(".swatch").forEach(s=>s.classList.toggle("selected",s.dataset.color===color)); save();
};
const normalizeKey = e => e.key===" " ? "SPACE" : e.key==="Escape" ? "ESC" : e.key==="Shift" ? "SHIFT" : e.key==="Control" ? "CTRL" : e.key==="Alt" ? "ALT" : e.key.length===1 ? e.key.toUpperCase() : e.key.toUpperCase();
document.addEventListener("keydown",e=>{
  if(waitingForBind){
    e.preventDefault(); state.binds[waitingForBind]=normalizeKey(e); waitingForBind=null; save(); renderModules(); showToast("Keybind saved"); return;
  }
  const tag=(document.activeElement && document.activeElement.tagName || "").toLowerCase();
  if(tag==="input" || tag==="textarea") return;
  const key=normalizeKey(e);
  const target=MODULES.find(m=>(state.binds[m.id]||"").toUpperCase()===key);
  if(target && target.id==="menu"){showToast("Menu key detected · interface preview");return;}
  if(target){state.enabled[target.id]=!state.enabled[target.id];save();renderModules();renderHud();showToast(target.name+(state.enabled[target.id]?" enabled":" disabled"));}
});
$$(".nav-item").forEach(btn=>btn.addEventListener("click",()=>setView(btn.dataset.view)));
$$("[data-go]").forEach(btn=>btn.addEventListener("click",()=>setView(btn.dataset.go)));
$("#filters").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(!button)return;activeFilter=button.dataset.filter;$$(".filter").forEach(b=>b.classList.toggle("active",b===button));renderModules();});
$("#search").addEventListener("input",renderModules);
$("#dismissNotice").addEventListener("click",()=>{$(".notice").hidden=true;});
$("#compactToggle").checked=!!state.compact; $("#compactToggle").addEventListener("change",e=>{state.compact=e.target.checked;save();renderModules();});
$("#noticeToggle").checked=!!state.notice; $("#noticeToggle").addEventListener("change",e=>{state.notice=e.target.checked;$(".notice").hidden=!state.notice;save();});
if(!state.notice) $(".notice").hidden=true;
$$(".swatch").forEach(btn=>btn.addEventListener("click",()=>setAccent(btn.dataset.color)));
$("#resetButton").addEventListener("click",()=>{state=defaultState();save();setAccent(state.accent);$("#compactToggle").checked=false;$("#noticeToggle").checked=true;$(".notice").hidden=false;renderModules();renderHud();showToast("Preferences reset");});
$("#menuKey").addEventListener("click",()=>showToast("Menu key: "+(state.binds.menu||"RIGHT SHIFT")));
setAccent(state.accent || "#b78cff");
renderModules(); renderHud();
