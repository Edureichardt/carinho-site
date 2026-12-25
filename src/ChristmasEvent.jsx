import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_START, CHRISTMAS_END, isChristmasActive, christmasRemaining } from './christmas-time.mjs';
import './christmas.css';

export function useChristmasEvent() {
  const [active,setActive] = useState(() => isChristmasActive());
  useEffect(() => {
    let timer;
    const sync = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      setActive(isChristmasActive(now));
      const boundary = now < CHRISTMAS_START ? CHRISTMAS_START : now < CHRISTMAS_END ? CHRISTMAS_END : null;
      // Also resync after a device-clock change/sleep. No repeated date or annual recurrence.
      timer = window.setTimeout(sync, boundary === null ? 1000 : Math.max(1, Math.min(1000, boundary-now)));
    };
    sync();
    window.addEventListener('focus',sync);
    window.addEventListener('pageshow',sync);
    document.addEventListener('visibilitychange',sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus',sync);
      window.removeEventListener('pageshow',sync);
      document.removeEventListener('visibilitychange',sync);
    };
  },[]);
  return active;
}

function Countdown() {
  const [now,setNow] = useState(Date.now);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const timer = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange',tick);
    return () => {window.clearInterval(timer);document.removeEventListener('visibilitychange',tick)};
  },[]);
  const t = christmasRemaining(now);
  return <div className="xmas-countdown" aria-label="Tempo restante até meia-noite de Brasília">
    {[[t.hours,'horas'],[t.minutes,'min'],[t.seconds,'seg']].map(([v,label])=>
      <span key={label}><strong>{String(v).padStart(2,'0')}</strong><small>{label}</small></span>)}
  </div>;
}
export function ChristmasSnow() {
  return <div className="xmas-snow" aria-hidden="true">{Array.from({length:28},(_,i)=>
    <i key={i} style={{'--x':`${(i*47+11)%100}%`,'--size':`${2+i%4}px`,'--fall':`${7+i%8}s`,'--delay':`${-i*.91}s`,'--drift':`${i%2?44:-36}px`}}/>)}</div>;
}
export function ChristmasInvitation({onEnter}) {
  return <div className="xmas-invitation"><span aria-hidden="true">✦</span><p>Uma noite que só existe hoje</p><button type="button" onClick={onEnter}>Abrir meu presente de Natal <span aria-hidden="true">→</span></button></div>;
}
export function ChristmasRibbon() {
  return <a className="xmas-ribbon" href="#natal-no-reino"><span aria-hidden="true">✧</span><span>Uma surpresa de Natal para Mi</span><small>Até meia-noite</small><span aria-hidden="true">→</span></a>;
}

