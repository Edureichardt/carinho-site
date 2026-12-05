import { useEffect, useMemo, useRef, useState } from 'react';
import './living-magic.css';

const charmMeta = [
  ['companion', 'O companheiro mágico'],
  ['twilight', 'A floresta do crepúsculo'],
  ['arena', 'A coragem da arqueira'],
  ['volley', 'O coração da quadra'],
  ['castle-life', 'O castelo com alma'],
];

function stored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
function unlockCharm(id, setFound) {
  setFound((old) => {
    if (old.includes(id)) return old;
    const next = [...old, id];
    save('lily-kingdom-living-charms', next);
    return next;
  });
}

function CalciferMini({ glow = false, blink = false }) {
  return (
    <svg viewBox="0 0 170 160" className={`mini-calcifer ${glow ? 'glow' : ''} ${blink ? 'blink' : ''}`} aria-hidden="true">
      <defs>
        <radialGradient id="cg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fff7bf" />
          <stop offset="60%" stopColor="#ffab4f" />
          <stop offset="100%" stopColor="#d75432" />
        </radialGradient>
      </defs>
      <ellipse cx="85" cy="83" rx="78" ry="60" fill="rgba(255,164,90,.22)" />
      <path d="M84 137c-37 0-55-22-46-46 3-8 7-12 7-18 0-16 12-24 20-42 8 11 9 20 19 26 5 3 9 0 11-6 6 9 6 16 13 22 8 8 18 22 16 35-3 17-18 29-40 29Z" fill="url(#cg)" stroke="#92341f" strokeWidth="2" />
      <path d="M84 127c-19 0-32-12-28-28 4-8 12-13 13-27 10 10 9 18 18 23 6 3 12 2 16-3 8 12 7 35-19 35Z" fill="#ffe38f" />
      <ellipse cx="66" cy="89" rx="11" ry="14" fill="#fff6e0" />
      <ellipse cx="103" cy="89" rx="11" ry="14" fill="#fff6e0" />
      <ellipse cx="67" cy="91" rx="4" ry={blink ? '1.6' : '6'} fill="#2f2320" />
      <ellipse cx="102" cy="91" rx="4" ry={blink ? '1.6' : '6'} fill="#2f2320" />
      <path d="M77 108c6 6 12 7 18 0" fill="none" stroke="#7b3429" strokeWidth="4" strokeLinecap="round" />
      <path d="M31 132h108" stroke="#643a28" strokeWidth="12" strokeLinecap="round" />
      <path d="M36 126h100" stroke="#9f613e" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function TurnipMini({ waving = false }) {
  return (
    <svg viewBox="0 0 170 190" className={`mini-turnip ${waving ? 'wave' : ''}`} aria-hidden="true">
      <circle cx="86" cy="57" r="42" fill="#f3e8cf" stroke="#b89156" strokeWidth="3" />
      <path d="M72 44c-11 0-18 8-18 18s7 18 18 18m28-36c11 0 18 8 18 18s-7 18-18 18" fill="none" stroke="#45352c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="58" r="4" fill="#45352c" />
      <circle cx="102" cy="58" r="4" fill="#45352c" />
      <path d="M73 76c7 8 19 8 26 0" fill="none" stroke="#8c5b49" strokeWidth="3" strokeLinecap="round" />
      <path d="M75 20c6-11 20-15 32-9-11 3-18 9-21 18" fill="none" stroke="#86a463" strokeWidth="5" strokeLinecap="round" />
      <path d="M66 102l-17 32M105 102l17 32" stroke="#82604a" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 134l-12 38M121 134l12 38" stroke="#82604a" strokeWidth="6" strokeLinecap="round" />
      <path d={waving ? 'M48 111l-26-20' : 'M48 111l-22-9'} stroke="#82604a" strokeWidth="6" strokeLinecap="round" />
      <path d="M122 111l28-12" stroke="#82604a" strokeWidth="6" strokeLinecap="round" />
      <path d="M16 91l13 4-9 10 10-5 8 12" fill="none" stroke="#c09d6e" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function LittleCastle({ marching = false }) {
  return (
    <svg viewBox="0 0 240 170" className={`little-castle ${marching ? 'marching' : ''}`} aria-hidden="true">
      <ellipse cx="120" cy="150" rx="90" ry="10" fill="rgba(0,0,0,.2)" />
      <g>
        <path d="M62 116l-11 20-9 13M97 120l8 19-6 12M145 120l-8 20 7 12M178 113l13 20 8 13" stroke="#4a382f" strokeWidth="8" strokeLinecap="round" />
        <path d="M53 148h18l6 6H46Zm46 3h18l6 5H94Zm39 0h18l6 5h-29Zm45-3h19l6 6h-31Z" fill="#544038" stroke="#b38b59" strokeWidth="2" />
      </g>
      <g stroke="#2b2422" strokeWidth="2">
        <path d="M55 111 74 55h20V33l17-20 17 20v22h25V41l13-17 13 17v33h15l9 39-17 19H81Z" fill="#7d6a59" />
        <path d="M77 55h18v56H77Zm33-21h19v77h-19Zm49 40h21v37h-21Z" fill="#9a846b" />
        <path d="M72 56 86 37 100 56M107 35 120 18l14 17M157 42 170 26l13 16" fill="#7c4644" />
        <path d="M111 111V82c7-11 15-11 22 0v29Z" fill="#53352e" />
        <path d="M85 71v15M118 50v15M168 79v15" stroke="#f1c47c" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="smoke">
        <circle cx="183" cy="15" r="7" fill="rgba(235,225,204,.4)" />
        <circle cx="194" cy="6" r="10" fill="rgba(235,225,204,.28)" />
      </g>
    </svg>
  );
}

function AppleMoon({ open = false }) {
  return (
    <div className={`apple-moon ${open ? 'open' : ''}`} aria-hidden="true">
      <div className="moon-backdrop" />
      <button className="apple-core" type="button">
        <span className="stem" />
        <span className="leaf" />
      </button>
    </div>
  );
}

function DragCompanion({ active, setActive, unlock, found }) {
  const boxRef = useRef(null);
  const startRef = useRef(null);
  const [pos, setPos] = useState(() => stored('lily-kingdom-companion-pos', { x: 22, y: 180 }));
  const [dragging, setDragging] = useState(false);
  const [clicks, setClicks] = useState(() => stored('lily-kingdom-companion-clicks', 0));
  const [speech, setSpeech] = useState('Arraste-me pelo reino ou toque em mim.');
  const lines = useMemo(() => active === 'calcifer'
    ? [
        'Eu cuido da lareira; você cuida do coração dela. Combinado?',
        'Este site ficou tão quentinho quanto uma casa de verdade.',
        'Se precisar de magia, me chama. Se precisar de amor, chama a Mi.',
      ]
    : [
        'Eu sigo vocês para qualquer canto do reino.',
        'Tudo parece melhor quando a estrada termina perto dela.',
        'Uma reverência à dama dos lírios. E outra para você.',
      ], [active]);

  useEffect(() => {
    const move = (e) => {
      if (!startRef.current) return;
      const point = e.touches?.[0] || e;
      const nx = point.clientX - startRef.current.dx;
      const ny = point.clientY - startRef.current.dy;
      const clamped = {
        x: Math.max(6, Math.min(window.innerWidth - 120, nx)),
        y: Math.max(80, Math.min(window.innerHeight - 150, ny)),
      };
      setPos(clamped);
    };
    const up = () => {
      if (!startRef.current) return;
      startRef.current = null;
      setDragging(false);
      save('lily-kingdom-companion-pos', pos);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
    };
  }, [pos]);

  function start(e) {
    const point = e.touches?.[0] || e;
    const rect = boxRef.current?.getBoundingClientRect();
    startRef.current = {
      dx: point.clientX - (rect?.left || 0),
      dy: point.clientY - (rect?.top || 0),
    };
    setDragging(true);
  }
  function tap() {
    const next = clicks + 1;
    setClicks(next);
    save('lily-kingdom-companion-clicks', next);
    setSpeech(lines[next % lines.length]);
    if (next >= 4) unlock('companion');
  }

  return (
    <>
      <div className="floating-helper-toggle" role="group" aria-label="Escolher companheiro mágico">
        <button type="button" className={active === 'calcifer' ? 'active' : ''} onClick={() => setActive('calcifer')}>Calcifer</button>
        <button type="button" className={active === 'turnip' ? 'active' : ''} onClick={() => setActive('turnip')}>Cabeça de Nabo</button>
      </div>
      <div ref={boxRef} className={`floating-companion ${dragging ? 'dragging' : ''}`} style={{ left: pos.x, top: pos.y }}>
        <button type="button" className="floating-figure" onPointerDown={start} onTouchStart={start} onClick={tap} aria-label="Mover ou tocar no companheiro mágico">
          {active === 'calcifer' ? <CalciferMini glow={found.includes('companion')} blink={dragging} /> : <TurnipMini waving={found.includes('companion')} />}
        </button>
        <div className="floating-speech">
          <strong>{active === 'calcifer' ? 'Calcifer' : 'Cabeça de Nabo'}</strong>
          <p>{speech}</p>
          <small>{found.includes('companion') ? '✦ Companheiro do reino desperto.' : 'Toque algumas vezes para fazê-lo criar vínculo com vocês.'}</small>
        </div>
      </div>
    </>
  );
}

export default function LivingMagic() {
  const [found, setFound] = useState(() => stored('lily-kingdom-living-charms', []));
  const [companion, setCompanion] = useState(() => stored('lily-kingdom-active-companion', 'calcifer'));
  const [mist, setMist] = useState(false);
  const [appleOpen, setAppleOpen] = useState(false);
  const [glow, setGlow] = useState(false);
  const [targetHits, setTargetHits] = useState(() => stored('lily-kingdom-arena-hits', 0));
  const [shotPulse, setShotPulse] = useState(0);
  const [rally, setRally] = useState(() => stored('lily-kingdom-rally', 0));
  const [ballFlight, setBallFlight] = useState(false);
  const [castleMarch, setCastleMarch] = useState(false);
  const [castlePetals, setCastlePetals] = useState(false);
  const total = charmMeta.length;
  const unlocked = found.length;

  useEffect(() => { save('lily-kingdom-active-companion', companion); }, [companion]);

  function unlock(id) { unlockCharm(id, setFound); }

  function awakenTwilight() {
    setMist((v) => !v);
    setGlow(true);
    setAppleOpen(true);
    unlock('twilight');
  }
  function shootArrow() {
    setShotPulse((v) => v + 1);
    const next = Math.min(targetHits + 1, 3);
    setTargetHits(next);
    save('lily-kingdom-arena-hits', next);
    if (next >= 3) unlock('arena');
  }
  function serveBall() {
    setBallFlight(true);
    const next = rally + 1;
    setRally(next);
    save('lily-kingdom-rally', next);
    if (next >= 5) unlock('volley');
    window.setTimeout(() => setBallFlight(false), 1200);
  }
  function wakeCastle() {
    setCastleMarch(true);
    setCastlePetals(true);
    unlock('castle-life');
    window.setTimeout(() => setCastleMarch(false), 3800);
    window.setTimeout(() => setCastlePetals(false), 2600);
  }

  return (
    <>
      <DragCompanion active={companion} setActive={setCompanion} unlock={unlock} found={found} />
      <section id="encantos-vivos" className="section living-magic">
        <header className="section-heading">
          <span className="chapter-no">CAPÍTULO VIII · AS COISAS QUE DEIXAM O REINO VIVO</span>
          <h2>Uma magia que se move, responde e fica</h2>
          <div className="ornament">✦ <span /> ✦</div>
          <p>
            Sem tirar nada do que já existe, esta ala acrescenta aquilo que faz um site parecer encantado de verdade:
            personagens que podem ser tocados, mundos que reagem e pequenos momentos capazes de tocar o coração.
          </p>
        </header>

        <div className="living-grid">
          <article className="living-card castle-card">
            <p className="eyebrow">O CASTELO COM ALMA</p>
            <h3>Faça o castelo vir até vocês</h3>
            <div className={`castle-runway ${castlePetals ? 'petals' : ''}`}>
              <LittleCastle marching={castleMarch} />
              <span className="castle-runway-note">Quando o castelo anda, ele não procura um lugar — procura um lar.</span>
            </div>
            <p>
              Um carinho extra para o filme favorito dela: aqui o castelo atende ao chamado e passeia pelo reino,
              soltando fumaça, mexendo as pernas e cruzando um caminho de pétalas.
            </p>
            <button className="royal-button" type="button" onClick={wakeCastle}>Chamar o castelo</button>
            <small className="living-status">{found.includes('castle-life') ? '✦ O castelo reconheceu vocês como casa.' : 'Toque para ver o castelo ganhar vida.'}</small>
          </article>

          <article className="living-card twilight-card">
            <p className="eyebrow">CREPÚSCULO</p>
            <h3>A floresta, a chuva e a maçã de vidro</h3>
            <div className={`twilight-scene ${mist ? 'mist' : ''} ${glow ? 'glow' : ''}`}>
              <div className="twilight-rain" />
              <div className="twilight-trees" />
              <div className="twilight-moon" />
              <AppleMoon open={appleOpen} />
              <div className="twilight-fireflies">{Array.from({ length: 8 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
            </div>
            <p>
              Inspirado nas noites divertidas assistindo à saga juntos: uma floresta com névoa, chuva fina,
              luar azul e a maçã como símbolo de escolha. Ao ativar a cena, o bosque inteiro desperta.
            </p>
            <div className="living-actions two">
              <button className="text-button" type="button" onClick={awakenTwilight}>{mist ? 'Mudar a névoa' : 'Despertar a floresta'}</button>
              <button className="text-button" type="button" onClick={() => { setGlow((v) => !v); setAppleOpen((v) => !v); unlock('twilight'); }}>{appleOpen ? 'Guardar a maçã' : 'Acender a maçã'}</button>
            </div>
            <small className="living-status">{found.includes('twilight') ? '✦ A memória das noites de cinema brilhou no bosque.' : 'Crie a atmosfera de Forks com um toque.'}</small>
          </article>

          <article className="living-card arena-card">
            <p className="eyebrow">JOGOS VORAZES · KATNISS</p>
            <h3>Coragem, fogo e pontaria</h3>
            <div className={`arena-stage pulse-${shotPulse % 2}`}>
              <div className="arrow-shot" aria-hidden="true" />
              <div className="arena-emblem">✦</div>
              <div className={`target ${targetHits >= 3 ? 'done' : ''}`} aria-hidden="true">
                <span /><span /><span />
              </div>
            </div>
            <p>
              Uma homenagem à Katniss e à força dela: aqui a flecha cruza a cena e acerta o alvo. Cada disparo aumenta a emoção até liberar uma mensagem especial.
            </p>
            <div className="living-actions two">
              <button className="royal-button" type="button" onClick={shootArrow}>Disparar a flecha</button>
              <span className="arena-score">Acertos: {targetHits} / 3</span>
            </div>
            <small className="living-status">{found.includes('arena') ? '✦ A chama da coragem foi acesa.' : 'Três flechas certeiras desbloqueiam o momento.'}</small>
          </article>

          <article className="living-card volley-card">
            <p className="eyebrow">VÔLEI</p>
            <h3>Uma quadra para celebrar vocês</h3>
            <div className="volley-stage" aria-hidden="true">
              <div className="volley-net" />
              <div className={`volley-ball ${ballFlight ? 'flying' : ''}`}>♥</div>
              <div className="volley-scoreboard">
                <strong>EDU & MI</strong>
                <span>Rallys: {rally}</span>
              </div>
            </div>
            <p>
              Um toque esportivo e leve: a bola atravessa a rede, sobe, desce e volta. Cada rally dá ao site mais cara de lembrança viva, divertida e compartilhada.
            </p>
            <div className="living-actions two">
              <button className="text-button" type="button" onClick={serveBall}>Sacar a bola</button>
              <button className="text-button" type="button" onClick={() => { setRally((v) => v + 1); save('lily-kingdom-rally', rally + 1); if (rally + 1 >= 5) unlock('volley'); }}>Somar um rally</button>
            </div>
            <small className="living-status">{found.includes('volley') ? '✦ A quadra virou parte da história de vocês.' : 'Chegue a cinco rallys para guardar essa memória.'}</small>
          </article>
        </div>

        <article className="living-finale">
          <div>
            <p className="eyebrow">O CORAÇÃO MÁGICO DO REINO</p>
            <h3>Marcas vivas desta expansão</h3>
            <p>{unlocked} de {total} momentos interativos ativados.</p>
            <div className="magic-progress" role="progressbar" aria-label="Encantos vivos" aria-valuemin={0} aria-valuemax={total} aria-valuenow={unlocked}>
              <span style={{ width: `${(unlocked / total) * 100}%` }} />
            </div>
            <div className="living-tags">
              {charmMeta.map(([id, label]) => <span key={id} className={found.includes(id) ? 'done' : ''}>{found.includes(id) ? '✦' : '◇'} {label}</span>)}
            </div>
          </div>
          <div className="living-love-note">
            {unlocked === total ? (
              <>
                <p className="eyebrow">MENSAGEM DESPERTA</p>
                <h4>Se o castelo andasse até o fim do mundo, eu iria com você.</h4>
                <p>
                  Entre a chama de Calcifer, a doçura do Cabeça de Nabo, a chuva azul das noites de Crepúsculo,
                  a coragem de Katniss e a leveza de uma quadra de vôlei, só uma coisa continua maior que tudo isso:
                  a sorte de ter você comigo. Quis transformar o site em um lugar que não só conta a nossa história,
                  mas que também se move como ela — vivo, mágico, brincalhão e cheio de amor.
                </p>
                <em>Em qualquer filme, saga, reino ou estação: o meu lugar favorito continua sendo ao seu lado.</em>
              </>
            ) : (
              <>
                <p className="eyebrow">QUASE LÁ</p>
                <h4>Ative todos os momentos vivos</h4>
                <p>Quando os cinco forem despertos, o reino revela uma mensagem final ainda mais marcante.</p>
              </>
            )}
          </div>
        </article>
      </section>
    </>
  );
}
