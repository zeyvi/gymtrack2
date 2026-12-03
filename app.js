
'use strict';
const EX={
 bench:{name:'Wyciskanie sztangi na ławce płaskiej',group:'Klatka, triceps, barki',sets:3,min:5,max:8,step:2.5,unit:'kg (sztanga)',photo:'Barbell_Bench_Press_-_Medium_Grip',tip:'Ściągnij łopatki, trzymaj stopy stabilnie na podłodze i opuszczaj sztangę z kontrolą.'},
 lat:{name:'Ściąganie drążka wyciągu górnego',group:'Najszersze mięśnie grzbietu',sets:3,min:8,max:12,step:2.5,unit:'kg (stos)',photo:'Wide-Grip_Lat_Pulldown',tip:'Prowadź łokcie w dół, utrzymaj napięcie pleców i nie odchylaj nadmiernie tułowia.'},
 incline:{name:'Wyciskanie hantli na skosie dodatnim',group:'Górna część klatki',sets:2,min:8,max:12,step:1,unit:'kg na hantel',photo:'Incline_Dumbbell_Press',tip:'Ustaw umiarkowany skos ławki i opuszczaj hantle powoli.'},
 chestrow:{name:'Wiosłowanie z podparciem klatki',group:'Środek pleców',sets:3,min:8,max:12,step:2.5,unit:'kg (maszyna)',photo:'Dumbbell_Incline_Row',tip:'Oprzyj klatkę o ławkę, prowadź łokcie w tył bez odrywania tułowia.'},
 lateral:{name:'Unoszenie hantli bokiem',group:'Boczne barki',sets:3,min:12,max:20,step:1,unit:'kg na hantel',photo:'Side_Lateral_Raise',tip:'Unosząc hantle, prowadź łokcie i unikaj zarzucania tułowiem.'},
 pushdown:{name:'Prostowanie ramion z linką na triceps',group:'Triceps',sets:2,min:10,max:15,step:2.5,unit:'kg (stos)',photo:'Triceps_Pushdown_-_Rope_Attachment',tip:'Trzymaj łokcie blisko tułowia i prostuj ręce bez bujania barkami.'},
 curl:{name:'Uginanie ramion z hantlami',group:'Biceps',sets:2,min:10,max:15,step:1,unit:'kg na hantel',photo:'Dumbbell_Bicep_Curl',tip:'Nie zarzucaj ciężaru. Łokcie pozostają blisko ciała.'},
 squat:{name:'Przysiad ze sztangą',group:'Czworogłowe uda, pośladki',sets:3,min:6,max:10,step:5,unit:'kg (sztanga)',photo:'Barbell_Squat',tip:'Napnij brzuch i kontroluj zejście, prowadząc kolana w kierunku palców stóp.'},
 rdl:{name:'Martwy ciąg rumuński (RDL)',group:'Tył uda, pośladki',sets:3,min:8,max:10,step:5,unit:'kg (sztanga)',photo:'Romanian_Deadlift',tip:'Cofaj biodra, zachowując neutralne plecy i bliski tor sztangi.'},
 legpress:{name:'Wypychanie nóg na suwnicy',group:'Uda, pośladki',sets:2,min:10,max:15,step:5,unit:'kg (maszyna)',photo:'Leg_Press',tip:'Nie odrywaj bioder od oparcia i nie prostuj agresywnie kolan.'},
 legcurl:{name:'Uginanie nóg na maszynie',group:'Dwugłowe uda',sets:3,min:10,max:15,step:2.5,unit:'kg (maszyna)',photo:'Lying_Leg_Curls',tip:'Wykonuj pełny kontrolowany zakres ruchu, nie odrywaj bioder od oparcia.'},
 calf:{name:'Wspięcia na palce stojąc',group:'Łydki',sets:3,min:10,max:15,step:2.5,unit:'kg dodatkowe',photo:'Standing_Calf_Raises',tip:'Zatrzymaj ruch u góry i opuszczaj pięty bez odbijania.'},
 cablecrunch:{name:'Brzuszki na wyciągu',group:'Brzuch',sets:2,min:12,max:20,step:2.5,unit:'kg (stos)',photo:'Cable_Crunch',tip:'Zaokrąglaj tułów pracą mięśni brzucha, nie ciągnij linki ramionami.'},
 pullup:{name:'Podciąganie na drążku lub wyciąg górny',group:'Plecy, biceps',sets:3,min:6,max:10,step:2.5,unit:'kg (obciążenie lub stos)',photo:'Pullups',tip:'Jeżeli nie możesz wykonać sześciu podciągnięć, użyj maszyny wspomaganej albo wyciągu górnego. Zapisuj obciążenie konsekwentnie dla wybranego wariantu.'},
 chestpress:{name:'Wyciskanie na maszynie na klatkę',group:'Klatka, triceps',sets:3,min:8,max:12,step:2.5,unit:'kg (maszyna)',photo:'Leverage_Chest_Press',tip:'Ustaw siedzisko tak, by uchwyty były na wysokości klatki; kontroluj powrót.'},
 cablerow:{name:'Wiosłowanie siedząc na wyciągu',group:'Plecy',sets:3,min:8,max:12,step:2.5,unit:'kg (stos)',photo:'Seated_Cable_Rows',tip:'Utrzymuj tułów stabilnie, ściągaj łopatki i prowadź łokcie w tył.'},
 dbpress:{name:'Wyciskanie hantli nad głowę',group:'Barki, triceps',sets:2,min:8,max:12,step:1,unit:'kg na hantel',photo:'Seated_Dumbbell_Press',tip:'Napnij brzuch, nie wyginaj nadmiernie pleców i kontroluj zejście.'},
 cablefly:{name:'Rozpiętki na bramie',group:'Klatka piersiowa',sets:2,min:12,max:15,step:2.5,unit:'kg na stronę',photo:'Cable_Crossover',tip:'Utrzymuj lekko ugięte łokcie i prowadź ruch z klatki, nie z przedramion.'},
 reversefly:{name:'Odwrotne rozpiętki na tył barków',group:'Tył barków',sets:3,min:12,max:20,step:2.5,unit:'kg (maszyna)',photo:'Reverse_Machine_Flyes',tip:'Nie unoś barków do uszu, prowadź łokcie szeroko i powoli wracaj.'},
 inclinecurl:{name:'Uginanie ramion z hantlami na skosie',group:'Biceps',sets:3,min:10,max:15,step:1,unit:'kg na hantel',photo:'Incline_Dumbbell_Curl',tip:'Pozwól ramionom zwisać za linią tułowia i nie przesuwaj łokci w przód.'},
 overheadtri:{name:'Prostowanie ramion nad głową na wyciągu',group:'Triceps',sets:3,min:10,max:15,step:2.5,unit:'kg (stos)',photo:'Cable_Overhead_Triceps_Extension',tip:'Utrzymaj łokcie stabilne, wykonuj pełny, kontrolowany wyprost.'},
 hip:{name:'Hip thrust',group:'Pośladki',sets:3,min:8,max:12,step:5,unit:'kg (łącznie)',photo:'Barbell_Hip_Thrust',tip:'Dopnij pośladki na górze bez przeprostu w lędźwiach.'},
 split:{name:'Przysiad bułgarski',group:'Uda, pośladki',sets:3,min:8,max:12,step:1,unit:'kg na hantel',photo:'Dumbbell_Lunges',tip:'Zakres 8–12 powtórzeń dotyczy każdej nogi. Zachowaj stabilność.'},
 seatedcurl:{name:'Uginanie nóg siedząc',group:'Dwugłowe uda',sets:3,min:10,max:15,step:2.5,unit:'kg (maszyna)',photo:'Seated_Leg_Curl',tip:'Trzymaj biodra na oparciu i kontroluj powrót ciężaru.'},
 extension:{name:'Prostowanie nóg na maszynie',group:'Czworogłowe uda',sets:3,min:10,max:15,step:2.5,unit:'kg (maszyna)',photo:'Leg_Extensions',tip:'Nie szarp ciężaru; wyprost wykonuj płynnie i bez bólu kolan.'},
 seatedcalf:{name:'Wspięcia na palce siedząc',group:'Łydki',sets:3,min:12,max:20,step:2.5,unit:'kg dodatkowe',photo:'Seated_Calf_Raise',tip:'Wykonuj pełne rozciągnięcie na dole i chwilę przytrzymaj na górze.'},
 hangingknees:{name:'Unoszenie kolan w zwisie',group:'Brzuch',sets:3,min:10,max:15,step:0,unit:'kg dodatkowe',photo:'Hanging_Leg_Raise',tip:'Nie bujaj tułowiem. Podwijaj miednicę i kontroluj opuszczanie kolan.'},
 // Legacy exercise IDs: retained so old workout history and saved plans remain readable.
 row:{name:'Wiosłowanie sztangą',group:'Plecy',sets:3,min:8,max:12,step:2.5,unit:'kg (sztanga)',photo:'Bent_Over_Barbell_Row',tip:'Utrzymuj neutralne plecy i prowadź łokcie w tył.'},
 ohp:{name:'Wyciskanie nad głowę',group:'Barki',sets:3,min:8,max:10,step:2.5,unit:'kg (sztanga)',photo:'Standing_Military_Press',tip:'Napnij brzuch i unikaj przeprostu pleców.'},
 pulldown:{name:'Ściąganie drążka neutralnie',group:'Plecy',sets:3,min:8,max:12,step:2.5,unit:'kg (stos)',photo:'Close-Grip_Front_Lat_Pulldown',tip:'Prowadź łokcie w dół.'},
 deadlift:{name:'Martwy ciąg klasyczny',group:'Tył uda',sets:3,min:6,max:8,step:5,unit:'kg (sztanga)',photo:'Barbell_Deadlift',tip:'Napnij tułów i trzymaj sztangę blisko ciała.'}
};
const PLANS=[
{id:'upper-a',name:'Upper A',desc:'Klatka, plecy, barki, biceps i triceps',ex:['bench','lat','incline','chestrow','lateral','pushdown','curl']},
{id:'lower-a',name:'Lower A',desc:'Nogi, pośladki, łydki i brzuch',ex:['squat','rdl','legpress','legcurl','calf','cablecrunch']},
{id:'upper-b',name:'Upper B',desc:'Góra ciała — nacisk na plecy i barki',ex:['pullup','chestpress','cablerow','dbpress','cablefly','reversefly','inclinecurl','overheadtri']},
{id:'lower-b',name:'Lower B',desc:'Nogi — nacisk na pośladki i tył uda',ex:['hip','split','seatedcurl','extension','seatedcalf','hangingknees']}
];
const ORIGINAL_PLANS=PLANS.map(p=>({...p,ex:[...p.ex]}));
const DEFAULT_PLAN_EX=Object.fromEntries(PLANS.map(p=>[p.id,[...p.ex]]));
const KEY='gymtracker-iphone14plus';
const DEFAULT=()=>({weights:{},sessions:[],active:null,selectedPlan:'upper-a',prefs:{rest:90}});
let store=DEFAULT();
try{const raw=localStorage.getItem(KEY);if(raw){const loaded=JSON.parse(raw);store={...DEFAULT(),...loaded,weights:loaded.weights||{},sessions:Array.isArray(loaded.sessions)?loaded.sessions:[]}}}catch(e){console.warn(e)}
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('pl-PL',{maximumFractionDigits:2});
const dateKey=d=>{const x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
const monthLabel=d=>new Intl.DateTimeFormat('pl-PL',{month:'long',year:'numeric'}).format(d);
const planBy=id=>PLANS.find(p=>p.id===id)||{id,name:store.archivedPlanNames?.[id]||'Usunięty plan',desc:'',ex:[]};
const currentWeight=id=>Number(store.weights[id]?.weight)||0;
store.archivedPlanNames=store.archivedPlanNames||{};store.customPlans=store.customPlans||[];store.hiddenPlans=store.hiddenPlans||[];store.extraExercises=store.extraExercises||{};Object.assign(EX,store.extraExercises);for(const item of store.customPlans){if(item?.id&&!PLANS.some(p=>p.id===item.id))PLANS.push(item)}for(let i=PLANS.length-1;i>=0;i--){if(store.hiddenPlans.includes(PLANS[i].id))PLANS.splice(i,1)}if(!PLANS.some(p=>p.id===store.selectedPlan))store.selectedPlan=PLANS[0]?.id||'';
store.planEdits=store.planEdits||{}; for(const p of PLANS){if(Array.isArray(store.planEdits[p.id])&&store.planEdits[p.id].length)p.ex=store.planEdits[p.id].filter(id=>!!EX[id]);}

const nav=[['home','Dzisiaj'],['calendar','Dziennik'],['progress','Progres'],['library','Ćwiczenia']];
const icons={home:'<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',workout:'<path d="M3 10v4m3-7v10m12-10v10m3-7v4M6 12h12"/>',progress:'<path d="M3 20V4M3 20h18M6 15l5-5 4 3 6-7"/>'};
let completedWorkout = null;
let renderedScreen;
let screen='home', month=new Date(new Date().getFullYear(),new Date().getMonth(),1), selectedDay=dateKey(new Date()), exIndex=Number.isInteger(store.active?.exerciseIndex) && store.active.exerciseIndex >= 0 && store.active.exerciseIndex < planBy(store.active.plan).ex.length ? store.active.exerciseIndex : 0, pose=0, chartExercise='bench';
const validRest = seconds => Number.isInteger(seconds) && seconds >= 1 && seconds <= 3599;
const savedRest = Number(store.prefs?.rest);
let timerTotal = validRest(savedRest) ? savedRest : 90;
let timerUntil = store.active && Number.isFinite(store.prefs?.restUntil) ? store.prefs.restUntil : null;
if (timerUntil !== null) timerUntil = Math.min(timerUntil, Date.now() + timerTotal * 1000);
let timerRunning = timerUntil !== null;
let timerLeft = timerRunning ? Math.max(0, Math.min(timerTotal, Math.ceil((timerUntil - Date.now()) / 1000))) :
  Number.isInteger(store.prefs?.restLeft) && store.prefs.restLeft >= 0 && store.prefs.restLeft <= timerTotal && store.active ? store.prefs.restLeft : timerTotal;
function save(){store.prefs={...store.prefs,rest:timerTotal,restLeft:timerLeft,restUntil:timerUntil};try{localStorage.setItem(KEY, JSON.stringify(store));}catch(e){console.warn('Zapis lokalny niedostępny',e);}}
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(window._toast);window._toast=setTimeout(()=>t.hidden=true,2500)}
function navTo(id){
  if (screen === id) return;
  $('toast').hidden = true;
  if (id !== 'calendar') completedWorkout = null;
  screen = id;
  render();
  window.scrollTo({top:0,behavior:'instant'});
  if (id === 'library') void loadCatalog();
}
function photoSrc(id,p=0){const ex=EX[id];if(!ex)return '';const path=ex.images?.[p]||ex.images?.[0];if(path)return 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'+path.split('/').map(encodeURIComponent).join('/');const slug=ex.photo||'Barbell_Bench_Press_-_Medium_Grip';return `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${encodeURIComponent(slug)}/${p}.jpg`;}
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`}
function renderNav(){ $('mobile-nav').innerHTML=nav.map(([id,label])=>`<button class="nav-btn ${screen===id||(id==='home'&&screen==='workout')?'active':''}" data-nav="${id}" ${screen===id||(id==='home'&&screen==='workout')?'aria-current="page"':''}>${icon(id==='library'?'workout':id)}<span>${label}</span></button>`).join('');}
function selectedPlanContent(plan){
  const button = store.active
    ? store.active.plan === plan.id ? 'Wróć do treningu' : 'Zmień na ten trening'
    : 'Rozpocznij trening';
  return `<div class="selected-plan"><p class="today-plan-kicker">Wybrany plan</p><h2>${esc(plan.name || 'Brak planu')}</h2>
    <button class="start-main" data-start="${esc(plan.id)}" ${plan.ex.length ? '' : 'disabled'}>${button} <span aria-hidden="true">→</span></button></div>`;
}

function selectHomePlan(id){
  const old = store.selectedPlan;
  if (id === old || !PLANS.some(plan => plan.id === id)) return;
  const direction = Math.sign(PLANS.findIndex(plan => plan.id === id) - PLANS.findIndex(plan => plan.id === old));
  store.selectedPlan = id;
  save();
  const hero = $('today-plan');
  if (!hero) return render();
  const plan = planBy(id);
  hero.innerHTML = selectedPlanContent(plan);
  $('today-plan-preview').innerHTML = '<summary>Ćwiczenia w planie</summary>' + planList(plan);
  document.querySelectorAll('.plans-switch [data-plan]').forEach(button => {
    const active = button.dataset.plan === id;
    button.classList.toggle('chosen',active);
    button.setAttribute('aria-pressed',String(active));
  });
  const canvas = hero.parentElement.querySelector('canvas');
  canvas.dispatchEvent(new CustomEvent('planchange',{detail:direction}));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.getAnimations().forEach(animation => animation.cancel());
    hero.animate([{opacity:.42,transform:`translateX(${direction*12}px)`},{opacity:1,transform:'translateX(0)'}],
      {duration:255,easing:'cubic-bezier(.16,.76,.25,1)'});
  }
}
function homeScreen(){
  const p = planBy(store.selectedPlan);
  const days = recentActivity(30);
  const volume = activitySummary(days, 'volume');
  const total = activitySummary(days, 'sets');
  const date = new Date();
  const dateLabel = date.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'});
  return `<div class="screen motion today-screen">
<header class="page-heading today-heading"><span class="today-kicker">PLAN NA DZIŚ</span><h1>Dzisiaj</h1><time class="today-date" datetime="${date.toISOString().slice(0,10)}">${dateLabel}</time></header>
<section class="training-hero today-feature" aria-label="Wybrany plan treningowy">
  <div id="today-plan" class="today-plan-content">${selectedPlanContent(p)}</div>
  <div class="today-model-wrap" aria-hidden="true"><canvas data-steel-model width="1" height="1"></canvas></div>
</section>
<div class="home-grid">
<section class="tile picker-panel" aria-labelledby="plans-heading">
  <div class="panel-head"><h2 class="section-title" id="plans-heading">Wybierz plan</h2><span class="plan-count">${PLANS.length} plany</span></div>
  ${selectedPlanButtons()}
  <details class="plan-preview" id="today-plan-preview"><summary>Ćwiczenia w planie</summary>${planList(p)}</details>
<details class="plan-management"><summary>Zarządzaj planami</summary>
    <div class="plan-tools"><button class="ghost-btn" data-edit-plan>Edytuj plan</button>
    <button class="ghost-btn" data-create-plan>Nowy plan</button>
    <button class="ghost-btn" data-remove-plan>Usuń plan</button>
    <button class="ghost-btn" data-restore-plans>Przywróć gotowe plany</button></div>
  </details>
  <button class="text-button library-entry" data-library>Biblioteka ćwiczeń <span aria-hidden="true">→</span></button>
</section>
<div class="home-activity">
<section class="tile today-activity" aria-label="Podsumowanie ostatnich 30 dni"><div class="today-activity-heading"><div><span class="today-kicker">OSTATNIE 30 DNI</span><h2 class="section-title">Rytm treningów</h2></div><button class="text-button" data-nav="progress">Zobacz statystyki <span aria-hidden="true">→</span></button></div>
<div class="metrics"><div class="metric"><span>Treningi</span><strong>${activitySummary(days, 'sessions')}</strong><small>ukończone</small></div><div class="metric"><span>Serie</span><strong>${total}</strong><small>zapisane</small></div><div class="metric"><span>Objętość</span><strong>${fmt(volume)}</strong><small>kg łącznie</small></div></div></section>
<section class="tile recent-panel"><div class="panel-head"><h2 class="section-title">Ostatnie sesje</h2><button class="text-button" data-nav="calendar">Cały dziennik <span aria-hidden="true">→</span></button></div>${lastSessions(3)}</section>
${consistencyPanel()}
</div></div>
<details class="tile backup-panel">
  <summary>Kopia danych</summary>
  <p>Zapisz historię, plany, ciężary i ustawienia w pliku JSON.</p>
  <div class="backup-actions"><button class="ghost-btn" data-export-backup>Pobierz kopię</button>
  <button class="ghost-btn" data-import-backup>Wczytaj kopię</button></div>
  <input id="backup-file" type="file" accept=".json,application/json" hidden>
  <p id="backup-error" role="status" hidden></p>
</details>
</div>`;
}
function sessionRecap(){
  if(!completedWorkout)return '';
  const session=completedWorkout;
  const when=new Date(session.date);
  return `<section class="tile session-recap" aria-labelledby="session-recap-title">
    <div class="recap-scene"><div class="recap-model-wrap" aria-hidden="true"><canvas data-steel-model width="1" height="1"></canvas></div>
      <div class="recap-result"><h2 class="section-title" id="session-recap-title">Trening zapisany</h2><p>${esc(session.planName)} <span aria-hidden="true">·</span> <time datetime="${when.toISOString()}">${when.toLocaleDateString('pl-PL',{day:'numeric',month:'long'})}</time></p>
      <dl class="recap-stats"><div class="recap-volume"><dt>Łączna objętość</dt><dd>${fmt(volumeOf([session]))}<span>kg</span></dd></div>
        <div class="recap-detail"><dt>Serie</dt><dd>${session.sets.length}</dd></div><div class="recap-detail"><dt>Czas</dt><dd>${session.duration}<span> min</span></dd></div></dl></div>
    </div>
    <button class="ghost-btn recap-progress-action" data-recap-progress>Zobacz progres <span aria-hidden="true">→</span></button>
  </section>`;
}
function calendarScreen(){const y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1),daysInMonth=new Date(y,m+1,0).getDate(),blanks=(first.getDay()+6)%7;const selected=store.sessions.filter(s=>dateKey(s.date)===selectedDay);const [m0,m1]=monthRange(month),monthSessions=sessionsInPeriod(m0,m1),weekSessions=todayStats().week;const squares=Array.from({length:blanks},()=>`<span class="day empty"></span>`).concat(Array.from({length:daysInMonth},(_,i)=>{const key=dateKey(new Date(y,m,i+1)),hit=store.sessions.some(s=>dateKey(s.date)===key);return `<button class="day ${key===selectedDay?'active':''} ${key===dateKey(new Date())?'today':''} ${hit?'done':''}" data-day="${key}" aria-label="${key}${hit?' — trening':''}">${i+1}</button>`})).join('');return `<div class="screen motion"><div class="page-heading"><h1>Dziennik</h1></div>${sessionRecap()}<div class="calendar-layout"><section class="tile calendar-panel"><div class="calendar-head"><button class="round-arrow" data-month="-1" aria-label="Poprzedni miesiąc">‹</button><h3>${monthLabel(month)}</h3><button class="round-arrow" data-month="1" aria-label="Następny miesiąc">›</button></div><div class="calendar-grid">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(s=>`<span class="weekday">${s}</span>`).join('')}${squares}</div><p class="calendar-legend"><span class="legend-dot"></span> Zapisany trening</p></section><div class="calendar-history"><section class="tile"><div class="panel-head"><span>${new Date(selectedDay+'T12:00:00').toLocaleDateString('pl-PL',{day:'numeric',month:'long'})}</span><small>${selected.length} sesji</small></div>${selected.length?selected.map(s=>`<button class="history-line" data-session="${esc(s.id)}"><div><strong>${esc(planBy(s.plan).name)}</strong><small>${(s.sets||[]).length} serii · ${s.duration} min</small></div><span>↗</span></button>`).join(''):'<p class="empty-text">Brak treningów tego dnia.</p>'}</section><section class="tile"><div class="panel-head"><span>Wszystkie sesje</span><small>${store.sessions.length}</small></div>${lastSessions(12)}</section></div></div><div class="metrics metrics-two"><div class="metric"><span>TYDZIEŃ</span><strong>${weekSessions.length}</strong><small>treningów</small></div><div class="metric"><span>MIESIĄC</span><strong>${monthSessions.length}</strong><small>treningów</small></div></div></div>`}
function recommendation(id){const ex=EX[id], data=store.sessions.flatMap(s=>s.sets.filter(x=>x.exercise===id).map(x=>({...x,sessionDate:s.date}))).sort((a,b)=>new Date(a.sessionDate)-new Date(b.sessionDate)); if(data.length<2) return `Gdy osiągniesz górną granicę powtórzeń w każdej serii z zapasem 1–2 RIR, ${ex.step ? `dodaj około ${fmt(ex.step)} kg.` : `najpierw dodaj powtórzenia, a obciążenie dopiero gdy jest za lekko.`}`; const last=data.slice(-ex.sets); const good=last.length===ex.sets && last.every(x=>x.reps>=ex.max && x.rir>=2); return good?`Możesz spróbować ${ex.step ? `zwiększyć ciężar o ${fmt(ex.step)} kg przy następnym treningu.` : `najpierw utrudnić ćwiczenie lub zwiększyć powtórzenia.`}`:`Utrzymaj aktualny ciężar, aż wszystkie serie wejdą w zakres ${ex.min}–${ex.max} powtórzeń z dobrą techniką.`; }
// Ostatnia ukończona sesja zawierająca to ćwiczenie, niezależnie od wybranego planu.
function previousExerciseSession(id){
 const sessions=(Array.isArray(store.sessions)?store.sessions:[])
  .filter(s=>Array.isArray(s.sets)&&s.sets.some(set=>set.exercise===id))
  .sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime());
 if(!sessions.length)return null;
 const session=sessions[0];
 return {date:session.date,plan:session.plan,sets:session.sets.filter(set=>set.exercise===id)};
}
function previousExerciseView(id){
  const previous = previousExerciseSession(id);
  if (!previous) return '<p class="workout-previous">Brak wcześniejszych wyników dla tego ćwiczenia.</p>';
  const last = previous.sets.at(-1);
  return `<details class="workout-previous">
    <summary><span>Ostatnio</span> <strong>${fmt(last.weight)} kg × ${fmt(last.reps)} powt.</strong></summary>
    <ul>${previous.sets.map(set => `<li>${fmt(set.weight)} kg × ${fmt(set.reps)} powt.</li>`).join('')}</ul>
  </details>`;
}
function workoutSetRow(set, index, added = false){
  return `<li${added ? ' class="set-added"' : ''}><span>Seria ${index + 1}</span> <strong>${fmt(set.weight)} kg × ${set.reps} powt.</strong></li>`;
}
function workoutScreen(){
  const a=store.active;
  if(!a)return homeScreen();
  const p=planBy(a.plan),id=p.ex[exIndex]||p.ex[0],ex=EX[id];
  const done=a.sets.filter(x=>x.exercise===id),completed=a.sets.length;
  const planned=Math.max(1,p.ex.reduce((n,x)=>n+(EX[x]?.sets||0),0));
  const progress=Math.min(100,Math.round(completed/planned*100));
  const exerciseNumber=String(exIndex+1).padStart(2,'0');
  const exerciseTotal=String(p.ex.length).padStart(2,'0');
  return `<div class="screen motion workout-screen">
    <div class="training-toolbar"><button class="training-back" data-back-home aria-label="Wróć do ekranu głównego">← <span>Wróć</span></button><button class="training-switch" data-change-workout>↻ Zmień trening</button></div>
    <header class="page-heading workout-heading">
      <div class="workout-context"><span class="workout-context-plan">${esc(p.name)}</span><span class="workout-context-step">ĆWICZENIE ${exerciseNumber} / ${exerciseTotal}</span></div>
      <h1>${esc(ex.name)}</h1><p>${esc(ex.group)} <span aria-hidden="true">·</span> ${ex.min}–${ex.max} powtórzeń</p>
    </header>
    <div class="workout-progress-label"><span>Postęp treningu</span><span>${completed} z ${planned} serii</span></div>
    <div class="workout-progress" role="progressbar" aria-label="Postęp treningu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><div id="workout-progress-fill" style="width:${progress}%"></div></div>
    <section class="workout-set-focus" aria-label="Przygotuj następną serię">${previousExerciseView(id)}
      <section class="tile workout-editor" aria-labelledby="next-set">
        <div class="panel-head"><span id="next-set">Seria ${done.length+1}</span><small>Cel: ${ex.sets} serie · ${ex.min}–${ex.max} powt.</small></div>
        <div class="set-fields">
          <div class="weight-field"><label for="set-weight">Ciężar (kg)</label><input id="set-weight" name="weight" autocomplete="off" required type="number" inputmode="decimal" step="any" min="0" value="${currentWeight(id)}"><div class="weight-actions"><button type="button" data-weight-step="-0.5" aria-label="Odejmij 0,5 kg">−0,5</button><button type="button" data-weight-step="0.5" aria-label="Dodaj 0,5 kg">+0,5</button></div></div>
          <label class="workout-reps">Powtórzenia<input id="set-reps" name="reps" autocomplete="off" required type="number" inputmode="numeric" min="1" max="60" value="${ex.min}"></label>
        </div>
        <details class="workout-rir"><summary>Powtórzenia w zapasie (RIR)</summary><label>RIR<input id="set-rir" name="rir" autocomplete="off" required type="number" inputmode="numeric" min="0" max="5" value="2"></label></details>
        <button class="start-main" data-add="${esc(id)}">Zapisz serię <span aria-hidden="true">✓</span></button><p class="set-confirmation" id="set-confirmation" role="status" aria-live="polite"></p>
      </section>
    </section>
    <section class="tile rest-panel" aria-label="Stoper odpoczynku">
      <div class="panel-head"><span>Odpoczynek</span><select id="rest-preset" aria-label="Czas przerwy">${[60,90,120,180].map(s=>`<option value="${s}" ${s===timerTotal?'selected':''}>${s}s</option>`).join('')}<option value="custom">Własny czas…</option></select><button class="text-button" data-edit-rest>Ustaw czas</button></div>
      <div class="big-timer" id="timer-value" role="timer" aria-label="Pozostały czas przerwy">01:30</div>
      <div class="button-pair"><button class="ghost-btn" data-timer="toggle" id="timer-toggle">Uruchom stoper</button><button class="ghost-btn" data-timer="reset">Resetuj stoper</button></div>
    </section>
    <section class="tile workout-log"><div class="panel-head"><h2 class="section-title">Zapisane serie</h2><button class="text-button" data-undo="${esc(id)}" ${done.length?'':'disabled'}>Cofnij ostatnią serię</button></div><p id="empty-set-log" ${done.length?'hidden':''}>Brak zapisanych serii</p><ol id="workout-set-log">${done.map((set,index)=>workoutSetRow(set,index)).join('')}</ol></section>
    <details class="tile photo-panel"><summary>Technika ćwiczenia</summary><div class="photo-stage"><img src="${photoSrc(id,pose)}" alt="${esc(ex.name)}" onerror="this.style.display='none';this.parentElement.classList.add('no-img')"><div class="photo-fallback">Brak zdjęcia ćwiczenia</div></div><div class="pose-nav"><button data-pose="0" class="${pose===0?'selected':''}">Pozycja startowa</button><button data-pose="1" class="${pose===1?'selected':''}">Pozycja końcowa</button></div></details>
    <section class="tile tip-panel"><span>✦ PRO TIP</span><p>${esc(ex.tip)}</p><p class="muted-mini">${recommendation(id)}</p></section>
    <div class="workout-bottom-actions"><button class="ghost-btn" data-prev-ex ${exIndex===0?'disabled':''}>← Poprzednie</button><button class="ghost-btn" data-next-ex ${exIndex===p.ex.length-1?'disabled':''}>Następne →</button></div>
    <button class="finish-btn" data-finish>Zakończ i zapisz trening ↗</button>
  </div>`;
}
let exerciseMetric = 'weight';
function chartData(id){
  return store.sessions.flatMap(session => {
    const sets = session.sets.filter(set => set.exercise === id);
    if (!sets.length) return [];
    const value = exerciseMetric === 'volume'
      ? volumeOf([{sets}])
      : Math.max(...sets.map(set => Number(set.weight) || 0));
    return [{date:session.date,value}];
  }).sort((a,b) => new Date(a.date) - new Date(b.date));
}
function chartSvg(id){const rows=chartData(id); const w=370,h=220,L=16,T=12,R=12,B=28; if(!rows.length) return '<div class="muted">Zapisz pierwszy trening, aby zobaczyć wykres.</div>'; const values=rows.map(r=>r.value); let min=Math.min(...values), max=Math.max(...values); if(min===max){min-=1;max+=1} const pts=rows.map((r,i)=>{ const x=L+(w-L-R)*(rows.length===1?0.5:i/(rows.length-1)); const y=T+(h-T-B)*(1-(r.value-min)/(max-min)); return {x,y,label:new Date(r.date).toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit'}),v:r.value}; }); const path=pts.map((p,i)=>`${i?'L':'M'}${p.x} ${p.y}`).join(' '); return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${exerciseMetric === 'volume' ? 'Objętość ćwiczenia w kolejnych sesjach' : 'Największy ciężar w kolejnych sesjach'}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f5f5f5" stop-opacity=".35"/><stop offset="1" stop-color="#f5f5f5" stop-opacity="0"/></linearGradient></defs>${Array.from({length:4},(_,i)=>{const y=T+i*((h-T-B)/3); return `<line x1="${L}" y1="${y}" x2="${w-R}" y2="${y}" stroke="rgba(255,255,255,.12)" stroke-dasharray="4 6"/>`;}).join('')}<path d="${path} L${pts.at(-1).x} ${h-B} L${pts[0].x} ${h-B} Z" fill="url(#g)"/><path d="${path}" fill="none" stroke="#f5f5f5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#f5f5f5" stroke="#f5f5f5" stroke-width="1.2"/>${(i===0||i===Math.floor((pts.length-1)/2)||i===pts.length-1)?`<text x="${p.x}" y="${h-10}" fill="#9d9daa" font-size="10" text-anchor="${pts.length===1?'middle':i===0?'start':i===pts.length-1?'end':'middle'}">${p.label}</text>`:''}`).join('')}</svg>`; }

// 150 osiągnięć: 6 niezależnych kategorii, każda po 25 progów.
// Naliczane tylko z UKOŃCZONYCH sesji, bez zapisywania fikcyjnych statystyk.
const ACHIEVEMENT_TIERS=[
 {key:'sessions',name:'Treningi',icon:'◈',unit:'treningów',thresholds:[1,2,3,4,5,7,10,12,15,20,25,30,35,40,50,60,75,90,100,125,150,175,200,250,300],prefix:'Sesja',description:'Ukończ zapisane treningi'},
 {key:'sets',name:'Serie',icon:'≋',unit:'serii',thresholds:[1,5,10,15,20,30,40,50,75,100,125,150,200,250,300,400,500,600,750,900,1000,1250,1500,2000,2500],prefix:'Seria',description:'Wykonaj serie robocze'},
 {key:'reps',name:'Powtórzenia',icon:'↗',unit:'powtórzeń',thresholds:[10,25,50,75,100,150,200,300,400,500,750,1000,1250,1500,2000,2500,3000,4000,5000,6500,8000,10000,12500,15000,20000],prefix:'Powtórzenia',description:'Zbieraj poprawnie zapisane powtórzenia'},
 {key:'volume',name:'Objętość',icon:'⬡',unit:'kg',thresholds:[100,250,500,1000,2000,3000,5000,7500,10000,15000,20000,30000,40000,50000,75000,100000,150000,200000,250000,350000,500000,750000,1000000,1500000,2000000],prefix:'Objętość',description:'Sumuj ciężar × powtórzenia ze wszystkich serii'},
 {key:'load',name:'Ciężar',icon:'◆',unit:'kg',thresholds:[2.5,5,7.5,10,12.5,15,17.5,20,22.5,25,30,35,40,45,50,60,70,80,90,100,110,125,150,175,200],prefix:'Ciężar',description:'Osiągaj kolejne ciężary robocze w pojedynczej serii'},
 {key:'prs',name:'Nowe rekordy',icon:'✦',unit:'rekordów',thresholds:[1,2,3,4,5,6,8,10,12,15,18,20,25,30,35,40,45,50,60,75,90,100,125,150,200],prefix:'Rekord',description:'Zwiększaj rekord ciężaru w znanych ćwiczeniach'}
];
const ACHIEVEMENTS=ACHIEVEMENT_TIERS.flatMap(group=>group.thresholds.map((target,index)=>({id:group.key+'-'+(index+1),category:group.key,categoryName:group.name,icon:group.icon,rank:index+1,title:group.prefix+' '+fmt(target),target,unit:group.unit,description:group.description})));
let achievementCategory='all',achievementStatus='all',achievementPage=0;
function achievementStats(){
 const sessions=store.sessions.filter(s=>Array.isArray(s.sets));
 const allSets=sessions.flatMap(s=>s.sets).filter(s=>s && Number.isFinite(Number(s.reps)) && Number.isFinite(Number(s.weight)));
 return {sessions:sessions.length,sets:allSets.length,reps:allSets.reduce((n,x)=>n+Math.max(0,Number(x.reps)),0),volume:volumeOf(sessions),load:allSets.reduce((m,x)=>Math.max(m,Number(x.weight)),0),prs:prs()};
}
function achievementsView(){
 const stats=achievementStats();
 const unlocked=ACHIEVEMENTS.filter(a=>stats[a.category]>=a.target).length;
 let visible=ACHIEVEMENTS.filter(a=>(achievementCategory==='all'||a.category===achievementCategory)&&(achievementStatus==='all'||(achievementStatus==='unlocked'?stats[a.category]>=a.target:stats[a.category]<a.target)));
 const totalPages=Math.max(1,Math.ceil(visible.length/25));achievementPage=Math.min(achievementPage,totalPages-1);
 const shown=visible.slice(achievementPage*25,(achievementPage+1)*25);
 return `<section class="tile achievements-panel"><div class="panel-head"><span>Kamienie milowe</span><small>${unlocked} / ${ACHIEVEMENTS.length}</small></div><p class="achievements-intro">150 osiągnięć za treningi, serie, powtórzenia, objętość, ciężary i rekordy. Odblokowują się automatycznie po ukończeniu sesji.</p><div class="achievement-progress"><span style="width:${(unlocked/ACHIEVEMENTS.length*100).toFixed(2)}%"></span></div><div class="achievement-stats"><strong>${unlocked}</strong><span>odblokowanych</span><strong>${ACHIEVEMENTS.length-unlocked}</strong><span>do zdobycia</span></div><div class="achievement-filter-row"><label>Rodzaj <select id="achievement-category">${[{key:'all',name:'Wszystkie'},...ACHIEVEMENT_TIERS.map(x=>({key:x.key,name:x.name}))].map(g=>`<option value="${g.key}" ${g.key===achievementCategory?'selected':''}>${g.name}</option>`).join('')}</select></label><label>Status <select id="achievement-status">${[['all','Wszystkie'],['unlocked','Zdobyte'],['locked','Do zdobycia']].map(([v,n])=>`<option value="${v}" ${achievementStatus===v?'selected':''}>${n}</option>`).join('')}</select></label></div><div class="achievement-list">${shown.length?shown.map(a=>{const current=stats[a.category],done=current>=a.target,percent=Math.min(100,current/a.target*100);return `<div class="achievement ${done?'achieved':''}"><span class="achievement-mark">${a.icon}</span><div class="achievement-main"><div class="achievement-header"><strong>${a.title}</strong><small>${done?'ZDOBYTE ✓':'POZIOM '+a.rank+'/25'}</small></div><p>${a.description} · ${fmt(a.target)} ${a.unit}</p><div class="achievement-track"><span style="width:${percent.toFixed(1)}%"></span></div><div class="achievement-count">${fmt(Math.min(current,a.target))} / ${fmt(a.target)} ${a.unit}</div></div></div>`}).join(''):'<p class="empty-text">Brak osiągnięć w wybranym filtrze.</p>'}</div><div class="achievement-pages"><button data-ach-page="prev" ${achievementPage===0?'disabled':''}>← Wstecz</button><span>Strona ${achievementPage+1} z ${totalPages}</span><button data-ach-page="next" ${achievementPage>=totalPages-1?'disabled':''}>Dalej →</button></div></section>`;
}

function exerciseTrendPanel(){
  if (!EX[chartExercise]) chartExercise = 'bench';
  const rows = chartData(chartExercise);
  const last = rows.at(-1);
  const pr = rows.length ? Math.max(...rows.map(row => row.value)) : null;
  return `<section class="tile exercise-trend"><div class="panel-head"><label for="chart-exercise">Ćwiczenie</label></div><select id="chart-exercise" class="progress-select">${Object.entries(EX).map(([id,e])=>`<option value="${id}" ${id===chartExercise?'selected':''}>${esc(e.name)}</option>`).join('')}</select><div class="analytics-switch exercise-metric-switch" role="group" aria-label="Miara wyniku ćwiczenia">${[['weight','Największy ciężar'],['volume','Objętość ćwiczenia']].map(([key,label])=>`<button data-exercise-metric="${key}" aria-pressed="${exerciseMetric===key}">${label}</button>`).join('')}</div><div class="chart-heading"><span>${exerciseMetric==='volume'?'Objętość ostatniej sesji':'Największy ciężar w ostatniej sesji'}</span><strong>${last?fmt(last.value)+' kg':'—'}</strong></div><div class="chart-wrap">${chartSvg(chartExercise)}</div><div class="chart-caption">${rows.length} sesji · rekord ${pr===null?'—':fmt(pr)+' kg'}</div></section>`;
}
function progressScreen(){
  return `<div class="screen motion progress-screen"><header class="page-heading progress-hero"><span class="progress-kicker">TRENING / DANE</span><h1>Progres</h1><p>Twoja regularność i objętość w czasie.</p><canvas data-steel-model="dumbbell" width="1" height="1" aria-hidden="true"></canvas></header>
    <div class="progress-focus">${activityPanel()}</div>
    <div class="progress-details">${consistencyPanel()}${exerciseVolumePanel()}${exerciseTrendPanel()}
      <section class="tile reps-trend"><div class="panel-head"><h2 class="section-title">Powtórzenia</h2><small>Najlepsza seria w sesji</small></div><div class="chart-wrap">${repsChart(chartExercise)}</div></section>
      ${achievementsView()}<section class="tile tip-panel"><span>✦ KIEDY DODAĆ CIĘŻAR?</span><p>${recommendation(chartExercise)}</p></section>
    </div></div>`
}
function isoLocal(d){return dateKey(d)}
function daysAgo(n){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d}
function weekStart(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function sessionsInPeriod(from,to){return store.sessions.filter(s=>{const t=new Date(s.date);return t>=from&&t<to})}
function volumeOf(sessions){return sessions.reduce((sum,s)=>sum+(s.sets||[]).reduce((a,x)=>a+(Number(x.weight)||0)*(Number(x.reps)||0),0),0)}
function totalSets(sessions){return sessions.reduce((n,s)=>n+(s.sets||[]).length,0)}
function prs(){const seen={};let count=0;for(const s of [...store.sessions].sort((a,b)=>new Date(a.date)-new Date(b.date))){for(const x of s.sets||[]){const w=Number(x.weight)||0;if(!seen[x.exercise]||w>seen[x.exercise]){if(seen[x.exercise]!==undefined&&w>seen[x.exercise])count++;seen[x.exercise]=w;}}}return count}
function monthRange(d){return [new Date(d.getFullYear(),d.getMonth(),1),new Date(d.getFullYear(),d.getMonth()+1,1)]}
function todayStats(){const now=new Date(),w=weekStart(now),[m0,m1]=monthRange(now);return {week:sessionsInPeriod(w,new Date(w.getFullYear(),w.getMonth(),w.getDate()+7)),month:sessionsInPeriod(m0,m1)}}
function recentActivity(length, offset = 0) {
  const lastDay = daysAgo(offset);
  lastDay.setHours(0, 0, 0, 0);
  lastDay.setDate(lastDay.getDate() + 1);
  const firstDay = new Date(lastDay);
  firstDay.setDate(firstDay.getDate() - length);
  const days = new Map(Array.from({length}, (_, index) => {
    const date = new Date(firstDay);
    date.setDate(firstDay.getDate() + index);
    const key = dateKey(date);
    return [key, {key, date, sessions:0, sets:0, volume:0}];
  }));
  for (const session of sessionsInPeriod(firstDay, lastDay)) {
    const day = days.get(dateKey(session.date));
    day.sessions++;
    day.sets += totalSets([session]);
    day.volume += volumeOf([session]);
  }
  return [...days.values()];
}
const activityMetrics = {
  volume: {label:'Objętość', unit:' kg'},
  sessions: {label:'Treningi', unit:''},
  sets: {label:'Serie', unit:''}
};
let activityRange = 30;
let activityMetric = 'volume';
let activityDay = '';

function activityDate(date, wide = false) {
  return date.toLocaleDateString('pl-PL', {day:'numeric', month:wide ? 'long' : 'short'});
}
function activitySummary(days, key) {
  return days.reduce((sum, day) => sum + day[key], 0);
}
function activityDayText(day, metric) {
  return `${activityDate(day.date,true)} · ${fmt(day[metric])}${activityMetrics[metric].unit}`;
}
function activityPanel() {
  const days = recentActivity(activityRange);
  const previous = recentActivity(activityRange, activityRange);
  const total = activitySummary(days, activityMetric);
  const prior = activitySummary(previous, activityMetric);
  const difference = total - prior;
  const peak = Math.max(0, ...days.map(day => day[activityMetric]));
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, peak)));
  const ceiling = Math.max(1, Math.ceil(peak / magnitude) * magnitude);
  const labels = days.filter((_, index) => index === 0 || index === Math.floor((days.length - 1) / 2) || index === days.length - 1);
  const candidate = days.findIndex(day => day.key === activityDay);
  const index = candidate >= 0 ? candidate : days.findLastIndex(day => day.sessions > 0);
  const selected = index < 0 ? days.length - 1 : index;
  const change = prior ? Math.round((total - prior) / prior * 100) : null;
  return `<section class="tile analytics-panel" aria-labelledby="analytics-title">
    <div class="analytics-heading">
      <h2 class="section-title" id="analytics-title">Aktywność treningowa</h2>
      <div class="analytics-switch" role="group" aria-label="Zakres dat">
        ${[7,30].map(range => `<button data-activity-range="${range}" aria-pressed="${range === activityRange}">${range} dni</button>`).join('')}
      </div>
    </div>
    <div class="analytics-metrics" role="group" aria-label="Miara na wykresie">
      ${Object.entries(activityMetrics).map(([key,{label,unit}]) => `<button data-activity-metric="${key}" aria-pressed="${key === activityMetric}">
        <span>${label}</span><strong>${fmt(activitySummary(days,key))}${unit}</strong>
      </button>`).join('')}
    </div>
    ${days.some(day => day.sessions) ? `<p class="analytics-comparison">${change === null ? 'Brak wartości w poprzednim okresie' : `<strong>${difference > 0 ? '+' : ''}${fmt(difference)}${activityMetrics[activityMetric].unit} (${change > 0 ? '+' : ''}${change}%)</strong> względem poprzednich ${activityRange} dni`}</p>
    <div class="analytics-reading" id="activity-reading" tabindex="-1" aria-live="polite">${activityDayText(days[selected],activityMetric)}</div>
    <div class="analytics-plot">
      <div class="analytics-axis" aria-hidden="true"><span>${fmt(ceiling)}</span><span>${fmt(ceiling/2)}</span><span>0</span></div>
      <div class="analytics-bars" aria-hidden="true" title="Dotknij wykresu, aby wybrać dzień" style="--days:${days.length}">
        ${days.map((day,i) => `<span data-bar-day="${day.key}" class="${i===selected?'is-active':''}" style="--height:${day[activityMetric]/ceiling*100}%;--i:${i}"></span>`).join('')}
      </div>
      <span></span><div class="analytics-dates">${labels.map(day=>`<span>${activityDate(day.date)}</span>`).join('')}</div>
    </div>
    <label class="analytics-slider" for="activity-day">Przejrzyj dni
      <input id="activity-day" type="range" min="0" max="${days.length-1}" value="${selected}" aria-valuetext="${activityDayText(days[selected],activityMetric)}">
    </label>` : '<p class="analytics-empty">Brak zapisanych treningów w tym okresie. Po ukończeniu treningu jego wyniki pojawią się tutaj.</p>'}
    <p class="analytics-footnote">Objętość to suma ciężaru × powtórzenia w zapisanych seriach.</p>
  </section>`;
}
function consistencyPanel() {
  const days = recentActivity(30);
  const active = days.filter(day => day.sessions > 0).length;
  const blanks = (days[0].date.getDay() + 6) % 7;
  return `<section class="tile consistency-panel">
    <div class="analytics-heading"><h2 class="section-title">Ostatnie 30 dni</h2><strong>${active}/30 dni aktywnych</strong></div>
    <div class="consistency-weekdays" aria-hidden="true">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(day=>`<span>${day}</span>`).join('')}</div>
    <ol class="consistency-grid" aria-label="Liczba treningów w każdym z ostatnich 30 dni">
      ${'<li class="consistency-blank" aria-hidden="true"></li>'.repeat(blanks)}
      ${days.map(day => `<li class="${day.sessions?'has-session':''}" title="${activityDate(day.date,true)} · Treningi: ${day.sessions}"><span class="sr-only">${activityDate(day.date,true)} · Treningi: ${day.sessions}</span></li>`).join('')}
    </ol>
    <div class="analytics-dates"><span>${activityDate(days[0].date)}</span><span>Dzisiaj</span></div>
  </section>`;
}
function exerciseVolumePanel() {
  const days = recentActivity(activityRange);
  const totals = new Map();
  for (const session of store.sessions) {
    const key = dateKey(session.date);
    if (key < days[0].key || key > days.at(-1).key) continue;
    for (const set of session.sets || []) {
      const current = totals.get(set.exercise) || {volume:0,sets:0};
      current.volume += set.weight * set.reps;
      current.sets++;
      totals.set(set.exercise,current);
    }
  }
  const leaders = [...totals].sort((a,b) => b[1].volume-a[1].volume || b[1].sets-a[1].sets).slice(0,5);
  if (!leaders.length) return '';
  const max = Math.max(1,leaders[0][1].volume);
  return `<section class="tile exercise-volume">
    <div class="analytics-heading"><h2 class="section-title">Objętość według ćwiczeń</h2><span>${activityRange} dni</span></div>
    <ol>${leaders.map(([id,item])=>`<li><div><strong>${esc(EX[id]?.name || id)}</strong><span>${fmt(item.volume)} kg · Serie: ${item.sets}</span></div><div class="exercise-volume-track" aria-hidden="true"><span style="--height:${item.volume/max*100}%"></span></div></li>`).join('')}</ol>
  </section>`;
}

function exerciseThumb(id){return `<span class="mini-photo"><img loading="lazy" src="${photoSrc(id,0)}" alt="" onerror="this.style.display='none'"></span>`}
function lastBest(id){const nums=store.sessions.flatMap(s=>(s.sets||[]).filter(x=>x.exercise===id).map(x=>Number(x.weight)||0));return nums.length?Math.max(...nums):0}
function selectedPlanButtons(){
  return `<div class="plans-switch" role="group" aria-label="Wybór planu">
    ${PLANS.map(plan => {
      const current = plan.id === store.selectedPlan;
      const sets = plan.ex.reduce((sum, id) => sum + (EX[id]?.sets || 0), 0);
      return `<button class="plan-pill ${current ? 'chosen' : ''}" data-plan="${esc(plan.id)}" aria-pressed="${current}">
        <strong>${esc(plan.name)}</strong><small>Ćwiczenia ${plan.ex.length} · Serie ${sets}</small>
      </button>`;
    }).join('')}
  </div>`;
}
function planList(p){return `<div class="exercise-rows">${p.ex.map((id,i)=>`<div class="exercise-row"><button class="exercise-thumb-button" data-details="${id}" aria-label="Pokaż opis ćwiczenia">${exerciseThumb(id)}</button><span class="grow"><strong>${esc(EX[id].name)}</strong><small>${EX[id].sets} × ${EX[id].min}–${EX[id].max} · ${EX[id].group}</small></span><button class="exercise-detail-action" data-details="${id}" aria-label="Informacje o ćwiczeniu">↗</button><span class="line-value">${currentWeight(id)?fmt(currentWeight(id))+' kg':'—'}</span></div>`).join('')}</div>`}
function editPlan(){openPlanEditor(store.selectedPlan)}
function savePlanEdit(){savePlanEditor()}
function resetReadyPlan(){const p=PLANS.find(x=>x.id===store.selectedPlan);if(!p||!DEFAULT_PLAN_EX[p.id])return toast('To plan własny');p.ex=[...DEFAULT_PLAN_EX[p.id]];delete store.planEdits[p.id];save();closeModal();render();toast('Przywrócono gotowy plan')}
function sessionDetail(sessionId,row){const s=store.sessions.find(x=>String(x.id)===String(sessionId));if(!s)return;
  const title = row?.querySelector('strong');
  const transition = window.gymtrackSessionTransition;
  const animate = title && transition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const titleId = 'session-' + sessionId;
  const show = () => {
    openModal(`<p class="eyebrow">HISTORIA TRENINGU</p><h2 data-flip-id="${esc(titleId)}">${esc(planBy(s.plan).name)}</h2><p>${new Date(s.date).toLocaleString('pl-PL')} · ${s.duration} min</p><div class="session-detail">${(s.sets||[]).map((x,i)=>`<div class="detail-row"><span>${i+1}. ${esc(EX[x.exercise]?.name||x.exercise)}</span><strong>${fmt(x.weight)} kg × ${x.reps}</strong></div>`).join('')}</div><div class="modal-row"><button class="primary-btn" data-close-modal>Zamknij</button></div>`);
    return $('modal-title');
  };
  if (animate) {
    title.dataset.flipId = titleId;
    transition(title,show);
    delete title.dataset.flipId;
  } else show();
}
function lastSessions(n=5){return [...store.sessions].reverse().slice(0,n).map(s=>`<button class="history-line" data-session="${esc(s.id)}"><div><strong>${esc(planBy(s.plan).name)}</strong><small>${new Date(s.date).toLocaleDateString('pl-PL',{day:'numeric',month:'short'})} · ${(s.sets||[]).length} serii</small></div><span>↗</span></button>`).join('')||`<p class="empty-text">Jeszcze brak ukończonych treningów.</p>`}
function repsChart(id){const sessions=store.sessions.map(s=>({date:s.date,sets:(s.sets||[]).filter(x=>x.exercise===id)})).filter(s=>s.sets.length);const values=sessions.map(s=>({date:s.date,value:Math.max(...s.sets.map(x=>Number(x.reps)||0))}));return linePlot(values,'powt.')}
function linePlot(data,unit){if(!data.length)return `<div class="chart-empty">Wykres pojawi się po pierwszym zapisanym treningu.</div>`;const w=350,h=142,pad=18;const values=data.map(x=>x.value),min=Math.max(0,Math.min(...values)-3),max=Math.max(...values)+3;const pts=data.map((r,i)=>({x:pad+(w-pad*2)*(data.length===1?.5:i/(data.length-1)),y:12+(h-35)*(1-(r.value-min)/(max-min||1)),v:r.value}));const path=pts.map((p,i)=>`${i?'L':'M'}${p.x} ${p.y}`).join(' ');return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Wykres ${unit}"><defs><linearGradient id="fadeLine" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f5f5f5" stop-opacity=".30"/><stop offset="1" stop-color="#f5f5f5" stop-opacity="0"/></linearGradient></defs><path d="${path} L${pts.at(-1).x} ${h-8} L${pts[0].x} ${h-8} Z" fill="url(#fadeLine)"/><path d="${path}" fill="none" stroke="#f5f5f5" stroke-width="2.5" stroke-linecap="round"/>${pts.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#f5f5f5"/>`).join('')}</svg>`}

function render(){
  const oldScreen = renderedScreen;
  const changed = oldScreen !== screen;
  renderedScreen = screen;
  const tabIndex = id => nav.findIndex(([key]) => key === (id === 'workout' ? 'home' : id));
  renderNav();
  $('top-date').textContent = new Intl.DateTimeFormat('pl-PL',{weekday:'short',day:'numeric',month:'short'}).format(new Date());
  const app = $('app');
  app.dataset.screen = screen;
  app.innerHTML = screen === 'library' ? libraryScreen() : screen === 'calendar' ? calendarScreen()
    : screen === 'progress' ? progressScreen() : store.active && screen === 'workout' ? workoutScreen() : homeScreen();
  const body = app.firstElementChild;
  if (changed && body) {
    body.classList.add('screen-enter');
    body.style.setProperty('--screen-slide', oldScreen ? `${Math.sign(tabIndex(screen)-tabIndex(oldScreen))*14}px` : '0px');
  }
  syncRestPreset();
  updateTimerUI();
}

function changeWorkoutModal(){if(!store.active)return navTo('home');const a=store.active;openModal(`<p class="eyebrow">ZMIANA TRENINGU</p><h2>Jaki trening robimy?</h2><p>Obecny: ${planBy(a.plan).name}. Wybierz właściwy plan. Ukończone i zapisane wcześniej treningi pozostaną w historii.</p><div class="change-plan-list">${PLANS.map(p=>`<button type="button" class="change-plan-option ${p.id===a.plan?'is-current':''}" data-change-to="${p.id}"><span>${esc(p.name)}<small>${p.ex.length} ćwiczeń</small></span><span>${p.id===a.plan?'AKTUALNY':'→'}</span></button>`).join('')}</div>${a.sets.length?`<p class="change-warning">Uwaga: masz już zapisane ${a.sets.length} serie w trwającym treningu. Zmiana planu usunie tylko te niezakończone serie.</p>`:''}<div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button></div>`)}
function confirmChangeWorkout(planId){if(!store.active)return startWorkout(planId);if(planId===store.active.plan){closeModal();return navTo('workout')}const a=store.active,p=planBy(planId);openModal(`<p class="eyebrow">ZMIANA PLANU</p><h2>Zamienić trening na ${esc(p.name)}?</h2><p>${a.sets.length?`Zapisane w bieżącej, niezakończonej sesji ${a.sets.length} serie zostaną usunięte. `:'Nie masz jeszcze zapisanych serii. '}Wcześniejsze ukończone sesje i zapamiętane ciężary pozostaną bez zmian.</p><div class="modal-row"><button class="ghost-btn" data-change-workout>Inny plan</button><button class="primary-btn" data-confirm-change="${p.id}">Tak, zmień plan</button></div>`)}
function performChangeWorkout(planId){const p=PLANS.find(p=>p.id===planId);if(!p||!store.active)return;store.active={plan:planId,start:store.active.start,sets:[]};store.selectedPlan=planId;exIndex=0;pose=0;timerReset();closeModal();navTo('workout');toast('Zmieniono na '+p.name);const missing=p.ex.filter(id=>store.weights[id]?.weight===undefined);if(missing.length){openModal(`<p class="eyebrow">CIĘŻARY NOWEGO PLANU</p><h2>Ustaw ciężary robocze</h2><p>Nowe ćwiczenia możesz uzupełnić teraz albo podczas treningu.</p><div class="modal-stack">${missing.map(id=>`<div class="field"><label for="load-${esc(id)}">${esc(EX[id].name)} (${esc(EX[id].unit)})</label><input id="load-${esc(id)}" inputmode="decimal" required type="number" min="0" max="1000" step="any" value="0" data-new-weight="${esc(id)}"></div>`).join('')}</div><div class="modal-row"><button class="ghost-btn" data-close-modal>Później</button><button class="primary-btn" data-save-new-weights>Zapisz</button></div>`);}}
function saveNewWeights(){const inputs=[...document.querySelectorAll('[data-new-weight]')];if(!inputs.every(input=>input.reportValidity())){toast('Sprawdź wpisane ciężary');return}for(const el of inputs){store.weights[el.dataset.newWeight]={weight:Number(el.value),updated:new Date().toISOString()}}save();closeModal();render();toast('Zapisano ciężary')}
function startWorkout(planId){ if(!planBy(planId).ex.length)return toast('Dodaj ćwiczenia do planu przed rozpoczęciem'); if(store.active){if(store.active.plan===planId){navTo('workout');return}return confirmChangeWorkout(planId)} const p=planBy(planId); const missing=p.ex.filter(id=>store.weights[id]?.weight===undefined); if(missing.length){ openModal(`<h2>Ustaw ciężary początkowe</h2><p>Wpisz obciążenia startowe. Później łatwo je zmienisz podczas treningu.</p><div class="modal-stack">${missing.map(id=>`<div class="field"><label for="load-${esc(id)}">${esc(EX[id].name)} (${esc(EX[id].unit)})</label><input id="load-${esc(id)}" inputmode="decimal" required type="number" min="0" step="any" value="0" data-initial-weight="${id}"></div>`).join('')}</div><div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button><button class="primary-btn" data-confirm-weights="${planId}">Rozpocznij</button></div>`); return; }
 store.active={plan:planId,start:new Date().toISOString(),sets:[]}; exIndex=0; pose=0; save(); navTo('workout'); toast('Trening rozpoczęty'); }
function confirmWeights(planId){ const inputs = [...document.querySelectorAll('[data-initial-weight]')]; if (!inputs.every(input => input.reportValidity())) return; inputs.forEach(input=>{ store.weights[input.dataset.initialWeight]={weight:Number(input.value)||0,updated:new Date().toISOString()}; }); closeModal(); store.active={plan:planId,start:new Date().toISOString(),sets:[]}; exIndex=0; pose=0; save(); navTo('workout'); toast('Zapisano ciężary i uruchomiono trening'); }
let modalTrigger;
function updateScrollFade(element){
  const overflow=element.scrollHeight>element.clientHeight+1;
  element.classList.toggle('scroll-fade-overflow',overflow);
  element.classList.toggle('scroll-fade-top',overflow&&element.scrollTop>1);
  element.classList.toggle('scroll-fade-bottom',overflow&&element.scrollTop+element.clientHeight<element.scrollHeight-1);
}
function prepareScrollFades(dialog){
  const elements=[dialog,...dialog.querySelectorAll('.edit-checks,.session-detail,.change-plan-list,.editor-exercises,#picker-results')];
  for(const element of elements){
    if(!element.dataset.scrollFadeBound){
      element.addEventListener('scroll',()=>updateScrollFade(element),{passive:true});
      element.dataset.scrollFadeBound='true';
    }
    updateScrollFade(element);
  }
}
function openModal(html){
  const layer = $('modal-layer');
  const dialog = $('modal');
  if (layer.classList.contains('hidden')) modalTrigger = document.activeElement;
  dialog.innerHTML = html;
  const heading = dialog.querySelector('h2, h3');
  if (heading) heading.id = 'modal-title';
  dialog.tabIndex = -1;
  layer.classList.remove('hidden');
  document.querySelector('.app-shell').inert = true;
  prepareScrollFades(dialog);
  dialog.focus();
}
function closeModal(){
  if ($('modal-layer').classList.contains('hidden')) return;
  $('modal-layer').classList.add('hidden');
  document.querySelector('.app-shell').inert = false;
  (modalTrigger?.isConnected ? modalTrigger : $('app')).focus();
  modalTrigger = null;
}
$('modal-layer').addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
  }
  if (event.key !== 'Tab') return;
  const controls = [...$('modal').querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]')].filter(el => el.getClientRects().length);
  const first = controls[0];
  const last = controls.at(-1);
  if (!first || (event.shiftKey && (document.activeElement === first || document.activeElement === $('modal'))) ||
      (!event.shiftKey && document.activeElement === last)) {
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }
});
function adjustWeight(id){ openModal(`<h2>${esc(EX[id].name)}</h2><p>Ta wartość stanie się domyślnym ciężarem dla kolejnych serii tego ćwiczenia.</p><div class="field"><label>Ciężar (${esc(EX[id].unit)})</label><input id="adjust-weight" type="number" min="0" step="any" value="${currentWeight(id)||0}"></div><div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button><button class="primary-btn" data-save-weight="${id}">Zapisz</button></div>`); }
function saveWeight(id){ if (!$('adjust-weight').reportValidity()) return; const v=$('adjust-weight').valueAsNumber; if(!Number.isFinite(v)||v<0){return toast('Nieprawidłowy ciężar')} store.weights[id]={weight:v,updated:new Date().toISOString()}; save(); closeModal(); render(); toast('Ciężar zapisany'); }
function updateWorkoutLog(id, message){
  const done = store.active.sets.filter(set => set.exercise === id).length;
  const planned = planBy(store.active.plan).ex.reduce((sum,key) => sum + EX[key].sets, 0);
  $('next-set').textContent = `Seria ${done + 1}`;
  $('empty-set-log').hidden = done > 0;
  document.querySelector('[data-undo]').disabled = done === 0;
  const progress = Math.min(100,store.active.sets.length / Math.max(1,planned) * 100);
  $('workout-progress-fill').style.width = `${progress}%`;
  $('workout-progress-fill').parentElement.setAttribute('aria-valuenow',String(Math.round(progress)));
  const progressLabel = document.querySelector('.workout-progress-label span:last-child');
  if (progressLabel) progressLabel.textContent = `${store.active.sets.length} z ${planned} serii`;
  $('set-confirmation').textContent = message;
}
function addSet(id){
  if (!store.active) return;
  const fields = ['set-weight','set-reps','set-rir'].map($);
  for (const field of fields) {
    if (!field.validity.valid && field.closest('details')) field.closest('details').open = true;
    if (!field.reportValidity()) return;
  }
  const [weight,reps,rir] = fields.map(field => field.valueAsNumber);
  const set = {exercise:id, weight, reps, rir, date:new Date().toISOString()};
  const index = store.active.sets.filter(item => item.exercise === id).length;
  store.active.sets.push(set);
  store.weights[id] = {weight,updated:set.date};
  timerStart(true);
  $('workout-set-log').insertAdjacentHTML('beforeend',workoutSetRow(set,index,true));
  updateWorkoutLog(id,`✓ Seria ${index + 1} zapisana`);
}
function undoSet(id){
  if (!store.active) return;
  const index = store.active.sets.findLastIndex(set => set.exercise === id);
  if (index < 0) return;
  store.active.sets.splice(index,1);
  save();
  $('workout-set-log').lastElementChild?.remove();
  updateWorkoutLog(id,'Cofnięto ostatnią serię');
  if (document.querySelector('[data-undo]').disabled) document.querySelector('[data-add]').focus({preventScroll:true});
}
function finishWorkout(){ if(!store.active || !store.active.sets.length){ return toast('Najpierw zapisz przynajmniej jedną serię'); } openModal(`<h2>Zapisać trening?</h2><p>${esc(planBy(store.active.plan).name)} · ${store.active.sets.length} serii. Po zapisaniu sesja trafi do kalendarza i na wykres.</p><div class="modal-row"><button class="ghost-btn" data-close-modal>Wróć</button><button class="primary-btn" data-confirm-finish>Zapisz trening</button></div>`); }
function confirmFinish(){ const active=store.active; const duration=Math.max(1, Math.round((Date.now()-new Date(active.start).getTime())/60000)); completedWorkout={id:Date.now()+'-'+Math.random().toString(36).slice(2),plan:active.plan,planName:planBy(active.plan).name,date:new Date().toISOString(),duration,sets:active.sets}; store.sessions.push(completedWorkout); store.active=null; save(); timerReset(); closeModal(); selectedDay=dateKey(new Date()); month=new Date(new Date().getFullYear(),new Date().getMonth(),1); navTo('calendar'); }
function timerStart(reset = false){
  if (reset) timerLeft = timerTotal;
  timerUntil = Date.now() + timerLeft * 1000;
  timerRunning = true;
  save();
  updateTimerUI();
}
function timerStop(){
  if (timerRunning) timerLeft = Math.max(0, Math.min(timerTotal, Math.ceil((timerUntil - Date.now()) / 1000)));
  timerRunning = false;
  timerUntil = null;
  save();
  updateTimerUI();
}
function timerReset(){
  timerRunning = false;
  timerUntil = null;
  timerLeft = timerTotal;
  save();
  updateTimerUI();
}
function setRestDuration(seconds){
  if (!validRest(seconds)) return;
  timerTotal = seconds;
  syncRestPreset();
  timerReset();
}
function syncRestPreset(){
  const preset = $('rest-preset');
  if (preset) preset.value = [60, 90, 120, 180].includes(timerTotal) ? String(timerTotal) : 'custom';
}
function updateTimerUI(){
  if (timerRunning) {
    timerLeft = Math.max(0, Math.min(timerTotal, Math.ceil((timerUntil - Date.now()) / 1000)));
    if (timerLeft === 0) {
      timerStop();
      toast('Koniec przerwy');
    }
  }
  const value = $('timer-value');
  const restPanel = value?.closest('.rest-panel');
  const toggle = $('timer-toggle');
  const display = `${String(Math.floor(timerLeft / 60)).padStart(2, '0')}:${String(timerLeft % 60).padStart(2, '0')}`;
  if (value && value.textContent !== display) value.textContent = display;
  if (restPanel) restPanel.style.setProperty('--timer-progress', `${timerLeft / timerTotal * 100}%`);
  const label = timerRunning ? 'Wstrzymaj odliczanie' : timerLeft > 0 && timerLeft < timerTotal ? 'Wznów odliczanie' : 'Uruchom stoper';
  if (toggle && toggle.textContent !== label) toggle.textContent = label;
}
function editRestDuration(){
  openModal(`<h2>Własny czas przerwy</h2>
    <form id="rest-form">
      <div class="field"><label for="rest-seconds">Czas w sekundach (1–3599)</label>
      <input id="rest-seconds" name="seconds" type="number" inputmode="numeric" min="1" max="3599" required value="${timerTotal}"></div>
      <div class="modal-row"><button type="button" class="ghost-btn" data-close-modal>Anuluj</button>
      <button class="primary-btn">Ustaw czas</button></div>
    </form>`);
}
document.addEventListener('submit', event => {
  if (event.target.id !== 'rest-form') return;
  event.preventDefault();
  setRestDuration($('rest-seconds').valueAsNumber);
  closeModal();
});
document.addEventListener('click', event => {
  const plot = event.target.closest('.analytics-bars');
  if (!plot) return;
  const slider = $('activity-day');
  const box = plot.getBoundingClientRect();
  const index = Math.floor((event.clientX - box.left) / box.width * activityRange);
  slider.value = Math.max(0, Math.min(activityRange - 1,index));
  slider.dispatchEvent(new Event('input',{bubbles:true}));
});
document.addEventListener('input', event => {
  if (event.target.id !== 'activity-day') return;
  const index = event.target.valueAsNumber;
  const day = recentActivity(activityRange)[index];
  if (!day) return;
  activityDay = day.key;
  const reading = activityDayText(day, activityMetric);
  $('activity-reading').textContent = reading;
  event.target.setAttribute('aria-valuetext',reading);
  document.querySelectorAll('.analytics-bars > span').forEach((bar,i) => bar.classList.toggle('is-active', i === index));
});
function handleClick(e){ const btn=e.target.closest('button'); if(!btn) return;
  if (btn.hasAttribute('data-recap-progress') && completedWorkout) {
    activityDay = dateKey(completedWorkout.date);
    activityMetric = 'volume';
    navTo('progress');
    const reading = $('activity-reading');
    if (reading) {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      reading.focus({preventScroll:true});
      reading.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
      reading.closest('.analytics-panel').classList.add('from-recap');
    }
    return;
  }
  if (btn.dataset.exerciseMetric) {
    exerciseMetric = btn.dataset.exerciseMetric;
    const panel = btn.closest('.tile');
    panel.outerHTML = exerciseTrendPanel();
    document.querySelector('[data-exercise-metric="' + exerciseMetric + '"]')?.focus({preventScroll:true});
    return;
  }
  if (btn.dataset.activityRange || btn.dataset.activityMetric) {
    if (btn.dataset.activityRange) activityRange = Number(btn.dataset.activityRange);
    if (btn.dataset.activityMetric) activityMetric = btn.dataset.activityMetric;
    const selector = btn.dataset.activityRange
      ? '[data-activity-range="' + activityRange + '"]'
      : '[data-activity-metric="' + activityMetric + '"]';
    const panel = document.querySelector('.analytics-panel');
    const previous = new Map([...panel.querySelectorAll('[data-bar-day]')].map(bar => [bar.dataset.barDay,bar.getBoundingClientRect()]));
    const next = document.createElement('template');
    next.innerHTML = activityPanel();
    panel.replaceChildren(...next.content.firstElementChild.children);
    panel.classList.add('chart-updated');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.querySelectorAll('[data-bar-day]').forEach(bar => {
        const before = previous.get(bar.dataset.barDay);
        const after = bar.getBoundingClientRect();
        bar.animate([
          {transform:`translateX(${before ? before.x-after.x : 0}px) scaleY(${before ? before.height/after.height : .1})`,opacity:before?1:.35},
          {transform:'translateX(0) scaleY(1)',opacity:1}
        ],{duration:260,easing:'cubic-bezier(.16,.76,.25,1)'});
      });
    }
    const exercisePanel = document.querySelector('.exercise-volume');
    if (exercisePanel) exercisePanel.remove();
    document.querySelector('.consistency-panel').insertAdjacentHTML('afterend',exerciseVolumePanel());
    document.querySelector(selector)?.focus({preventScroll:true});
    return;
  }
  if (btn.hasAttribute('data-edit-rest')) return editRestDuration();
  if (btn.dataset.weightStep) {
    const field = $('set-weight');
    const weight = Number.isFinite(field.valueAsNumber) ? field.valueAsNumber : 0;
    field.value = Math.max(0, Math.round((weight + Number(btn.dataset.weightStep)) * 100) / 100);
    return;
  }
  if (btn.hasAttribute('data-export-backup')) return exportBackup();
  if (btn.hasAttribute('data-import-backup')) return $('backup-file').click();
  if (btn.hasAttribute('data-confirm-import')) return restoreBackup();
 if(btn.dataset.achPage){const stats=achievementStats(),length=ACHIEVEMENTS.filter(a=>(achievementCategory==='all'||a.category===achievementCategory)&&(achievementStatus==='all'||(achievementStatus==='unlocked'?stats[a.category]>=a.target:stats[a.category]<a.target))).length;const max=Math.max(0,Math.ceil(length/25)-1);achievementPage=Math.min(max,Math.max(0,achievementPage+(btn.dataset.achPage==='next'?1:-1)));return render();} if(btn.dataset.nav) return navTo(btn.dataset.nav); if(btn.dataset.plan) return selectHomePlan(btn.dataset.plan); if(btn.dataset.start) return startWorkout(btn.dataset.start); if(btn.dataset.day){ selectedDay=btn.dataset.day; return render(); } if(btn.dataset.month){ month.setMonth(month.getMonth()+Number(btn.dataset.month)); selectedDay=dateKey(new Date(month.getFullYear(), month.getMonth(), 1)); return render(); } if(btn.dataset.pose!==undefined){ pose=Number(btn.dataset.pose); return render(); } if(btn.dataset.adjust) return adjustWeight(btn.dataset.adjust); if(btn.dataset.saveWeight) return saveWeight(btn.dataset.saveWeight); if(btn.dataset.add) return addSet(btn.dataset.add); if(btn.dataset.undo) return undoSet(btn.dataset.undo); if(btn.dataset.prevEx!==undefined || btn.hasAttribute('data-prev-ex')){ exIndex=Math.max(0, exIndex-1); store.active.exerciseIndex=exIndex; save(); pose=0; return render(); } if(btn.dataset.nextEx!==undefined || btn.hasAttribute('data-next-ex')){ const p=planBy(store.active.plan); exIndex=Math.min(p.ex.length-1, exIndex+1); store.active.exerciseIndex=exIndex; save(); pose=0; return render(); } if(btn.dataset.timer==='toggle'){ if(timerRunning) timerStop(); else timerStart(timerLeft===0); return; } if(btn.dataset.timer==='reset') return timerReset(); if(btn.dataset.finish!==undefined || btn.hasAttribute('data-finish')) return finishWorkout(); if(btn.dataset.confirmFinish!==undefined) return confirmFinish(); if(btn.dataset.closeModal!==undefined || btn.hasAttribute('data-close-modal')) return closeModal(); if(btn.dataset.confirmWeights) return confirmWeights(btn.dataset.confirmWeights); }
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-back-home')){e.stopImmediatePropagation();navTo('home')}else if(b.hasAttribute('data-change-workout')){e.stopImmediatePropagation();changeWorkoutModal()}else if(b.dataset.changeTo){e.stopImmediatePropagation();confirmChangeWorkout(b.dataset.changeTo)}else if(b.dataset.confirmChange){e.stopImmediatePropagation();performChangeWorkout(b.dataset.confirmChange)}else if(b.hasAttribute('data-save-new-weights')){e.stopImmediatePropagation();saveNewWeights()}},true);
document.addEventListener('click', handleClick);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-edit-plan'))editPlan();if(b.hasAttribute('data-save-plan'))savePlanEdit();if(b.hasAttribute('data-reset-plan'))resetReadyPlan();if(b.dataset.session)sessionDetail(b.dataset.session,b);});
document.addEventListener('change', e=>{ if(e.target.id==='rest-preset'){ const value=e.target.value; if(value==='custom'){ syncRestPreset(); editRestDuration(); } else setRestDuration(Number(value)); } if(e.target.id==='chart-exercise'){ chartExercise=e.target.value; render(); } if(e.target.id==='achievement-category'){ achievementCategory=e.target.value;achievementPage=0;render(); } if(e.target.id==='achievement-status'){ achievementStatus=e.target.value;achievementPage=0;render(); } });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
$('modal-layer').addEventListener('click',e=>{if(e.target.hasAttribute('data-close-modal'))closeModal()});
window.addEventListener('scroll', ()=>{ const y=window.scrollY; document.querySelector('.chrome-orb')?.style.setProperty('transform', `translate3d(${Math.sin(y*0.01)*8}px, ${y*0.05}px, 0)`); document.querySelector('.chrome-star')?.style.setProperty('transform', `translate3d(${Math.cos(y*0.012)*10}px, ${-y*0.04}px, 0) rotate(${y*0.03}deg)`); }, {passive:true});
setInterval(updateTimerUI, 250);




// Full catalog of photographed exercises: loaded on demand from free-exercise-db.
const CATALOG_URL='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';
const MUSCLES={chest:'klatka piersiowa',lats:'mięśnie najszersze grzbietu','middle back':'środek pleców','lower back':'dolne plecy',shoulders:'barki',biceps:'biceps',triceps:'triceps',forearms:'przedramiona',quadriceps:'czworogłowe uda',hamstrings:'dwugłowe uda',glutes:'pośladki',calves:'łydki',abdominals:'brzuch',abductors:'odwodziciele bioder',adductors:'przywodziciele uda',traps:'kaptury',neck:'szyja','full body':'całe ciało'};
const EQUIP={barbell:'sztanga',dumbbell:'hantle',cable:'wyciąg',machine:'maszyna','body only':'masa ciała',kettlebells:'kettlebell',bands:'gumy',other:'inne','medicine ball':'piłka lekarska','exercise ball':'piłka gimnastyczna','foam roll':'roller','e-z curl bar':'gryf łamany'};
const muscleText=x=>(x||[]).map(y=>MUSCLES[y]||y).join(', ')||'Brak danych';
let catalog=[],catalogLoading=false,catalogError='',catalogSearch='',catalogMuscle='all',catalogPage=0;
let editorPlan='',editorExercises=[],editorSearch='',editorPage=0;
const catalogId=raw=>'db:'+raw;
function catalogRecord(raw){return {id:catalogId(raw.id),name:raw.name||raw.id.replaceAll('_',' '),raw,photo:raw.id,images:raw.images||[],muscles:raw.primaryMuscles||[],secondary:raw.secondaryMuscles||[],instructions:raw.instructions||[],equipment:raw.equipment||'',category:raw.category||''};}
function normalizedExercise(rec){const main=rec.muscles?.[0]||'';const unit=rec.equipment==='dumbbell'?'kg na hantel':rec.equipment==='body only'?'kg dodatkowe':'kg';return {name:rec.name,group:muscleText(rec.muscles),sets:3,min:8,max:12,step:rec.equipment==='dumbbell'?1:2.5,unit,photo:rec.photo,images:rec.images,muscles:rec.muscles,secondary:rec.secondary,instructions:rec.instructions,equipment:rec.equipment,tip:'Kontroluj ruch i nie zwiększaj ciężaru kosztem techniki. Zatrzymaj serię, gdy tracisz kontrolę.',category:rec.category};}
function ensureExercise(id){if(EX[id])return true;const rec=catalog.find(x=>x.id===id);if(!rec)return false;store.extraExercises[id]=normalizedExercise(rec);EX[id]=store.extraExercises[id];return true;}
async function loadCatalog(){if(catalog.length||catalogLoading)return;catalogLoading=true;catalogError='';render();try{const r=await fetch(CATALOG_URL,{cache:'force-cache'});if(!r.ok)throw new Error('HTTP '+r.status);const arr=await r.json();catalog=arr.filter(x=>Array.isArray(x.images)&&x.images.length>0).map(catalogRecord);if(!catalog.length)throw new Error('Brak fotografii w bazie');}catch(e){catalogError='Nie udało się pobrać pełnej biblioteki. Sprawdź internet i spróbuj ponownie.';console.warn(e)}finally{catalogLoading=false; if(screen==='library')render();}}
function filteredCatalog(){const search=catalogSearch.trim().toLowerCase();return catalog.filter(x=>(catalogMuscle==='all'||x.muscles?.includes(catalogMuscle))&&(!search||[x.name,x.group,x.equipment,x.photo,...(x.muscles||[])].join(' ').toLowerCase().includes(search)));}
function catalogImage(rec,idx){const path=rec.images[idx]||rec.images[0];return path?'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'+path.split('/').map(encodeURIComponent).join('/') : ''}
function photoPair(images,label){return `<div class="detail-photos">${images.map((url,i)=>`<figure><img loading="lazy" src="${esc(url)}" alt="${esc(label)} – ${i===0?'pozycja początkowa':'pozycja końcowa'}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>Zdjęcie niedostępne</span><figcaption>${i===0?'Początek':'Koniec'} ruchu</figcaption></figure>`).join('')}</div>`;}
function detailExercise(id){const ex=EX[id]||catalog.find(x=>x.id===id);if(!ex)return toast('Nie znaleziono ćwiczenia');const urls=EX[id]?[photoSrc(id,0),photoSrc(id,1)]:[catalogImage(ex,0),catalogImage(ex,1)];const primary=ex.muscles?.length?muscleText(ex.muscles):ex.group;const secondary=muscleText(ex.secondary);
const instr=ex.instructions||[];const generated=`Ćwiczenie angażuje przede wszystkim: ${primary}. ${ex.secondary?.length?'Pomocniczo pracują: '+secondary+'.':''} Dobierz obciążenie pozwalające na kontrolowany zakres ruchu.`;
openModal(`<p class="eyebrow">ATLAS ĆWICZEŃ</p><h2>${esc(ex.name)}</h2>${photoPair(urls,ex.name)}<div class="detail-section"><strong>Partie mięśni</strong><p>${esc(primary)}</p>${ex.secondary?.length?`<p>Pomocnicze: ${esc(secondary)}</p>`:''}</div><div class="detail-section"><strong>Opis</strong><p>${esc(generated)}</p></div><div class="detail-section"><strong>✦ Pro Tip</strong><p>${esc(ex.tip||'Kontroluj ruch, oddychaj spokojnie i nie szarp obciążenia.')}</p></div>${instr.length?`<details class="source-instructions"><summary>Instrukcja krok po kroku (oryginalna, EN)</summary><ol>${instr.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></details>`:''}<div class="modal-row"><button class="ghost-btn" data-close-modal>Zamknij</button>${editorPlan?`<button class="primary-btn" data-add-editor="${esc(id)}">Dodaj do planu</button>`:''}</div>`);}
function libraryScreen(){const filtered=filteredCatalog(),pages=Math.ceil(filtered.length/24),entries=filtered.slice(catalogPage*24,catalogPage*24+24),list=entries.map(x=>`<button class="library-item" data-details="${esc(x.id)}"><img loading="lazy" src="${esc(catalogImage(x,0))}" alt="" onerror="this.style.visibility='hidden'"><span><strong>${esc(x.name)}</strong><small>${esc(muscleText(x.muscles))} · ${esc(EQUIP[x.equipment]||x.equipment||'')}</small></span><span>↗</span></button>`).join('');return `<div class="screen motion"><div class="page-heading"><h1>Ćwiczenia</h1></div><section class="tile"><label class="library-search-label" for="library-query">Szukaj ćwiczenia</label><input class="library-search" id="library-query" placeholder="Nazwa angielska lub grupa mięśni" value="${esc(catalogSearch)}" autocomplete="off"><select id="library-muscle" aria-label="Partia mięśni" class="library-select"><option value="all">Wszystkie partie</option>${Object.entries(MUSCLES).map(([key,n])=>`<option value="${esc(key)}" ${catalogMuscle===key?'selected':''}>${esc(n)}</option>`).join('')}</select><div id="library-results">${catalogLoading?'<p class="empty-text">Ładowanie pełnego katalogu…</p>':catalogError?`<p class="empty-text">${catalogError}</p><button class="ghost-btn" data-retry-catalog>Spróbuj ponownie</button>`:catalog.length?`<p class="library-count">${filtered.length} ćwiczeń ze zdjęciami</p>${list||'<p class="empty-text">Brak wyników wyszukiwania.</p>'}<div class="catalog-pagination"><button class="ghost-btn" data-catalog-prev ${catalogPage===0?'disabled':''}>←</button><span>${pages?catalogPage+1:0} / ${pages}</span><button class="ghost-btn" data-catalog-next ${catalogPage>=pages-1?'disabled':''}>→</button></div>`:'<p class="empty-text">Otwórz bibliotekę, aby pobrać katalog zdjęć.</p>'}</div></section></div>`;}
function libraryResultUpdate(){const el=$('library-results');if(!el)return;const filtered=filteredCatalog(),pages=Math.ceil(filtered.length/24);catalogPage=Math.min(catalogPage,Math.max(0,pages-1));el.innerHTML=catalogLoading?'<p class="empty-text">Ładowanie…</p>':catalogError?`<p class="empty-text">${catalogError}</p><button class="ghost-btn" data-retry-catalog>Ponów</button>`:catalog.length?`<p class="library-count">${filtered.length} ćwiczeń ze zdjęciami</p>${filtered.slice(catalogPage*24,catalogPage*24+24).map(x=>`<button class="library-item" data-details="${esc(x.id)}"><img loading="lazy" src="${esc(catalogImage(x,0))}" alt="" onerror="this.style.visibility='hidden'"><span><strong>${esc(x.name)}</strong><small>${esc(muscleText(x.muscles))}</small></span><span>↗</span></button>`).join('')||'<p class="empty-text">Brak wyników</p>'}<div class="catalog-pagination"><button class="ghost-btn" data-catalog-prev ${catalogPage===0?'disabled':''}>←</button><span>${catalogPage+1} / ${pages}</span><button class="ghost-btn" data-catalog-next ${catalogPage>=pages-1?'disabled':''}>→</button></div>`:'<p class="empty-text">Brak biblioteki</p>';}
function openLibrary(){ navTo('library'); }
function createPlan(){openModal(`<p class="eyebrow">NOWY TRENING</p><h2>Utwórz własny plan</h2><p>Nazwij trening i dobierz do niego ćwiczenia z biblioteki.</p><div class="modal-stack"><div class="field"><label for="new-plan-name">Nazwa planu</label><input id="new-plan-name" name="plan-name" autocomplete="off" maxlength="45" placeholder="Np. Push / Pull / Legs"></div><div class="field"><label for="new-plan-desc">Opis (opcjonalnie)</label><input id="new-plan-desc" name="plan-description" autocomplete="off" maxlength="100" placeholder="Np. Plecy i biceps"></div></div><div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button><button class="primary-btn" data-confirm-create-plan>Utwórz i edytuj</button></div>`);}
function confirmCreatePlan(){const name=$('new-plan-name')?.value.trim(),desc=$('new-plan-desc')?.value.trim();if(!name)return toast('Wpisz nazwę planu');const id='custom-'+Date.now();const plan={id,name,desc:desc||'Własny plan treningowy',ex:[]};PLANS.push(plan);store.customPlans.push(plan);store.selectedPlan=id;store.archivedPlanNames[id]=name;save();closeModal();render();openPlanEditor(id);}
function openPlanEditor(id){const p=PLANS.find(x=>x.id===id);if(!p)return toast('Brak planu');if(store.active?.plan===id)return toast('Zakończ aktywny trening przed edycją tego planu');editorPlan=id;editorExercises=[...p.ex];editorSearch='';editorPage=0;renderPlanEditor();}
function renderPlanEditor(){const p=PLANS.find(x=>x.id===editorPlan);if(!p)return;openModal(`<p class="eyebrow">KREATOR TRENINGU</p><h2>${esc(p.name)}</h2><p>Układaj kolejność, usuwaj i dodawaj ćwiczenia z bazy.</p><div class="editor-exercises">${editorExercises.map((id,i)=>`<div class="editor-row"><span class="editor-index">${i+1}.</span><span class="editor-title">${esc(EX[id]?.name||id)}<small>${EX[id]?.sets||3} × ${EX[id]?.min||8}–${EX[id]?.max||12}</small></span><button data-editor-move="${i}:up" aria-label="Wyżej">↑</button><button data-editor-move="${i}:down" aria-label="Niżej">↓</button><button data-editor-remove="${esc(id)}" aria-label="Usuń">×</button></div>`).join('')||'<p class="empty-text">Plan jest pusty. Dodaj ćwiczenia z katalogu.</p>'}</div><button class="editor-add" data-open-picker>＋ Dodaj ćwiczenia</button><div class="modal-row">${DEFAULT_PLAN_EX[p.id]?'<button class="ghost-btn" data-reset-plan>Przywróć gotowy</button>':''}<button class="ghost-btn" data-editor-cancel>Anuluj</button><button class="primary-btn" data-save-plan>Zapisz plan</button></div>`);}
function savePlanEditor(){const p=PLANS.find(x=>x.id===editorPlan);if(!p)return;if(!editorExercises.length)return toast('Dodaj co najmniej jedno ćwiczenie');p.ex=[...editorExercises];store.planEdits[p.id]=[...editorExercises];const custom=store.customPlans.find(x=>x.id===p.id);if(custom)custom.ex=[...p.ex];editorPlan='';save();closeModal();render();toast('Plan zapisany');}
function cancelEditor(){editorPlan='';closeModal();}
function openExercisePicker(){if(!editorPlan)return;renderPicker();void loadCatalog().then(()=>{if($('modal').querySelector('#picker-search'))renderPicker()});}
function pickerResults(){const query=editorSearch.toLowerCase();const fixed=Object.entries(EX).filter(([id,x])=>!id.startsWith('db:')&&x.name.toLowerCase().includes(query)).map(([id,x])=>({id,name:x.name,sub:x.group,img:photoSrc(id,0)}));const downloaded=catalog.filter(x=>x.name.toLowerCase().includes(query)||muscleText(x.muscles).toLowerCase().includes(query)).slice(0,300).map(x=>({id:x.id,name:x.name,sub:muscleText(x.muscles),img:catalogImage(x,0)}));return [...fixed,...downloaded.filter(x=>!fixed.some(y=>y.id===x.id))];}
function renderPicker(){const list=pickerResults(),pages=Math.ceil(list.length/30),slice=list.slice(editorPage*30,editorPage*30+30);openModal(`<p class="eyebrow">DODAJ DO PLANU</p><h2>Wybierz ćwiczenia</h2><p>${catalogLoading?'Ładowanie ponad 800 ćwiczeń…':catalogError||'Wybieraj ćwiczenia, aby dopisać je do planu.'}</p><input id="picker-search" class="library-search" value="${esc(editorSearch)}" placeholder="Szukaj ćwiczeń…" autocomplete="off"><div id="picker-results">${slice.map(x=>`<div class="picker-item"><img loading="lazy" src="${esc(x.img)}" alt=""><span><strong>${esc(x.name)}</strong><small>${esc(x.sub)}</small></span><button data-picker-add="${esc(x.id)}" ${editorExercises.includes(x.id)?'disabled':''}>${editorExercises.includes(x.id)?'✓':'＋'}</button></div>`).join('')||'<p class="empty-text">Brak wyników.</p>'}<div class="catalog-pagination"><button class="ghost-btn" data-picker-prev ${editorPage===0?'disabled':''}>←</button><span>${pages?editorPage+1:0} / ${pages}</span><button class="ghost-btn" data-picker-next ${editorPage>=pages-1?'disabled':''}>→</button></div></div><div class="modal-row"><button class="ghost-btn" data-back-editor>← Wróć do planu</button></div>`);}
function refreshPickerList(){const results=$('picker-results');if(!results)return;const list=pickerResults(),pages=Math.ceil(list.length/30);editorPage=Math.min(editorPage,Math.max(pages-1,0));results.innerHTML=list.slice(editorPage*30,editorPage*30+30).map(x=>`<div class="picker-item"><img loading="lazy" src="${esc(x.img)}" alt=""><span><strong>${esc(x.name)}</strong><small>${esc(x.sub)}</small></span><button data-picker-add="${esc(x.id)}" ${editorExercises.includes(x.id)?'disabled':''}>${editorExercises.includes(x.id)?'✓':'＋'}</button></div>`).join('')||'<p class="empty-text">Brak wyników</p>';results.innerHTML+=`<div class="catalog-pagination"><button class="ghost-btn" data-picker-prev ${editorPage===0?'disabled':''}>←</button><span>${pages?editorPage+1:0} / ${pages}</span><button class="ghost-btn" data-picker-next ${editorPage>=pages-1?'disabled':''}>→</button></div>`;}
function removePlanAsk(){const p=PLANS.find(x=>x.id===store.selectedPlan);if(!p)return;if(store.active?.plan===p.id)return toast('Nie można usunąć trwającego treningu');if(PLANS.length<2)return toast('Nie można usunąć ostatniego planu');openModal(`<p class="eyebrow">USUWANIE PLANU</p><h2>Usunąć ${esc(p.name)}?</h2><p>Usunięty plan zniknie z wyboru. Zapisane, ukończone treningi i ich wyniki pozostaną w historii.</p><div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button><button class="primary-btn" data-confirm-delete-plan="${esc(p.id)}">Usuń plan</button></div>`);}
function deletePlan(id){const index=PLANS.findIndex(p=>p.id===id);if(index<0||PLANS.length<2)return;const p=PLANS[index];if(store.active?.plan===id)return toast('Najpierw zakończ trening');store.archivedPlanNames[id]=p.name;PLANS.splice(index,1);store.customPlans=store.customPlans.filter(x=>x.id!==id);if(!id.startsWith('custom-')&&!store.hiddenPlans.includes(id))store.hiddenPlans.push(id);delete store.planEdits[id];store.selectedPlan=PLANS[0].id;save();closeModal();render();toast('Plan usunięty — historia pozostaje');}
function restoreDefaultPlans(){for(const [id,ids] of Object.entries(DEFAULT_PLAN_EX)){if(!PLANS.some(x=>x.id===id)){const base=BUILTIN_PLANS.find(x=>x.id===id);if(base)PLANS.push({...base,ex:[...ids]});}}store.hiddenPlans=[];save();render();toast('Przywrócono gotowe plany');}
const BUILTIN_PLANS=ORIGINAL_PLANS.map(p=>({...p,ex:[...p.ex]}));
// Capture handled controls before legacy handlers.
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;let did=true;
 if(b.hasAttribute('data-library'))openLibrary();
 else if(b.hasAttribute('data-library-back'))navTo('home');
 else if(b.hasAttribute('data-retry-catalog')){catalogError='';void loadCatalog();}
 else if(b.hasAttribute('data-catalog-prev')){catalogPage=Math.max(0,catalogPage-1);libraryResultUpdate();}
 else if(b.hasAttribute('data-catalog-next')){catalogPage++;libraryResultUpdate();}
 else if(d.details)detailExercise(d.details);
 else if(b.hasAttribute('data-create-plan'))createPlan();
 else if(b.hasAttribute('data-confirm-create-plan'))confirmCreatePlan();
 else if(b.hasAttribute('data-remove-plan'))removePlanAsk();
 else if(d.confirmDeletePlan)deletePlan(d.confirmDeletePlan);
 else if(b.hasAttribute('data-restore-plans'))restoreDefaultPlans();
 else if(b.hasAttribute('data-editor-cancel'))cancelEditor();
 else if(b.hasAttribute('data-open-picker'))openExercisePicker();
 else if(b.hasAttribute('data-back-editor'))renderPlanEditor();
 else if(d.pickerAdd){if(ensureExercise(d.pickerAdd)&&!editorExercises.includes(d.pickerAdd)){editorExercises.push(d.pickerAdd);store.extraExercises[d.pickerAdd] ||= EX[d.pickerAdd];toast('Dodano do planu')}refreshPickerList();}
 else if(b.hasAttribute('data-picker-prev')){editorPage=Math.max(0,editorPage-1);refreshPickerList();}
 else if(b.hasAttribute('data-picker-next')){editorPage++;refreshPickerList();}
 else if(d.editorRemove){editorExercises=editorExercises.filter(x=>x!==d.editorRemove);renderPlanEditor();}
 else if(d.editorMove){const [num,dir]=d.editorMove.split(':'),i=Number(num),j=i+(dir==='up'?-1:1);if(j>=0&&j<editorExercises.length){[editorExercises[i],editorExercises[j]]=[editorExercises[j],editorExercises[i]];}renderPlanEditor();}
 else if(b.hasAttribute('data-save-plan'))savePlanEditor();
 else if(b.hasAttribute('data-edit-plan'))openPlanEditor(store.selectedPlan);
 else if(b.hasAttribute('data-reset-plan'))resetReadyPlan();
 else if(d.addEditor){if(ensureExercise(d.addEditor)&&!editorExercises.includes(d.addEditor))editorExercises.push(d.addEditor);renderPlanEditor();}
 else did=false;
 if(did){e.preventDefault();e.stopImmediatePropagation();}
},true);
document.addEventListener('input',e=>{if(e.target.id==='library-query'){catalogSearch=e.target.value;catalogPage=0;libraryResultUpdate()}if(e.target.id==='picker-search'){editorSearch=e.target.value;editorPage=0;refreshPickerList()}});
document.addEventListener('change',e=>{if(e.target.id==='library-muscle'){catalogMuscle=e.target.value;catalogPage=0;libraryResultUpdate()}});

const MAX_BACKUP_SIZE = 10 * 1024 * 1024;
let pendingBackup;

function validateBackup(value) {
  const record = item => item !== null && typeof item === 'object' && !Array.isArray(item);
  const number = item => Number.isFinite(item) && item >= 0;
  const text = item => typeof item === 'string';
  const date = item => text(item) && Number.isFinite(Date.parse(item));
  const id = item => text(item) && item.length > 0 && item.length <= 250 &&
    !/["<>&\u0000-\u0020]/.test(item) && !(item in Object.prototype);
  const list = (items, valid) => Array.isArray(items) && items.every(valid);
  const map = (items, valid) => record(items) && Object.entries(items).every(([key, item]) => id(key) && valid(item));
  const optional = (item, valid) => item === undefined || valid(item);
  const set = item => record(item) && id(item.exercise) && number(item.weight) &&
    Number.isInteger(item.reps) && item.reps > 0 && optional(item.rir, number) && optional(item.date, date);
  const session = item => record(item) && id(item.id) && id(item.plan) && date(item.date) &&
    number(item.duration) && list(item.sets, set) && optional(item.planName, text);
  const plan = item => record(item) && id(item.id) && text(item.name) && text(item.desc) && list(item.ex, id);
  const customExercise = item => record(item) && text(item.name) && text(item.group) &&
    [item.sets, item.min, item.max].every(n => Number.isInteger(n) && n > 0) &&
    item.max >= item.min && number(item.step) && text(item.unit) && text(item.photo) && text(item.tip) &&
    ['images', 'muscles', 'secondary', 'instructions'].every(key => optional(item[key], v => list(v, text)));

  if (!record(value) || value.format !== 'gymtrack' || value.version !== 1 || !record(value.data)) {
    throw new Error('Wybierz plik kopii GymTrack w formacie JSON.');
  }
  const data = value.data;
  if (!list(data.sessions, session) || !map(data.weights, item => record(item) && number(item.weight)) ||
      !record(data.prefs) || !validRest(data.prefs.rest) ||
      !optional(data.prefs.restLeft, item => Number.isInteger(item) && item >= 0 && item <= data.prefs.rest) ||
      !optional(data.prefs.restUntil, item => item === null || (number(item))) ||
      !(data.selectedPlan === '' || id(data.selectedPlan)) ||
      !optional(data.customPlans, item => list(item, plan)) ||
      !optional(data.hiddenPlans, item => list(item, id)) ||
      !optional(data.archivedPlanNames, item => map(item, text)) ||
      !optional(data.planEdits, item => map(item, exercises => list(exercises, id))) ||
      !optional(data.extraExercises, item => map(item, customExercise))) {
    throw new Error('Kopia zawiera nieprawidłowe dane treningowe.');
  }

  const exercises = new Set([
    ...Object.keys(EX).filter(key => !Object.hasOwn(store.extraExercises, key)),
    ...Object.keys(data.extraExercises || {})
  ]);
  if (Object.keys(data.extraExercises || {}).some(key => !key.startsWith('db:')) ||
      [...(data.customPlans || []).map(item => item.ex), ...Object.values(data.planEdits || {})]
        .some(items => !items.every(item => exercises.has(item)))) {
    throw new Error('Kopia odwołuje się do nieznanych ćwiczeń w planach.');
  }

  const plans = new Map(ORIGINAL_PLANS.map(item => [item.id, item]));
  for (const item of data.customPlans || []) {
    if (plans.has(item.id)) throw new Error('Kopia zawiera powtórzony plan.');
    plans.set(item.id, item);
  }
  for (const item of data.hiddenPlans || []) plans.delete(item);
  const active = data.active;
  if (active !== null) {
    const activePlan = record(active) && plans.get(active.plan);
    if (!activePlan || !date(active.start) || !list(active.sets, set) ||
        !(data.planEdits?.[active.plan]?.length || activePlan.ex.length)) {
      throw new Error('Kopia zawiera nieprawidłowy aktywny trening.');
    }
  }
  return data;
}

function exportBackup() {
  const content = JSON.stringify({format:'gymtrack', version:1, exportedAt:new Date().toISOString(), data:store}, null, 2);
  const url = URL.createObjectURL(new Blob([content], {type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = `gymtrack-kopia-${dateKey(new Date())}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Przygotowano plik kopii');
}