const ornaments=[
  {id:'lily',x:50,y:25,glyph:'✿',color:'#f3dcae',title:'O nosso lírio',message:'Que as coisas bonitas que encontramos um no outro continuem florescendo.'},
  {id:'cat',x:32,y:43,glyph:'♡',color:'#d39a69',title:'Um lar de verdade',message:'Um cantinho cheio de gatos, carinho e risadas. É um dos meus sonhos favoritos.'},
  {id:'star',x:66,y:43,glyph:'✦',color:'#ebc66e',title:'A magia de estar contigo',message:'Se o nosso castelo pudesse andar, hoje eu o encheria de luzes e o levaria até você.'},
  {id:'film',x:22,y:66,glyph:'☾',color:'#bd7890',title:'As nossas noites',message:'Que nunca faltem filmes, comentários engraçados e a alegria de dividir o sofá.'},
  {id:'heart',x:50,y:63,glyph:'♥',color:'#db7378',title:'Cada dia nosso',message:'O melhor presente não cabe em uma caixa: é cada dia que posso viver ao seu lado.'},
  {id:'future',x:78,y:66,glyph:'∞',color:'#d6d9b3',title:'Os próximos capítulos',message:'Que venham mais abraços, viagens, fotografias e muitos Natais juntos.'}
];
function readMemories() {
  try {
    const v=JSON.parse(localStorage.getItem('lily-christmas-2026-lights'));
    return Array.isArray(v)?[...new Set(v.filter(id=>ornaments.some(o=>o.id===id)))]:[];
  } catch {return [];}
}
function TreeArt() {
  return <svg viewBox="0 0 320 390" aria-hidden="true" className="xmas-tree-art">
    <defs><linearGradient id="xmas-pine" x2="1" y2="1"><stop stopColor="#48745b"/><stop offset=".55" stopColor="#234e3c"/><stop offset="1" stopColor="#123229"/></linearGradient><radialGradient id="xmas-tree-glow"><stop stopColor="#f4dca1" stopOpacity=".4"/><stop offset="1" stopColor="#f4dca1" stopOpacity="0"/></radialGradient></defs>
    <ellipse cx="160" cy="219" rx="147" ry="166" fill="url(#xmas-tree-glow)"/>
    <ellipse cx="160" cy="353" rx="137" ry="24" fill="#d6dfd7" opacity=".16"/>
    <path d="M148 286H172V351H148Z" fill="#795139" stroke="#ac8960"/>
    <g fill="url(#xmas-pine)" stroke="#6d9772" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M160 82Q128 175 37 277Q28 287 18 306Q94 299 160 322Q226 299 302 306Q290 286 283 277Q192 175 160 82Z"/>
      <path d="M160 48Q121 147 62 211L42 244Q114 229 160 252Q206 229 278 244L257 211Q199 147 160 48Z"/>
      <path d="M160 20Q139 104 89 165L72 195Q117 183 160 202Q203 183 248 195L231 165Q181 104 160 20Z"/>
      <path d="M160 8Q149 75 110 124L99 143Q131 137 160 150Q189 137 221 143L210 124Q171 75 160 8Z"/>
    </g>
    <g fill="none" stroke="#b8d5c0" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round"><path d="M112 138Q136 145 160 148Q185 144 207 138"/><path d="M88 190Q127 197 160 201Q196 196 235 190"/><path d="M63 239Q112 245 160 251Q207 245 258 239"/><path d="M31 302Q99 303 160 321Q220 303 291 302"/></g>
    <g fill="none" stroke="#c4a362" strokeWidth="2.4" opacity=".85"><path d="M122 101Q164 135 204 119"/><path d="M87 170Q160 207 234 170"/><path d="M49 255Q160 291 272 255"/></g>
    {Array.from({length:38},(_,i)=>{const y=75+(i*37)%223;const w=(y-20)*.42;const x=160+Math.sin(i*3.8)*w;return <circle key={i} className="xmas-tree-light" cx={x} cy={y} r={2.2+i%2} fill={['#e9ca83','#f1e6b9','#c76a73'][i%3]} style={{'--twinkle':`${-i*.23}s`}}/>})}
    <g stroke="#c7a569" strokeWidth="1.4"><rect x="48" y="319" width="66" height="39" rx="3" fill="#773e48"/><path d="M80 319V358M48 337H114"/><rect x="206" y="311" width="67" height="46" rx="3" fill="#4d6b54"/><path d="M239 311V357M206 331H273"/><rect x="122" y="336" width="69" height="30" rx="3" fill="#a88a54"/><path d="M157 336V366M122 349H191" stroke="#f4d4a0"/></g>
  </svg>;
}
function SnowGlobe({photos}) {
  const [index,setIndex]=useState(0),[shake,setShake]=useState(0);
  const pics=photos.length?photos:[];
  const current=pics[index];
  function move(step){setIndex(i=>(i+step+Math.max(1,pics.length))%Math.max(1,pics.length));setShake(i=>i+1)}
  function next(){move(1)}
  return <article className="xmas-globe-card">
    <p className="xmas-kicker">O globo de neve das nossas memórias</p>
    <button type="button" className="xmas-globe-button" onClick={next} aria-label="Agitar o globo e ver outra lembrança">
      <div className={`xmas-globe${current?.group==='mar'?' xmas-globe-seaside':''}`} style={current?.group==='mar'?{'--globe-image':`url("${current.src}")`}:undefined}>
        {current&&<img src={current.src} alt={current.alt} loading="lazy"/>}
        <div className="xmas-globe-reflection"/>
        <div key={shake} className={`xmas-globe-flakes ${shake?'shaken':''}`} aria-hidden="true">{Array.from({length:25},(_,i)=><i key={i} style={{'--fx':`${(i*37+10)%100}%`,'--fy':`${(i*53+3)%100}%`,'--fd':`${-i*.13}s`}}/>)}</div>
      </div>
      <div className="xmas-globe-base"><span>EDU & MI</span><small>25 · XII · MMXXVI</small></div>
    </button>
    <p className="xmas-globe-caption" aria-live="polite">{current?.caption || 'Uma memória para sempre.'}</p>
    <div className="xmas-globe-nav"><button className="xmas-globe-prev" type="button" onClick={()=>move(-1)} aria-label="Lembrança anterior">‹</button><button className="xmas-link" type="button" onClick={next}>Agitar o globo <span aria-hidden="true">❆</span></button><span className="xmas-globe-count" aria-label={`Lembrança ${index+1} de ${pics.length}`}>{index+1}/{pics.length}</span></div>
  </article>;
}
export default function ChristmasEvent({photos}) {
  const [lit,setLit]=useState(readMemories),[selected,setSelected]=useState(null),[star,setStar]=useState(false),[gift,setGift]=useState(false);
  const giftRef=useRef(null);
  const memories=[...photos.filter(p=>p.group==='mar'),...photos.filter(p=>p.group==='nos').slice(0,7)];
  function light(o) {
    setSelected(o);
    setLit(old=>{
      if(old.includes(o.id))return old;
      const next=[...old,o.id];try{localStorage.setItem('lily-christmas-2026-lights',JSON.stringify(next))}catch{}return next;
    });
  }
  function openGift(){setGift(true);requestAnimationFrame(()=>giftRef.current?.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
  return <section id="natal-no-reino" className="xmas-event" aria-labelledby="xmas-title">
    <div className="xmas-landscape" aria-hidden="true">{Array.from({length:13},(_,i)=><i key={i} style={{'--p':`${i*8}%`,'--h':`${100+(i*37)%150}px`}}/>)}</div>
    <div className="xmas-inner">
      <header className="xmas-header"><div className="xmas-date"><span/>25 DE DEZEMBRO DE 2026<span/></div><p className="xmas-kicker">Uma noite encantada no Reino dos Lírios</p><h2 id="xmas-title">O Natal que o<br/><em>castelo guardou para nós.</em></h2><p>Mi, hoje até o nosso pequeno reino ganhou luzes de Natal. Que, por algumas horas, ele seja um lugar quentinho onde você possa sorrir, brincar e lembrar do quanto é especial para mim.</p><div className="xmas-clock-wrap"><span>O encanto se desfaz à meia-noite</span><Countdown/><small>Horário de Brasília</small></div></header>
      <div className="xmas-main-grid">
        <article className="xmas-tree-card">
          <p className="xmas-kicker">As luzes que acendemos juntos</p>
          <h3>Uma árvore de sentimentos</h3>
          <p className="xmas-instruction">Toque nos enfeites para descobrir o que cada um guarda.</p>
          <div className={`xmas-tree-stage ${star?'is-lit':''}`}>
            <TreeArt/>
            <button type="button" className="xmas-top-star" onClick={()=>setStar(v=>!v)} aria-label="Acender ou apagar a estrela da árvore" aria-pressed={star}>✦</button>
            {ornaments.map(o=><button key={o.id} type="button" className={`xmas-ornament ${lit.includes(o.id)?'lit':''}`} style={{left:`${o.x}%`,top:`${o.y}%`,'--ornament':o.color}} onClick={()=>light(o)} aria-label={o.title} aria-pressed={lit.includes(o.id)}>{o.glyph}</button>)}
          </div>
          <div className="xmas-tree-message" aria-live="polite">{selected?<><strong>{selected.title}</strong><p>{selected.message}</p></>:<><strong>{star?'A estrela ilumina o nosso reino.':'Cada luz guarda um pedacinho de nós.'}</strong><p>{star?'Que nunca nos falte luz, mesmo nos dias mais difíceis.':'Escolha qualquer enfeite, sem ordem ou desafio.'}</p></>}</div>
          <small className="xmas-lights-count">{lit.length} de {ornaments.length} luzes acesas</small>
        </article>
        <SnowGlobe photos={memories}/>
      </div>
      <article className={`xmas-present ${gift?'opened':''}`} ref={giftRef}>
        {!gift?<><div className="xmas-present-art" aria-hidden="true"><div className="xmas-gift-lid"/><div className="xmas-gift-box"/><div className="xmas-gift-bow">∞</div><span>✦</span></div><div><p className="xmas-kicker">Para a minha dama dos lírios</p><h3>Um presente que não cabe em uma caixa.</h3><p>Não precisa encontrar nenhuma chave. Este presente é seu.</p><button type="button" className="xmas-action" onClick={openGift}>Desembrulhar meu presente <span aria-hidden="true">✦</span></button></div></>:<div className="xmas-gift-letter"><p className="xmas-kicker">EDU PARA MI · NATAL DE 2026</p><h3>Feliz Natal, meu amor.</h3><p>Se Calcifer pudesse acender todas as estrelas do céu, eu pediria a ele que iluminasse o caminho até você. Se aquele castelo pudesse caminhar para qualquer lugar, eu escolheria estar onde você estivesse.</p><p>Entre as nossas fotografias, os lírios, os gatos, as tardes, as viagens e os filmes que ainda vamos assistir, encontro o meu presente favorito: a chance de dividir a vida com você.</p><p>Hoje, não quero te prometer uma história perfeita. Quero desejar que a gente continue encontrando magia nas pequenas coisas, rindo juntos e fazendo um do outro um lugar de paz.</p><p className="xmas-letter-quote">O Natal acaba à meia-noite.<br/>O meu carinho por você, não.</p><p className="xmas-signature">Com todo o meu amor,<br/>Edu.</p><button className="xmas-link" type="button" onClick={()=>setGift(false)}>Guardar o presente</button></div>}
      </article>
      <p className="xmas-ending">Que a nossa história tenha muitos outros Natais para contar. <span aria-hidden="true">♡</span></p>
      <a href="#cronica" className="xmas-link">Continuar a nossa crônica ↓</a>
    </div>
  </section>;
}
