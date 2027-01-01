const leaf = "var(--leaf)";
const sun = "var(--sun)";
const stone = "var(--stone)";
const ink = "var(--ink)";
const quiet = "var(--muted)";

type Props = { className?: string };

const iconStroke = {
  fill: "none",
  stroke: ink,
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Head({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.5" markerHeight="3.5" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" fill={color} />
    </marker>
  );
}

function Title({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <text x="24" y="34" fontSize="15" fontWeight="600" fill={ink}>{title}</text>
      {subtitle && <text x="24" y="56" fontSize="11.5" fill={quiet}>{subtitle}</text>}
    </>
  );
}

export function MassBalance({ className }: Props) {
  const disc = (x: number, y: number, r: number, c: string, o: number) => (
    <circle cx={x} cy={y} r={r} fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />
  );
  const flow = (x1: number, y1: number, x2: number, y2: number) => (
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={stone} strokeWidth="3" strokeLinecap="round" markerEnd="url(#ill-mb-head)" />
  );
  return (
    <svg viewBox="0 0 760 380" role="img" aria-label="Everything that goes in ends up somewhere" fontSize="13" className={className}>
      <defs><Head id="ill-mb-head" color={stone} /></defs>
      <Title title="Everything that goes in ends up somewhere" subtitle="What a factory takes in, and where it all goes" />
      {flow(174, 130, 304, 178)}{flow(174, 200, 300, 200)}{flow(174, 270, 304, 222)}
      {flow(456, 178, 584, 130)}{flow(460, 200, 584, 200)}{flow(456, 222, 584, 270)}
      {disc(380, 200, 76, leaf, 0.14)}
      <g transform="translate(376 212)" {...iconStroke}>
        <path d="M-40 30V-4L-20 8V-4L0 8V-4L20 8V-26H34V30Z" />
        <path d="M-30 18H-22M-10 18H-2M10 18H18" />
        <circle cx="29" cy="-38" r="5" />
        <circle cx="36" cy="-50" r="7" />
      </g>
      <text x="380" y="302" textAnchor="middle" fontWeight="600" fill={ink}>The system</text>
      <text x="380" y="320" textAnchor="middle" fontSize="11.5" fill={quiet}>a factory, a city, an economy</text>
      {disc(140, 120, 32, stone, 0.12)}
      <g transform="translate(140 120)" {...iconStroke}><path d="M-16 10L-10 -8L4 -14L16 -2L12 12Z" /><path d="M-10 -8L0 2L16 -2M0 2L-4 12" /></g>
      <text x="96" y="125" textAnchor="end" fontWeight="600" fill={ink}>Materials</text>
      {disc(140, 200, 32, stone, 0.12)}
      <g transform="translate(140 200)" {...iconStroke}><path d="M4 -18L-10 2H0L-4 18L10 -2H0Z" /></g>
      <text x="96" y="205" textAnchor="end" fontWeight="600" fill={ink}>Energy</text>
      {disc(140, 280, 32, stone, 0.12)}
      <g transform="translate(140 278)" {...iconStroke}><path d="M0 -18C8 -6 12 0 12 6A12 12 0 0 1 -12 6C-12 0 -8 -6 0 -18Z" /></g>
      <text x="96" y="285" textAnchor="end" fontWeight="600" fill={ink}>Water</text>
      {disc(620, 120, 32, sun, 0.18)}
      <g transform="translate(620 118)" {...iconStroke}><path d="M-14 -6L0 -14L14 -6V10L0 18L-14 10Z" /><path d="M-14 -6L0 2L14 -6M0 2V18" /></g>
      <text x="664" y="125" fontWeight="600" fill={ink}>Products</text>
      {disc(620, 200, 32, sun, 0.18)}
      <g transform="translate(620 202)" {...iconStroke}><path d="M-12 8H12A8 8 0 0 0 11 -8A10 10 0 0 0 -7 -7A8 8 0 0 0 -12 8Z" /></g>
      <text x="664" y="205" fontWeight="600" fill={ink}>Emissions</text>
      {disc(620, 280, 32, sun, 0.18)}
      <g transform="translate(620 280)" {...iconStroke}><path d="M-11 -8H11L9 16H-9Z" /><path d="M-15 -8H15M-5 -8V-13H5V-8M-4 -2V10M4 -2V10" /></g>
      <text x="664" y="285" fontWeight="600" fill={ink}>Waste</text>
      <text x="380" y="360" textAnchor="middle" fontSize="11.5" fill={quiet}>Air, rivers, soil or landfill: every output lands somewhere</text>
    </svg>
  );
}

export function Bottleneck({ className }: Props) {
  const disc = (x: number, r: number, c: string, o: number) => (
    <circle cx={x} cy="170" r={r} fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />
  );
  const step = (x1: number, x2: number) => (
    <path d={`M${x1} 170H${x2}`} stroke={stone} strokeWidth="4" strokeLinecap="round" markerEnd="url(#ill-kb-head)" />
  );
  const ticket = (x: number, y: number, a: number) => (
    <rect x={x} y={y} width="22" height="28" rx="3" transform={`rotate(${a} ${x + 11} ${y + 14})`} fill={sun} fillOpacity="0.3" stroke={ink} strokeWidth="1.75" />
  );
  const station = (x: number, name: string, line: string, strong = false) => (
    <>
      <text x={x} y="246" textAnchor="middle" fontWeight="600" fill={ink}>{name}</text>
      <text x={x} y="264" textAnchor="middle" fontSize="11.5" fill={strong ? ink : quiet}>{line}</text>
    </>
  );
  return (
    <svg viewBox="0 0 760 292" role="img" aria-label="The slowest step sets the pace for everyone" fontSize="13" className={className}>
      <defs><Head id="ill-kb-head" color={stone} /></defs>
      <Title title="The slowest step sets the pace for everyone" subtitle="A restaurant kitchen on a Friday night" />
      {step(150, 186)}{step(290, 322)}{step(436, 468)}{step(570, 606)}
      {ticket(300, 92, -12)}{ticket(312, 86, 6)}{ticket(324, 94, 18)}
      <text x="292" y="100" textAnchor="end" fontSize="11.5" fill={quiet}>orders pile up here</text>
      {disc(100, 46, stone, 0.12)}
      <g transform="translate(100 170)" {...iconStroke}><path d="M-13 -20H13V20L8 16L4 20L0 16L-4 20L-8 16L-13 20Z" /><path d="M-7 -10H7M-7 -2H7M-7 6H2" /></g>
      {station(100, "Orders", "come in fast")}
      {disc(240, 46, stone, 0.12)}
      <g transform="translate(240 170)" {...iconStroke}><rect x="-22" y="6" width="44" height="14" rx="4" /><path d="M-18 -2L10 -20Q16 -22 16 -16L-10 2Z" /></g>
      {station(240, "Prep", "keeps up")}
      {disc(380, 54, sun, 0.22)}
      <g transform="translate(380 166)" {...iconStroke}><path d="M0 -26C10 -14 16 -4 12 8C9 16 -9 16 -12 8C-15 -2 -6 -8 -3 -4C-4 -14 -2 -20 0 -26Z" /><path d="M-22 22H22M-14 22V28M14 22V28" /></g>
      {station(380, "Grill", "only 40 plates an hour", true)}
      {disc(520, 46, stone, 0.12)}
      <g transform="translate(520 172)" {...iconStroke}><path d="M-20 6A20 20 0 0 1 20 6Z" /><path d="M-24 11H24" /><circle cy="-17" r="3" /></g>
      {station(520, "Plating", "waits")}
      {disc(660, 46, stone, 0.12)}
      <g transform="translate(660 172)" {...iconStroke}><path d="M-22 -4H22M-16 -4V18M16 -4V18" /><ellipse cy="-10" rx="9" ry="3" /></g>
      {station(660, "Tables", "wait too")}
    </svg>
  );
}

export function PfandCycle({ className }: Props) {
  const R = 160;
  const cx = 380;
  const cy = 290;
  const pt = (a: number) => ({ x: cx + R * Math.cos((a * Math.PI) / 180), y: cy + R * Math.sin((a * Math.PI) / 180) });
  const arc = (a1: number, a2: number) => {
    const p = pt(a1);
    const q = pt(a2);
    return <path d={`M${p.x} ${p.y}A${R} ${R} 0 0 1 ${q.x} ${q.y}`} fill="none" stroke={leaf} strokeWidth="5" strokeLinecap="round" markerEnd="url(#ill-pf-head)" />;
  };
  const disc = (x: number, y: number) => <circle cx={x} cy={y} r="54" fill={leaf} fillOpacity="0.16" stroke={leaf} strokeWidth="2" />;
  return (
    <svg viewBox="0 0 760 540" role="img" aria-label="A 25-cent deposit keeps bottles in the loop" fontSize="13" className={className}>
      <defs>
        <marker id="ill-pf-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={leaf} />
        </marker>
      </defs>
      <Title title="A 25-cent deposit keeps bottles in the loop" subtitle="How Germany's Pfand system works" />
      {arc(-62, -46)}{arc(10, 26)}{arc(82, 98)}{arc(154, 170)}{arc(226, 242)}
      <text x="380" y="288" textAnchor="middle" fontSize="24" fontWeight="600" fill={ink}>25 cents</text>
      <text x="380" y="310" textAnchor="middle" fontSize="12" fill={quiet}>is all it takes</text>
      {disc(380, 130)}
      <g transform="translate(372 130)" {...iconStroke}><path d="M-12 32V0Q-12 -9 -5 -13V-24H5V-13Q12 -9 12 0V32Z" /><path d="M-6 -31H6V-24H-6Z" /><path d="M-12 10H12" /></g>
      <g transform="translate(400 146)" {...iconStroke}><circle r="11" /><path d="M0 -5V5M-5 0H5" /></g>
      <text x="446" y="104" fontWeight="600" fill={ink}>1. Buy a drink</text>
      <text x="446" y="122" fontSize="11.5" fill={quiet}>plus a 25-cent deposit</text>
      {disc(532, 241)}
      <g transform="translate(532 243)" {...iconStroke}><path d="M-15 -12H15L11 28H-11Z" /><path d="M3 -12L9 -32H17" /><path d="M-13 2H13" /></g>
      <text x="600" y="236" fontWeight="600" fill={ink}>2. Enjoy it</text>
      <text x="600" y="254" fontSize="11.5" fill={quiet}>and keep the empty</text>
      {disc(474, 419)}
      <g transform="translate(474 419)" {...iconStroke}><rect x="-22" y="-30" width="44" height="60" rx="6" /><circle cy="-8" r="11" /><path d="M-12 16H12M-12 23H4" /></g>
      <text x="474" y="496" textAnchor="middle" fontWeight="600" fill={ink}>3. Return it</text>
      <text x="474" y="514" textAnchor="middle" fontSize="11.5" fill={quiet}>at any shop that sells it</text>
      {disc(286, 419)}
      <g transform="translate(286 419)" {...iconStroke}><circle r="22" /><circle r="16" strokeWidth="1.5" /></g>
      <text x="286" y="424" textAnchor="middle" fontSize="14" fontWeight="600" fill={ink}>25</text>
      <text x="286" y="496" textAnchor="middle" fontWeight="600" fill={ink}>4. Get 25 cents back</text>
      <text x="286" y="514" textAnchor="middle" fontSize="11.5" fill={quiet}>a small, visible reward</text>
      {disc(228, 241)}
      <g transform="translate(228 241)" {...iconStroke}><path d="M-18 4A20 20 0 0 1 14 -14" /><path d="M7 -20L15 -14L8 -7" /><path d="M18 -4A20 20 0 0 1 -14 14" /><path d="M-7 20L-15 14L-8 7" /></g>
      <text x="160" y="236" textAnchor="end" fontWeight="600" fill={ink}>5. Recycled</text>
      <text x="160" y="254" textAnchor="end" fontSize="11.5" fill={quiet}>into new material</text>
    </svg>
  );
}

export function ThreeForces({ className }: Props) {
  const disc = (x: number, y: number, r: number, c: string, o: number) => (
    <circle cx={x} cy={y} r={r} fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />
  );
  const flow = (x1: number, x2: number) => (
    <path d={`M${x1} 210H${x2}`} stroke={stone} strokeWidth="4" strokeLinecap="round" markerEnd="url(#ill-tf-head)" />
  );
  const force = (y: number, name: string, line: string) => (
    <>
      <text x="370" y={y - 4} fontWeight="600" fill={ink}>{name}</text>
      <text x="370" y={y + 14} fontSize="11.5" fill={quiet}>{line}</text>
    </>
  );
  return (
    <svg viewBox="0 0 760 352" role="img" aria-label="Technology offers options. Three forces decide which ones get used" fontSize="13" className={className}>
      <defs><Head id="ill-tf-head" color={stone} /></defs>
      <Title title="Technology offers options. Three forces decide which ones get used" />
      {flow(168, 266)}{flow(562, 598)}
      {disc(110, 210, 54, stone, 0.12)}
      <g transform="translate(110 206)" {...iconStroke}><path d="M-12 4A16 16 0 1 1 12 4C8 8 7 12 7 16H-7C-7 12 -8 8 -12 4Z" /><path d="M-6 22H6M-4 28H4" /></g>
      <text x="110" y="292" textAnchor="middle" fontWeight="600" fill={ink}>Technology</text>
      <text x="110" y="310" textAnchor="middle" fontSize="11.5" fill={quiet}>solar, batteries, steel</text>
      <rect x="272" y="70" width="284" height="268" rx="20" fill={leaf} fillOpacity="0.05" stroke={stone} strokeWidth="1.25" strokeDasharray="4 4" />
      <text x="414" y="92" textAnchor="middle" fontSize="11.5" fill={quiet}>The three forces</text>
      {disc(326, 136, 30, leaf, 0.14)}
      <g transform="translate(326 136)" {...iconStroke} strokeWidth={2.25}><circle r="10" /><circle r="3.5" /><path d="M0 -17V-12M0 12V17M-17 0H-12M12 0H17M-12 -12L-9 -9M9 9L12 12M-12 12L-9 9M9 -9L12 -12" /></g>
      {force(136, "Systems", "bottlenecks, feedback loops")}
      {disc(326, 214, 30, leaf, 0.14)}
      <g transform="translate(326 214)" {...iconStroke} strokeWidth={2.25}><path d="M-13 -13H2L15 0L0 15L-13 2Z" /><circle cx="-6" cy="-6" r="2.5" /></g>
      {force(214, "Economics", "prices, and who pays when")}
      {disc(326, 292, 30, leaf, 0.14)}
      <g transform="translate(326 294)" {...iconStroke} strokeWidth={2.25}><circle cy="-9" r="7" /><path d="M-13 15C-13 3 13 3 13 15" /></g>
      {force(292, "Behaviour", "habits, defaults, norms")}
      {disc(656, 210, 54, leaf, 0.2)}
      <g transform="translate(656 210)" {...iconStroke} strokeWidth={2.25}><circle r="22" /><ellipse rx="10" ry="22" /><path d="M-22 0H22M-19 -11H19M-19 11H19" /></g>
      <text x="656" y="292" textAnchor="middle" fontWeight="600" fill={ink}>What gets used</text>
      <text x="656" y="310" textAnchor="middle" fontSize="11.5" fill={quiet}>the world we build</text>
    </svg>
  );
}

export function FeedbackLoops({ className }: Props) {
  const R = 100;
  const arc = (cx: number, cy: number, a1: number, a2: number, c: string, m: string) => {
    const r = Math.PI / 180;
    const x1 = cx + R * Math.cos(a1 * r);
    const y1 = cy + R * Math.sin(a1 * r);
    const x2 = cx + R * Math.cos(a2 * r);
    const y2 = cy + R * Math.sin(a2 * r);
    return <path d={`M${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}`} fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" markerEnd={m} />;
  };
  const disc = (x: number, y: number, c: string, o: number) => <circle cx={x} cy={y} r="40" fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />;
  const two = (x: number, y: number, a: string, b: string, anchor: "start" | "middle" = "middle") => (
    <>
      <text x={x} y={y} textAnchor={anchor} fill={ink}>{a}</text>
      <text x={x} y={y + 17} textAnchor={anchor} fill={ink}>{b}</text>
    </>
  );
  const small = { ...iconStroke, strokeWidth: 2.25 };
  return (
    <svg viewBox="0 0 760 396" role="img" aria-label="Feedback loops can speed change up or lock it in place" fontSize="13" className={className}>
      <defs><Head id="ill-fl-a" color={leaf} /><Head id="ill-fl-g" color={stone} /></defs>
      <Title title="Feedback loops can speed change up or lock it in place" />
      <text x="190" y="76" textAnchor="middle" fontWeight="600" fill={ink}>A loop that speeds change up</text>
      {arc(190, 240, -60, 0, leaf, "url(#ill-fl-a)")}{arc(190, 240, 60, 120, leaf, "url(#ill-fl-a)")}{arc(190, 240, 180, 240, leaf, "url(#ill-fl-a)")}
      {disc(190, 140, leaf, 0.16)}
      <g transform="translate(190 140)" {...small}><path d="M-20 10L-14 -6H20L14 10Z" /><path d="M-17 2H17M-3 -6L-6 10M8 -6L5 10" /><circle cx="-12" cy="-18" r="5" /></g>
      {two(240, 130, "Solar gets", "cheaper", "start")}
      {disc(277, 290, leaf, 0.16)}
      <g transform="translate(277 290)" {...small}><path d="M-18 14V0L-8 -10L2 0V14Z" /><path d="M-2 14V2L7 -8L16 2V14" /><path d="M-14 -2L-8 -8" /></g>
      {two(277, 352, "More panels", "get installed")}
      {disc(103, 290, leaf, 0.16)}
      <g transform="translate(101 296)" {...small}><path d="M-20 14V-2L-10 4V-2L0 4V-2L10 4V-14H17V14Z" /></g>
      {two(103, 352, "Makers learn", "and scale up")}
      <text x="570" y="76" textAnchor="middle" fontWeight="600" fill={ink}>A loop that keeps things stuck</text>
      {arc(570, 240, -60, 0, stone, "url(#ill-fl-g)")}{arc(570, 240, 60, 120, stone, "url(#ill-fl-g)")}{arc(570, 240, 180, 240, stone, "url(#ill-fl-g)")}
      {disc(570, 140, stone, 0.12)}
      <g transform="translate(570 140)" {...small}><path d="M-20 18V-4H-8V18M-8 18V-18H6V18M6 18V0H18V18" /><path d="M-3 -10H1M-3 -2H1M-3 6H1" /></g>
      {two(620, 130, "Cities built", "around cars", "start")}
      {disc(657, 290, stone, 0.12)}
      <g transform="translate(657 288)" {...small}><path d="M-20 6V-2L-13 -10H9L18 -2V6Z" /><circle cx="-10" cy="8" r="4" /><circle cx="9" cy="8" r="4" /></g>
      {two(657, 352, "Driving is the", "easy choice")}
      {disc(483, 290, stone, 0.12)}
      <g transform="translate(483 290)" {...small}><path d="M-12 20L-5 -18M12 20L5 -18" /><path d="M0 14V9M0 2V-3M0 -10V-14" /></g>
      {two(483, 352, "More roads", "get built")}
    </svg>
  );
}

export function Rebound({ className }: Props) {
  const disc = (x: number, r: number, c: string, o: number) => (
    <circle cx={x} cy="164" r={r} fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />
  );
  const step = (x1: number, x2: number) => (
    <path d={`M${x1} 164H${x2}`} stroke={stone} strokeWidth="4" strokeLinecap="round" markerEnd="url(#ill-jv-head)" />
  );
  const label = (x: number, name: string, line: string, strong = false) => (
    <>
      <text x={x} y="240" textAnchor="middle" fontWeight="600" fill={ink}>{name}</text>
      <text x={x} y="258" textAnchor="middle" fontSize="11.5" fill={strong ? ink : quiet}>{line}</text>
    </>
  );
  return (
    <svg viewBox="0 0 760 318" role="img" aria-label="Efficiency alone can raise total consumption" fontSize="13" className={className}>
      <defs><Head id="ill-jv-head" color={stone} /></defs>
      <Title title="Efficiency alone can raise total consumption" subtitle="The Jevons paradox, or rebound effect" />
      {step(150, 226)}{step(330, 406)}{step(510, 586)}
      {disc(100, 46, stone, 0.12)}
      <g transform="translate(100 168)" {...iconStroke}><path d="M-20 6A20 20 0 0 1 20 6" /><path d="M0 6L-11 -6" /><circle cy="6" r="3" /></g>
      {label(100, "Better efficiency", "less fuel per trip")}
      {disc(280, 46, stone, 0.12)}
      <g transform="translate(274 164)" {...iconStroke}><circle r="13" /><path d="M22 -10V10M16 4L22 10L28 4" /></g>
      <text x="274" y="169" textAnchor="middle" fontSize="12" fontWeight="600" fill={ink}>€</text>
      {label(280, "Lower cost", "each trip is cheaper")}
      {disc(460, 46, stone, 0.12)}
      <g transform="translate(464 164)" {...iconStroke}><path d="M-18 6V-2L-11 -10H9L17 -2V6Z" /><circle cx="-9" cy="8" r="4" /><circle cx="8" cy="8" r="4" /><path d="M-30 -4H-24M-32 3H-26" /></g>
      {label(460, "More demand", "people drive more")}
      {disc(646, 54, sun, 0.22)}
      <g transform="translate(640 166)" {...iconStroke}><path d="M-12 20V-18H8V20Z" /><path d="M-8 -12H4V-2H-8Z" /><path d="M8 -10H13V8A3 3 0 0 0 19 8V-12" /><path d="M28 -4V-24M22 -18L28 -24L34 -18" /></g>
      {label(646, "Total fuel use", "can end up higher", true)}
      <text x="24" y="298" fontSize="11.5" fill={quiet}>Britain in the 1800s: steam engines used coal more efficiently, and the country burned more coal, not less.</text>
    </svg>
  );
}

const loopText = {
  en: {
    title: "You can only correct what you notice",
    left: "On autopilot", right: "With a sensor",
    setting: ["An old setting", "chosen long ago"], same: ["The same result", "every single time"],
    act: ["You act", "as usual"], see: ["You notice", "what happened"], adjust: ["You adjust", "one thing"],
  },
  de: {
    title: "Korrigieren kannst du nur, was dir auffällt",
    left: "Auf Autopilot", right: "Mit Sensor",
    setting: ["Eine alte Einstellung", "vor langer Zeit gewählt"], same: ["Dasselbe Ergebnis", "jedes einzelne Mal"],
    act: ["Du handelst", "wie immer"], see: ["Du merkst,", "was passiert ist"], adjust: ["Du änderst", "eine Sache"],
  },
};

export function NoticingLoop({ className, lang = "en" }: Props & { lang?: "en" | "de" }) {
  const t = loopText[lang];
  const R = 104;
  const cx = 530;
  const cy = 236;
  const head = `ill-nl-${lang}`;
  const arc = (a1: number, a2: number) => {
    const p = (a: number) => `${(cx + R * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(cy + R * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
    return <path d={`M${p(a1)}A${R} ${R} 0 0 1 ${p(a2)}`} fill="none" stroke={leaf} strokeWidth="4" strokeLinecap="round" markerEnd={`url(#${head}-a)`} />;
  };
  const disc = (x: number, y: number, c: string, o: number) => <circle cx={x} cy={y} r="42" fill={c} fillOpacity={o} stroke={c} strokeWidth="2" />;
  const label = (x: number, y: number, lines: string[], anchor: "start" | "middle" = "middle") => (
    <>
      <text x={x} y={y} textAnchor={anchor} fontWeight="600" fill={ink}>{lines[0]}</text>
      <text x={x} y={y + 18} textAnchor={anchor} fontSize="11.5" fill={quiet}>{lines[1]}</text>
    </>
  );
  return (
    <svg viewBox="0 0 760 400" role="img" aria-label={t.title} fontSize="13" className={className}>
      <defs><Head id={`${head}-a`} color={leaf} /><Head id={`${head}-g`} color={stone} /></defs>
      <Title title={t.title} />
      <text x="110" y="78" textAnchor="middle" fontWeight="600" fill={quiet}>{t.left}</text>
      <text x={cx} y="78" textAnchor="middle" fontWeight="600" fill={quiet}>{t.right}</text>
      <path d="M350 70V376" stroke={stone} strokeWidth="1.25" strokeDasharray="4 4" />
      <path d="M110 188V236" stroke={stone} strokeWidth="4" strokeLinecap="round" markerEnd={`url(#${head}-g)`} />
      {disc(110, 136, stone, 0.12)}
      <g transform="translate(110 136)" {...iconStroke}><circle r="17" /><path d="M0 0L-9 -10" /><path d="M-24 14L-20 11M24 14L20 11M0 -27V-23" /></g>
      {label(168, 133, t.setting, "start")}
      {disc(110, 292, stone, 0.12)}
      <g transform="translate(110 294)" {...iconStroke}><path d="M-20 -6H20L15 16H-15Z" /><path d="M-11 -6L-4 -20M11 -6L4 -20M-6 2V9M0 2V9M6 2V9" /></g>
      {label(168, 289, t.same, "start")}
      {arc(-44, 2)}{arc(64, 112)}{arc(178, 232)}
      {disc(cx, cy - R, leaf, 0.16)}
      <g transform={`translate(${cx} ${cy - R + 2})`} {...iconStroke}><path d="M-20 -6H20L15 16H-15Z" /><path d="M-11 -6L-4 -20M11 -6L4 -20M-6 2V9M0 2V9M6 2V9" /></g>
      {label(cx + 58, cy - R - 3, t.act, "start")}
      {disc(620, 288, sun, 0.22)}
      <g transform="translate(620 288)" {...iconStroke}><path d="M-24 0Q0 -26 24 0Q0 26 -24 0Z" /><circle r="7" /></g>
      {label(620, 352, t.see)}
      {disc(440, 288, leaf, 0.16)}
      <g transform="translate(440 288)" {...iconStroke}><path d="M-20 -11H20M-20 0H20M-20 11H20" /><circle cx="-8" cy="-11" r="4" fill={ink} /><circle cx="9" r="4" fill={ink} /><circle cx="-2" cy="11" r="4" fill={ink} /></g>
      {label(440, 352, t.adjust)}
    </svg>
  );
}

const footprintText = {
  en: {
    title: "The things we buy weigh more than the way we travel",
    subtitle: "Average greenhouse gas footprint in Germany, tonnes of CO2e per person per year",
    labels: ["Other things we buy", "Mobility", "Housing", "Food", "Public infrastructure", "Electricity"],
    source: "Source: Umweltbundesamt (2025), figures as of 2026. Total: 9.8 tonnes.",
  },
  de: {
    title: "Was wir kaufen, wiegt schwerer als unsere Wege",
    subtitle: "Durchschnittlicher Treibhausgas-Fußabdruck in Deutschland, Tonnen CO2e pro Person und Jahr",
    labels: ["Sonstiger Konsum", "Mobilität", "Wohnen", "Ernährung", "Öffentliche Infrastruktur", "Strom"],
    source: "Quelle: Umweltbundesamt (2025), Stand 2026. Summe: 9,8 Tonnen.",
  },
};
const footprintValues = [2.5, 2.1, 1.9, 1.6, 1.1, 0.6];

export function Footprint({ className, lang = "en" }: Props & { lang?: "en" | "de" }) {
  const t = footprintText[lang];
  const x0 = 200;
  const unit = 190;
  return (
    <svg viewBox="0 0 760 352" role="img" aria-label={t.title} fontSize="13" className={className}>
      <Title title={t.title} subtitle={t.subtitle} />
      {footprintValues.map((v, i) => {
        const y = 84 + i * 39;
        const w = v * unit;
        return (
          <g key={t.labels[i]}>
            <text x={x0 - 14} y={y + 17} textAnchor="end" fontWeight={i === 0 ? 600 : 400} fill={ink}>{t.labels[i]}</text>
            <path d={`M${x0} ${y}H${x0 + w - 4}a4 4 0 0 1 4 4V${y + 20}a4 4 0 0 1 -4 4H${x0}Z`} fill={i === 0 ? sun : stone} fillOpacity={i === 0 ? 1 : 0.6} />
            <text x={x0 + w + 10} y={y + 17} fontWeight={i === 0 ? 600 : 400} fill={ink}>{v.toLocaleString(lang === "de" ? "de-DE" : "en-GB")}</text>
          </g>
        );
      })}
      <path d={`M${x0} 78V309`} stroke={stone} strokeWidth="1.25" />
      <text x="24" y="336" fontSize="11.5" fill={quiet}>{t.source}</text>
    </svg>
  );
}

export function HeroLandscape({ className }: Props) {
  const turbine = (x: number, base: number, h: number, angle: number) => (
    <g>
      <path d={`M${x - 3} ${base}L${x - 1.2} ${base - h}H${x + 1.2}L${x + 3} ${base}Z`} fill="var(--paper)" fillOpacity="0.9" />
      <g transform={`translate(${x} ${base - h}) rotate(${angle})`} fill="var(--paper)" fillOpacity="0.9">
        <path d="M0 0L-3 -4L0 -46L3 -4Z" />
        <path d="M0 0L-3 -4L0 -46L3 -4Z" transform="rotate(120)" />
        <path d="M0 0L-3 -4L0 -46L3 -4Z" transform="rotate(240)" />
        <circle r="4" />
      </g>
    </g>
  );
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true" className={className}>
      <circle cx="380" cy="120" r="64" fill="var(--lime)" fillOpacity="0.9" />
      <circle cx="380" cy="120" r="96" fill="var(--lime)" fillOpacity="0.12" />
      {turbine(150, 300, 150, 12)}
      {turbine(260, 292, 118, 48)}
      {turbine(345, 312, 96, 80)}
      <path d="M0 330C90 280 170 296 260 318C350 340 430 300 520 280V420H0Z" fill="var(--leaf)" fillOpacity="0.55" />
      <path d="M0 372C110 340 210 352 300 368C380 382 450 360 520 346V420H0Z" fill="var(--leaf)" />
      <g fill="none" stroke="var(--lime)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M60 352L104 334H166L124 352Z" />
        <path d="M76 345H148M98 334L88 352M126 334L118 352" />
      </g>
    </svg>
  );
}

export const illustrations: Record<string, (props: Props) => React.ReactElement> = {
  "mass-balance": MassBalance,
  bottleneck: Bottleneck,
  "pfand-cycle": PfandCycle,
  "three-forces": ThreeForces,
  "feedback-loops": FeedbackLoops,
  rebound: Rebound,
  "noticing-loop": NoticingLoop,
  "noticing-loop-de": (props) => <NoticingLoop {...props} lang="de" />,
  footprint: Footprint,
  "footprint-de": (props) => <Footprint {...props} lang="de" />,
};