function showBackupError(message) {
  const status = $('backup-error');
  if (status) {
    status.textContent = message;
    status.hidden = !message;
  }
  if (message) toast(message);
}

document.addEventListener('change', async event => {
  if (event.target.id !== 'backup-file') return;
  const input = event.target;
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  pendingBackup = null;
  showBackupError('');
  try {
    if (file.size > MAX_BACKUP_SIZE) throw new Error('Plik kopii może mieć najwyżej 10 MB.');
    pendingBackup = validateBackup(JSON.parse((await file.text()).replace(/^\uFEFF/, '')));
    if (!input.isConnected) return;
    openModal(`<h2>Wczytać kopię danych?</h2>
      <p>Plik zawiera ${pendingBackup.sessions.length} ukończonych treningów${pendingBackup.active ? ' i aktywny trening' : ''}. Po wczytaniu zastąpi bieżące dane na tym urządzeniu.</p>
      <p id="restore-error" role="status" hidden></p>
      <div class="modal-row"><button class="ghost-btn" data-close-modal>Anuluj</button>
      <button class="primary-btn" data-confirm-import>Wczytaj i zastąp</button></div>`);
  } catch (error) {
    showBackupError(error instanceof SyntaxError ? 'Plik zawiera nieprawidłowy JSON.' : error.message);
  }
});

function restoreBackup() {
  if (!pendingBackup) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(pendingBackup));
  } catch {
    const status = $('restore-error');
    status.textContent = 'Nie udało się zapisać kopii w pamięci przeglądarki.';
    status.hidden = false;
    return;
  }
  location.reload();
}


render();
