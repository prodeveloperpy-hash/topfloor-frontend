import { useMemo, useState, type ReactNode } from 'react';

type IconName =
  | 'grid' | 'music' | 'play' | 'users' | 'briefcase' | 'mail' | 'receipt'
  | 'chart' | 'team' | 'settings' | 'search' | 'bell' | 'clock' | 'help'
  | 'chevron' | 'arrowUp' | 'arrowDown' | 'songs' | 'alert' | 'owner'
  | 'money' | 'send' | 'check' | 'more' | 'filter' | 'download' | 'plus'
  | 'upload' | 'link' | 'file' | 'x' | 'sparkle' | 'shield' | 'calendar';

const icons: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  music: <><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></>,
  play: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6M9 16h3"/></>,
  chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></>,
  team: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20v-2a5 5 0 0 1 10 0v2M14 16a4 4 0 0 1 7 2v2"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15a1.7 1.7 0 0 0-1.55-1H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63a1.7 1.7 0 0 0 1-1.55V3h4v.08a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9a1.7 1.7 0 0 0 1.55 1H21v4h-.08a1.7 1.7 0 0 0-1.52 1Z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3 2.45c-.5.17-.5.55-.5 1.55M12 17h.01"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  arrowUp: <path d="m7 11 5-5 5 5M12 18V6"/>,
  arrowDown: <path d="m7 13 5 5 5-5M12 6v12"/>,
  songs: <><path d="M8 18V6l10-2v12"/><circle cx="5" cy="18" r="3"/><circle cx="15" cy="16" r="3"/></>,
  alert: <><path d="M12 3 2 20h20Z"/><path d="M12 9v4M12 17h.01"/></>,
  owner: <><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></>,
  money: <><circle cx="12" cy="12" r="9"/><path d="M16 8.5c-.7-.6-1.7-1-3-1-1.7 0-3 .8-3 2s1.2 1.7 3 2 3 1 3 2.5-1.3 2.5-3 2.5c-1.4 0-2.6-.5-3.4-1.3M13 5v2.5M13 16.5V19"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  filter: <path d="M4 5h16l-6 7v5l-4 2v-7Z"/>,
  download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  upload: <><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v5h16v-5"/></>,
  link: <><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/></>,
  file: <><path d="M6 2h8l4 4v16H6Z"/><path d="M14 2v5h5M9 13h6M9 17h6"/></>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  sparkle: <><path d="m12 3 1.1 3.9L17 8l-3.9 1.1L12 13l-1.1-3.9L7 8l3.9-1.1Z"/><path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7Z"/></>,
  shield: <><path d="M12 3 4 6v5c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6Z"/><path d="m9 12 2 2 4-5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></>,
};

function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

const nav = [
  ['Overview', 'grid'], ['Music Recovery', 'music'], ['YouTube Recovery', 'play'],
  ['Copyright Owners', 'users'], ['Enquiries & Leads', 'briefcase'], ['Email & Follow-ups', 'mail'],
  ['Tax Support', 'receipt'], ['Reports & Analytics', 'chart'], ['Team Management', 'team'], ['Settings', 'settings'],
] as [string, IconName][];

const activity = [
  { action: 'Ownership match verified', song: 'Midnight Signals', owner: 'Aurora Publishing Ltd', status: 'Verified', date: 'Today, 10:42' },
  { action: 'Royalty issue identified', song: 'Slow Motion', owner: 'Maya Reynolds', status: 'Needs review', date: 'Today, 09:18' },
  { action: 'Enquiry response received', song: 'Coastal Lines EP', owner: 'Northstar Music Group', status: 'Response', date: 'Yesterday, 16:05' },
  { action: 'Catalogue import completed', song: 'James Cole Catalogue', owner: 'James Cole', status: 'Processed', date: 'Yesterday, 14:22' },
  { action: 'Recovery estimate updated', song: 'Afterglow', owner: 'Soundway Rights', status: 'Estimated', date: '12 Jun, 11:30' },
];

const songs = [
  ['Midnight Signals', 'Maya Reynolds', 'Neon Hours', 'GB-A1B-24-00142', 'Aurora Publishing', 'Verified', '£8.2k–£12.4k', '2 min ago'],
  ['Slow Motion', 'The New District', 'Open Roads', 'US-K4M-22-91834', 'Kobalt / Northstar', 'Review required', '£3.1k–£5.8k', '18 min ago'],
  ['Afterglow', 'James Cole', 'Afterglow', 'GB-X9P-21-30018', 'Soundway Rights', 'Opportunity', '£14.5k–£22k', '1 hr ago'],
  ['Golden State', 'Elena Park', 'Anywhere Else', 'US-R6T-23-71092', 'Independent', 'Researching', 'Calculating', '3 hrs ago'],
  ['Quiet Hours', 'Maya Reynolds', 'Neon Hours', 'GB-A1B-24-00156', 'Aurora Publishing', 'No issue found', '—', 'Yesterday'],
  ['Run It Back', 'Marcus Reid', 'Northbound', 'US-J2H-20-66219', 'Concord Music', 'Opportunity', '£6.8k–£9.2k', 'Yesterday'],
];

const statusStyle: Record<string, string> = {
  Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200', Processed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Response: 'bg-blue-50 text-blue-700 border-blue-200', Estimated: 'bg-violet-50 text-violet-700 border-violet-200',
  'Needs review': 'bg-amber-50 text-amber-700 border-amber-200', 'Review required': 'bg-amber-50 text-amber-700 border-amber-200',
  Opportunity: 'bg-blue-50 text-blue-700 border-blue-200', Researching: 'bg-slate-50 text-slate-600 border-slate-200',
  'No issue found': 'bg-slate-50 text-slate-600 border-slate-200',
};

function Badge({ children }: { children: ReactNode }) {
  const key = String(children);
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusStyle[key] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
    <span className={`mr-1.5 size-1.5 rounded-full ${key.includes('review') || key === 'Needs review' ? 'bg-amber-500' : key === 'Verified' || key === 'Processed' ? 'bg-emerald-500' : 'bg-blue-500'}`}/>{children}
  </span>;
}

function Button({ children, variant = 'primary', onClick }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'quiet'; onClick?: () => void }) {
  const cls = variant === 'primary' ? 'bg-brand text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,.7)] hover:bg-brand-dark' : variant === 'secondary' ? 'border border-white bg-white text-[#101B35] shadow-[0_6px_16px_-10px_rgba(60,40,120,.35)] hover:bg-[#FAF8FE]' : 'text-slate-600 hover:bg-white/70';
  return <button onClick={onClick} className={`inline-flex h-9 items-center justify-center gap-2 rounded-xl px-3.5 text-[13px] font-semibold transition ${cls}`}>{children}</button>;
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white bg-white/80 shadow-[0_10px_30px_-16px_rgba(60,40,120,.25)] backdrop-blur-sm ${className}`}>{children}</div>;
}

function Header({ title, description, actions }: { title: string; description: string; actions?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
    <div><h1 className="text-[24px] font-bold tracking-[-.025em] text-[#101B35]">{title}</h1><p className="mt-1 text-[13px] text-slate-500">{description}</p></div>
    <div className="flex items-center gap-2">{actions}</div>
  </div>;
}

function MetricCard({ label, value, change, icon, down, color = '#7C3AED', note }: { label: string; value: string; change: string; icon: IconName; down?: boolean; color?: string; note: string }) {
  const curves = down ? 'M1 17 C10 8, 17 11, 25 9 S42 18, 52 13 S66 18, 78 20 S90 13, 99 16' : 'M1 20 C10 18, 17 21, 25 14 S42 17, 52 10 S66 13, 78 7 S90 10, 99 3';
  return <Card className="relative overflow-hidden p-5">
    <span className="absolute inset-x-0 top-0 h-[3px]" style={{background:color}}/>
    <div className="flex items-start justify-between"><span className="grid size-10 place-items-center rounded-xl" style={{background:`${color}14`,color}}><Icon name={icon} size={19}/></span><button className="text-slate-300 hover:text-slate-500"><Icon name="more" size={17}/></button></div>
    <div className="mt-4 flex items-end justify-between gap-3"><div><span className="text-[11px] font-semibold text-slate-500">{label}</span><div className="mt-1 text-[25px] font-bold tracking-[-.04em] text-[#101B35]">{value}</div></div><svg width="100" height="28" viewBox="0 0 100 24"><path d={curves} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round"/><circle cx="99" cy={down ? 16 : 3} r="2.5" fill="white" stroke={color} strokeWidth="2"/></svg></div>
    <div className="mt-3 flex items-center justify-between pt-3 text-[10px]"><span className={`flex items-center font-bold ${down ? 'text-rose-600' : 'text-emerald-600'}`}><Icon name={down ? 'arrowDown' : 'arrowUp'} size={12}/>{change}</span><span className="text-slate-400">{note}</span></div>
  </Card>;
}

function Overview({ goTo }: { goTo: (page: string) => void }) {
  return <>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
      <div><div className="mb-1 flex items-center gap-2 text-[10px] font-semibold text-slate-400"><span>TOPFLOOR</span><Icon name="chevron" size={10}/><span className="text-brand">DASHBOARD</span></div><h1 className="text-[24px] font-bold tracking-[-.03em] text-[#101B35]">Good morning, Mia</h1><p className="mt-1 text-[12px] text-slate-500">Here’s what’s happening across your recovery operation today.</p></div>
      <div className="flex items-center gap-2"><Button variant="secondary"><Icon name="calendar" size={15}/>14 Jun – 13 Jul</Button><Button onClick={() => goTo('Music Recovery')}><Icon name="plus" size={15}/>New investigation</Button></div>
    </div>
    <Card className="mb-4 overflow-hidden border-0 bg-brand text-white shadow-[0_18px_40px_-18px_rgba(124,58,237,.75)]">
      <div className="relative flex flex-wrap items-center justify-between gap-5 px-6 py-5">
        <div className="absolute -right-10 -top-20 size-56 rounded-full border-[38px] border-white/[.06]"/>
        <div className="relative flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-white/15 text-[#FFD34D]"><Icon name="sparkle" size={21}/></span><div><b className="text-sm">Recovery momentum is up 14.6% this month</b><p className="mt-1 text-[11px] text-white/75">Your team identified 184 new opportunities with a combined estimated value of £286,400.</p></div></div>
        <div className="relative flex items-center gap-6"><div><span className="block text-[9px] font-semibold uppercase tracking-wider text-white/60">Monthly target</span><b className="mt-1 block text-lg">£412k <span className="text-[10px] font-normal text-white/70">of £500k</span></b></div><div className="relative grid size-14 place-items-center rounded-full text-[11px] font-bold" style={{background:'conic-gradient(#F5B400 0 82%, rgba(255,255,255,.28) 82% 100%)'}}><span className="grid size-11 place-items-center rounded-full bg-[#101B35]">82%</span></div></div>
      </div>
    </Card>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Songs checked" value="24,681" change="12.4%" icon="songs" color="#7C3AED" note="2,418 this month"/>
      <MetricCard label="Potential issues" value="1,284" change="8.7%" icon="alert" color="#E9A23B" note="184 newly identified"/>
      <MetricCard label="Est. recovery value" value="£1.84m" change="14.6%" icon="money" color="#16A36A" note="Estimated, not confirmed"/>
      <MetricCard label="Pending enquiries" value="128" change="3.1%" icon="send" color="#F5B400" note="18 require follow-up" down/>
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.75fr)]">
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="section-title">Recovery performance</h2><p className="section-sub">Processing volume and estimated opportunity value</p></div><div className="flex rounded-lg bg-[#EFEAFB] p-1 text-[10px] font-semibold"><button className="rounded-md bg-white px-2.5 py-1 text-[#101B35] shadow-sm">Value</button><button className="px-2.5 py-1 text-slate-400">Songs</button><button className="px-2.5 py-1 text-slate-400">Owners</button></div></div>
        <div className="mt-5 flex gap-8 border-b border-slate-100 pb-4"><div><span className="text-[10px] text-slate-400">Total estimated value</span><b className="mt-1 block text-xl text-[#101B35]">£1,842,640</b></div><div><span className="text-[10px] text-slate-400">Recovered this period</span><b className="mt-1 block text-xl text-[#101B35]">£184,200</b></div><div className="hidden sm:block"><span className="text-[10px] text-slate-400">Conversion rate</span><b className="mt-1 block text-xl text-[#101B35]">18.4%</b></div></div>
        <div className="mt-4 h-56">
          <svg viewBox="0 0 600 180" className="h-full w-full" preserveAspectRatio="none">
            {[25,65,105,145].map(y => <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#EEEAF8" strokeWidth="1"/>)}
            <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C3AED" stopOpacity=".18"/><stop offset="1" stopColor="#7C3AED" stopOpacity="0"/></linearGradient></defs>
            <path d="M0 155 C45 145,55 118,90 126 S145 148,180 108 S235 122,270 92 S325 110,360 74 S415 91,450 57 S505 69,540 39 S575 48,600 24 L600 180 L0 180Z" fill="url(#area)"/>
            <path d="M0 155 C45 145,55 118,90 126 S145 148,180 108 S235 122,270 92 S325 110,360 74 S415 91,450 57 S505 69,540 39 S575 48,600 24" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round"/>
            <path d="M0 165 C55 152,70 158,110 143 S170 151,210 128 S280 139,320 112 S390 122,430 91 S500 105,540 78 S575 80,600 62" fill="none" stroke="#16A36A" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round"/>
            <circle cx="540" cy="39" r="4" fill="white" stroke="#7C3AED" strokeWidth="3"/>
          </svg>
        </div>
        <div className="flex justify-between text-[10px] text-slate-400"><span>14 Jun</span><span>20 Jun</span><span>26 Jun</span><span>2 Jul</span><span>8 Jul</span><span>13 Jul</span></div>
      </Card>
      <div className="space-y-4">
        <Card className="p-5">
          <div className="flex items-center justify-between"><div><h2 className="section-title">Verification queue</h2><p className="section-sub">Priority items requiring review</p></div><span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">24 pending</span></div>
          <div className="mt-4 space-y-1">{[['Midnight Signals','Ownership conflict','High'],['Afterglow','Publisher mismatch','High'],['Run It Back','Territory evidence','Medium'],['Coastal Lines','Source validation','Medium']].map((x,i)=><button key={x[0]} className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left hover:bg-slate-50"><span className={`grid size-8 place-items-center rounded-lg ${i<2?'bg-rose-50 text-rose-600':'bg-amber-50 text-amber-600'}`}><Icon name="alert" size={14}/></span><span className="min-w-0 flex-1"><b className="block truncate text-[11px] text-slate-700">{x[0]}</b><span className="text-[9px] text-slate-400">{x[1]}</span></span><Icon name="chevron" size={13} className="text-slate-300"/></button>)}</div>
          <button className="mt-3 w-full border-t border-slate-100 pt-3 text-[10px] font-bold text-brand">View verification queue</button>
        </Card>
        <Card className="p-5">
          <h2 className="section-title">Quick actions</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">{[['Import catalogue','upload'],['Add owner','owner'],['Draft enquiry','mail'],['Create report','chart']].map(x=><button onClick={()=>x[0]==='Import catalogue'&&goTo('Music Recovery')} key={x[0]} className="flex flex-col items-start gap-2 rounded-lg border border-slate-100 p-3 text-[10px] font-semibold text-slate-600 transition hover:border-brand/30 hover:bg-brand-soft/60"><Icon name={x[1] as IconName} size={17} className="text-brand"/>{x[0]}</button>)}</div>
        </Card>
      </div>
    </div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_1.3fr]">
      <Card className="p-5">
        <div className="flex items-center justify-between"><div><h2 className="section-title">Opportunity pipeline</h2><p className="section-sub">Estimated value by stage</p></div><button className="text-[10px] font-bold text-brand" onClick={()=>goTo('Enquiries & Leads')}>View pipeline</button></div>
        <div className="mt-6 flex h-36 items-end gap-4 border-b border-slate-100 px-2">
          {[['New','£386k',78,'bg-brand'],['Research','£294k',62,'bg-sky-500'],['Enquiry','£248k',53,'bg-cyan-500'],['Agreement','£172k',38,'bg-amber-500'],['Recovery','£96k',24,'bg-emerald-500']].map(x=><div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={x[0]}><span className="text-[9px] font-semibold text-slate-500">{x[1]}</span><div className={`w-full max-w-9 rounded-t ${x[3]}`} style={{height:`${x[2]}%`}}/><span className="mb-[-24px] whitespace-nowrap text-[8px] text-slate-400">{x[0]}</span></div>)}
        </div><div className="h-6"/>
      </Card>
      <Card className="p-5">
        <div className="flex items-center justify-between"><div><h2 className="section-title">Recovery sources</h2><p className="section-sub">Opportunity mix and conversion performance</p></div><Icon name="more" size={17} className="text-slate-300"/></div>
        <div className="mt-5 grid items-center gap-6 sm:grid-cols-[150px_1fr]"><div className="relative mx-auto size-36 rounded-full" style={{background:'conic-gradient(#7C3AED 0 38%, #16A36A 38% 64%, #3B82F6 64% 83%, #E9A23B 83% 100%)'}}><div className="absolute inset-[17px] grid place-items-center rounded-full bg-white text-center"><div><b className="block text-xl text-[#101B35]">1,284</b><span className="text-[8px] text-slate-400">OPPORTUNITIES</span></div></div></div><div className="grid grid-cols-2 gap-x-6 gap-y-4">{[['Mechanical','488','38%','#7C3AED'],['Performance','334','26%','#16A36A'],['YouTube','244','19%','#3B82F6'],['Neighbouring','218','17%','#E9A23B']].map(x=><div key={x[0]}><div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{background:x[3]}}/><span className="text-[10px] text-slate-500">{x[0]}</span></div><div className="ml-4 mt-1"><b className="text-sm text-[#101B35]">{x[1]}</b><span className="ml-1 text-[9px] text-slate-400">{x[2]}</span></div></div>)}</div></div>
      </Card>
    </div>
    <Card className="mt-4 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="section-title">Recent recovery activity</h2><p className="section-sub">Live updates from catalogue, ownership and enquiry workflows</p></div><div className="flex gap-2"><Button variant="secondary"><Icon name="filter" size={13}/>Filter</Button><button className="px-2 text-[10px] font-bold text-brand">View all</button></div></div>
      <div className="overflow-x-auto"><table><thead><tr><th>Activity</th><th>Catalogue / song</th><th>Copyright owner</th><th>Status</th><th>Date</th><th></th></tr></thead><tbody>{activity.map((row,i)=><tr key={row.song}><td><div className="flex items-center gap-3"><span className={`grid size-8 place-items-center rounded-lg ${i===1?'bg-amber-50 text-amber-600':i===2?'bg-violet-50 text-violet-600':'bg-brand-soft text-brand'}`}><Icon name={i===1?'alert':i===2?'mail':'music'} size={15}/></span><span className="font-medium text-slate-700">{row.action}</span></div></td><td className="font-semibold text-[#101B35]">{row.song}</td><td>{row.owner}</td><td><Badge>{row.status}</Badge></td><td className="whitespace-nowrap text-slate-400">{row.date}</td><td><button className="text-slate-400"><Icon name="more"/></button></td></tr>)}</tbody></table></div>
    </Card>
  </>;
}

function MusicRecovery({ onImport, onSong }: { onImport: () => void; onSong: (name: string) => void }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(()=>songs.filter(s=>s.some(v=>v.toLowerCase().includes(query.toLowerCase()))),[query]);
  return <>
    <Header title="Music Recovery" description="Investigate catalogues, verify ownership and identify recovery opportunities." actions={<><Button variant="secondary"><Icon name="download" size={15}/>Export CSV</Button><Button onClick={onImport}><Icon name="upload" size={15}/>Import catalogue</Button></>}/>
    <div className="grid gap-3 md:grid-cols-4">
      {[['Songs in workspace','24,681','music'],['In investigation','2,418','search'],['Opportunities found','1,284','alert'],['Est. opportunity','£1.84m','money']].map(x=><Card className="flex items-center gap-4 p-4" key={x[0]}><span className="grid size-10 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name={x[2] as IconName}/></span><div><p className="text-[11px] font-medium text-slate-500">{x[0]}</p><p className="mt-0.5 text-xl font-bold text-[#101B35]">{x[1]}</p></div></Card>)}
    </div>
    <Card className="mt-4 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
        <div className="relative w-full max-w-sm"><Icon name="search" size={16} className="absolute left-3 top-2.5 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search songs, artists, ISRCs…" className="field pl-9"/></div>
        <div className="flex gap-2"><Button variant="secondary"><Icon name="filter" size={15}/>Filters <span className="rounded bg-brand-soft px-1.5 text-[10px] text-brand">2</span></Button><Button variant="secondary">Batch actions <Icon name="chevron" size={13}/></Button></div>
      </div>
      <div className="overflow-x-auto"><table><thead><tr><th><input type="checkbox"/></th><th>Song / artist</th><th>Album</th><th>ISRC</th><th>Publisher</th><th>Investigation status</th><th>Potential recovery</th><th>Last checked</th><th></th></tr></thead><tbody>{filtered.map((s,i)=><tr key={s[0]} className="cursor-pointer" onClick={()=>onSong(s[0])}><td onClick={e=>e.stopPropagation()}><input type="checkbox"/></td><td><div className="flex items-center gap-3"><span className={`grid size-9 place-items-center rounded-lg text-white ${['bg-brand','bg-[#101B35]','bg-[#E9A23B]','bg-[#16A36A]'][i%4]}`}><Icon name="music" size={16}/></span><div><b className="block text-[12px] text-[#101B35]">{s[0]}</b><span className="text-[11px] text-slate-400">{s[1]}</span></div></div></td><td>{s[2]}</td><td className="font-mono text-[10px]">{s[3]}</td><td>{s[4]}</td><td><Badge>{s[5]}</Badge></td><td><b className="text-slate-700">{s[6]}</b>{s[6]!=='—'&&s[6]!=='Calculating'&&<span className="block text-[9px] text-slate-400">Estimated, not confirmed</span>}</td><td className="whitespace-nowrap">{s[7]}</td><td><Icon name="chevron" size={15} className="text-slate-400"/></td></tr>)}</tbody></table></div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-[11px] text-slate-500"><span>Showing 1–6 of 24,681 songs</span><div className="flex gap-1"><button className="page-btn">Previous</button><button className="page-btn bg-[#101B35] text-white">1</button><button className="page-btn">2</button><button className="page-btn">3</button><button className="page-btn">Next</button></div></div>
    </Card>
  </>;
}

const leads = [
  ['Maya Reynolds','4 songs','£18k–£27k','M. Clarke','14 Jul'],
  ['Northstar Music Group','18 songs','£42k–£68k','S. Patel','15 Jul'],
  ['James Cole','7 songs','£24k–£36k','M. Clarke','16 Jul'],
  ['Elena Park','3 songs','£8k–£14k','A. Khan','18 Jul'],
  ['Soundway Rights','12 songs','£36k–£51k','S. Patel','19 Jul'],
];
function Leads() {
  const stages = [
    ['New Opportunity', 'bg-slate-400', leads.slice(0,2)],
    ['Research Completed', 'bg-violet-500', leads.slice(2,4)],
    ['Ready for Enquiry', 'bg-brand', leads.slice(4)],
    ['Awaiting Response', 'bg-amber-500', leads.slice(1,3)],
  ] as const;
  return <>
    <Header title="Enquiries & Leads" description="Move qualified recovery opportunities through your enquiry pipeline." actions={<><Button variant="secondary"><Icon name="filter" size={15}/>Filter</Button><Button><Icon name="plus" size={15}/>New lead</Button></>}/>
    <div className="mb-4 flex items-center justify-between"><div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold"><button className="rounded-md bg-[#101B35] px-3 py-1.5 text-white">Pipeline</button><button className="px-3 py-1.5 text-slate-500">Table</button></div><span className="text-xs text-slate-500"><b className="text-slate-700">£486k</b> estimated pipeline value</span></div>
    <div className="grid gap-3 overflow-x-auto pb-3 lg:grid-cols-4">
      {stages.map(stage=><div className="min-w-[250px] rounded-2xl bg-white/45 p-3" key={stage[0]}>
        <div className="mb-3 flex items-center justify-between px-1"><div className="flex items-center gap-2"><span className={`size-2 rounded-full ${stage[1]}`}/><b className="text-xs text-[#101B35]">{stage[0]}</b><span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-slate-500">{stage[2].length}</span></div><Icon name="more" size={16} className="text-slate-400"/></div>
        <div className="space-y-2">{stage[2].map((lead,i)=><Card className="p-3.5" key={lead[0]+stage[0]}>
          <div className="flex justify-between"><span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-xs font-bold text-brand">{lead[0].split(' ').map(x=>x[0]).slice(0,2).join('')}</span><Icon name="more" size={16} className="text-slate-300"/></div>
          <h3 className="mt-3 text-[13px] font-bold text-[#101B35]">{lead[0]}</h3><p className="mt-0.5 text-[11px] text-slate-400">{lead[1]} · Music recovery</p>
          <div className="my-3 border-t border-slate-100"/>
          <div className="flex justify-between text-[10px] text-slate-400"><span>Est. recovery</span><b className="text-slate-700">{lead[2]}</b></div>
          <div className="mt-3 flex items-center justify-between"><span className="grid size-6 place-items-center rounded-full bg-[#101B35] text-[8px] font-bold text-white">{lead[3].split(' ').map(x=>x[0]).join('')}</span><span className={`flex items-center gap-1 text-[10px] ${i===0?'text-amber-600':'text-slate-400'}`}><Icon name="calendar" size={11}/>{lead[4]}</span></div>
        </Card>)}</div>
        <button className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-2 text-[11px] font-semibold text-slate-500 hover:bg-white"><Icon name="plus" size={13}/>Add opportunity</button>
      </div>)}
    </div>
  </>;
}

function GenericPage({ page }: { page: string }) {
  const config: Record<string, [string,string,IconName, string[]]> = {
    'YouTube Recovery':['YouTube Recovery','Investigate public performance signals and potential video revenue issues.','play',['Channel / video','Public views','Potential issue','Est. opportunity']],
    'Copyright Owners':['Copyright Owners','A deduplicated directory of rights holders and associated recovery activity.','users',['Owner','Associated songs','Est. recovery','Enquiry status']],
    'Email & Follow-ups':['Email & Follow-ups','Prepare approved enquiries and keep every conversation on schedule.','mail',['Recipient','Subject','Approval','Follow-up']],
    'Tax Support':['Tax Support','Organise client income, expenses and supporting documentation.','receipt',['Client','Income','Expenses','Review status']],
    'Reports & Analytics':['Reports & Analytics','Measure catalogue throughput, conversion and recovery performance.','chart',['Report','Period','Owner','Last generated']],
    'Team Management':['Team Management','Manage invitations, roles, permissions and team activity.','team',['Team member','Role','Access','Last active']],
    'Settings':['Settings','Configure workspace preferences, integrations and security.','settings',['Setting','Description','Status','Updated']],
  };
  const c=config[page]||config.Settings;
  const rows = page==='Copyright Owners'
    ? [['Aurora Publishing Ltd','46 songs','£82k–£124k','Enquiry sent'],['Maya Reynolds','12 songs','£28k–£41k','Research complete'],['Northstar Music Group','84 songs','£142k–£218k','Awaiting response'],['James Cole','7 songs','£24k–£36k','Ready for enquiry']]
    : page==='YouTube Recovery'
    ? [['Maya Reynolds — Midnight Signals','4.8m','Unclaimed usage signal','£6.4k–£9.8k'],['Northstar Sessions','2.1m','Ownership requires verification','£2.8k–£5.2k'],['James Cole — Afterglow','8.7m','Monetisation mismatch','£12k–£18k'],['Elena Park Official','940k','No issue found','—']]
    : [['Q2 Recovery Performance','Apr–Jun 2025','Sarah Patel','Today'],['Catalogue Processing','Last 30 days','Mia Clarke','Yesterday'],['YouTube Recovery','Q2 2025','Alex Khan','10 Jul'],['Team Productivity','Jun 2025','Sarah Patel','2 Jul']];
  return <>
    <Header title={c[0]} description={c[1]} actions={<><Button variant="secondary"><Icon name="download" size={15}/>Export</Button><Button><Icon name="plus" size={15}/>{page==='Email & Follow-ups'?'Compose email':'Create new'}</Button></>}/>
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-4"><div className="relative w-72"><Icon name="search" size={15} className="absolute left-3 top-2.5 text-slate-400"/><input className="field pl-9" placeholder={`Search ${page.toLowerCase()}…`}/></div><Button variant="secondary"><Icon name="filter" size={14}/>Filters</Button></div>
        <div className="overflow-x-auto"><table><thead><tr>{c[3].map(h=><th key={h}>{h}</th>)}<th></th></tr></thead><tbody>{rows.map((r,i)=><tr key={r[0]}><td><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name={c[2]} size={16}/></span><b className="text-[#101B35]">{r[0]}</b></div></td><td>{r[1]}</td><td className="font-semibold text-slate-700">{r[2]}</td><td><Badge>{r[3]}</Badge></td><td><Icon name="chevron" size={15} className="text-slate-400"/></td></tr>)}</tbody></table></div>
      </Card>
      <div className="space-y-4">
        <Card className="p-5"><div className="flex items-center justify-between"><h2 className="section-title">Workspace summary</h2><span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name={c[2]} size={16}/></span></div><div className="mt-4 space-y-3">{[['Active records','846'],['Requires attention','24'],['Updated this week','128']].map(x=><div className="flex justify-between border-b border-slate-100 pb-3 text-xs" key={x[0]}><span className="text-slate-500">{x[0]}</span><b className="text-[#101B35]">{x[1]}</b></div>)}</div></Card>
        <Card className="p-5"><h2 className="section-title">Manual verification</h2><p className="mt-2 text-xs leading-5 text-slate-500">Automated findings are signals only. Ownership and recovery values must be manually verified before external communication.</p><button className="mt-4 text-xs font-semibold text-brand">Review verification policy →</button></Card>
      </div>
    </div>
  </>;
}

function ImportModal({ close }: { close: () => void }) {
  return <div className="fixed inset-0 z-50 grid place-items-center bg-[#101B35]/50 p-4 backdrop-blur-[2px]" onMouseDown={close}><div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl" onMouseDown={e=>e.stopPropagation()}>
    <div className="flex items-start justify-between border-b border-slate-100 p-5"><div><h2 className="text-lg font-bold text-[#101B35]">Import music catalogue</h2><p className="mt-1 text-xs text-slate-500">Add catalogue links or upload a CSV for batch processing.</p></div><button onClick={close} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><Icon name="x"/></button></div>
    <div className="p-5"><label className="text-xs font-semibold text-slate-700">Catalogue link</label><div className="mt-2 flex gap-2"><div className="relative flex-1"><Icon name="link" size={15} className="absolute left-3 top-3 text-slate-400"/><input className="field h-10 pl-9" placeholder="Paste a Spotify, Apple Music or supported URL"/></div><Button>Add link</Button></div>
      <div className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400"><span className="h-px flex-1 bg-slate-100"/>or upload a file<span className="h-px flex-1 bg-slate-100"/></div>
      <div className="rounded-xl border-2 border-dashed border-brand/30 bg-brand-soft/50 px-6 py-9 text-center"><span className="mx-auto grid size-11 place-items-center rounded-xl bg-white text-brand shadow-sm"><Icon name="upload"/></span><p className="mt-3 text-sm font-semibold text-[#101B35]">Drop your CSV file here</p><p className="mt-1 text-[11px] text-slate-400">or click to browse · Maximum file size 50MB</p><Button variant="secondary"><span className="mt-3">Choose file</span></Button></div>
      <div className="mt-4 flex items-start gap-3 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-800"><Icon name="alert" size={16} className="mt-0.5 shrink-0"/>Estimated values generated during processing are indicators only and do not represent confirmed unpaid royalties.</div>
    </div>
    <div className="flex justify-end gap-2 border-t border-slate-100 p-4"><Button variant="secondary" onClick={close}>Cancel</Button><Button onClick={close}>Start processing</Button></div>
  </div></div>;
}

function SongDrawer({ song, close }: { song: string; close: () => void }) {
  return <div className="fixed inset-0 z-50 bg-[#101B35]/35" onMouseDown={close}><aside className="absolute right-0 top-0 h-full w-full max-w-2xl overflow-y-auto bg-[#F8F6FD] shadow-2xl" onMouseDown={e=>e.stopPropagation()}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4"><div className="flex items-center gap-3"><button onClick={close} className="rounded-lg border border-slate-200 p-2 text-slate-500"><Icon name="x" size={16}/></button><div><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Song investigation</p><h2 className="font-bold text-[#101B35]">{song}</h2></div></div><Button>Mark verified</Button></div>
    <div className="space-y-4 p-6">
      <Card className="p-5"><div className="flex gap-4"><span className="grid size-16 place-items-center rounded-xl bg-gradient-to-br from-brand to-[#101B35] text-white"><Icon name="music" size={25}/></span><div className="flex-1"><h3 className="text-lg font-bold text-[#101B35]">{song}</h3><p className="text-xs text-slate-500">Maya Reynolds · Neon Hours · 2024</p><div className="mt-3 flex gap-2"><Badge>Verified</Badge><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">92% confidence</span></div></div></div></Card>
      <div className="grid gap-4 sm:grid-cols-2"><Card className="p-5"><h3 className="section-title">Rights information</h3><dl className="detail-list"><div><dt>ISRC</dt><dd>GB-A1B-24-00142</dd></div><div><dt>Publisher</dt><dd>Aurora Publishing Ltd</dd></div><div><dt>Copyright owner</dt><dd>Maya Reynolds</dd></div><div><dt>Last verification</dt><dd>13 July 2025</dd></div></dl></Card><Card className="p-5"><h3 className="section-title">Estimated opportunity</h3><p className="mt-4 text-2xl font-bold text-[#101B35]">£8,200–£12,400</p><p className="mt-2 text-[11px] leading-5 text-slate-500">Modelled estimate based on available usage and rights data. This is not a confirmed unpaid amount.</p><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full w-4/5 rounded-full bg-brand"/></div></Card></div>
      <Card className="p-5"><div className="flex items-center justify-between"><div><h3 className="section-title">Evidence & sources</h3><p className="section-sub">Sources supporting this investigation</p></div><span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700"><Icon name="shield" size={14}/>3 sources checked</span></div><div className="mt-4 space-y-2">{[['Spotify catalogue metadata','Matched','Checked 2 min ago'],['Public repertoire database','Ownership match','Checked today'],['Publisher catalogue record','Manual verification needed','Updated 8 Jul']].map((x,i)=><div className="flex items-center gap-3 rounded-lg border border-slate-100 p-3" key={x[0]}><span className={`grid size-8 place-items-center rounded-lg ${i===2?'bg-amber-50 text-amber-600':'bg-emerald-50 text-emerald-600'}`}><Icon name={i===2?'alert':'check'} size={15}/></span><div className="flex-1"><b className="block text-xs text-slate-700">{x[0]}</b><span className="text-[10px] text-slate-400">{x[2]}</span></div><span className="text-[10px] font-semibold text-slate-500">{x[1]}</span></div>)}</div></Card>
      <Card className="border-amber-200 bg-amber-50/50 p-4"><div className="flex gap-3"><Icon name="alert" className="shrink-0 text-amber-600"/><div><b className="text-xs text-amber-900">Manual verification required</b><p className="mt-1 text-[11px] leading-5 text-amber-800">Confirm ownership, territory and relevant accounting periods before preparing an enquiry.</p></div></div></Card>
    </div>
  </aside></div>;
}

export default function App() {
  const [page, setPage] = useState('Overview');
  const [importOpen, setImportOpen] = useState(false);
  const [song, setSong] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const content = page==='Overview' ? <Overview goTo={setPage}/> : page==='Music Recovery' ? <MusicRecovery onImport={()=>setImportOpen(true)} onSong={setSong}/> : page==='Enquiries & Leads' ? <Leads/> : <GenericPage page={page}/>;
  const navItem = ([label, icon]: [string, IconName]) => <button key={label} onClick={()=>{setPage(label);setMobileOpen(false)}} className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[11px] font-semibold transition ${page===label?'bg-white/90 text-brand shadow-[0_6px_18px_-8px_rgba(40,10,90,.45)]':'text-white/95 hover:bg-white/10'}`}><span className={`grid size-7 place-items-center rounded-lg ${page===label?'bg-gold text-white shadow-sm':'bg-white/15 text-white'}`}><Icon name={icon} size={15}/></span><span className="flex-1">{label}</span>{label==='Enquiries & Leads'&&<span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold text-brand">18</span>}</button>;
  return <div className="app-bg min-h-screen text-slate-600">
    <aside className={`fixed inset-y-2 left-2 z-40 flex w-[244px] flex-col overflow-hidden rounded-[22px] bg-gradient-to-b from-[#7C4DEB] to-[#5B2BC9] text-white shadow-[0_20px_50px_-20px_rgba(124,58,237,.6)] transition-transform lg:translate-x-0 ${mobileOpen?'translate-x-0':'-translate-x-[110%]'}`}>
      <div className="flex h-16 items-center gap-2.5 border-b border-white/15 px-5"><span className="logo-mark"><span/><span/><span/></span><div><b className="block text-[17px] tracking-[-.03em] text-white">TopFloor</b><span className="block text-[8px] font-semibold uppercase tracking-[.17em] text-white/55">Music Recovery</span></div><button className="ml-auto grid size-7 place-items-center rounded-lg border border-white/40 bg-white/25 text-white hover:bg-white/35"><Icon name="grid" size={15}/></button></div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="px-3 pb-2 text-[8px] font-bold uppercase tracking-[.14em] text-white/60">Workspace</div>
        <div className="space-y-1">{nav.slice(0,8).map(navItem)}</div>
        <div className="mb-2 mt-5 px-3 text-[8px] font-bold uppercase tracking-[.14em] text-white/60">Administration</div>
        <div className="space-y-1">{nav.slice(8).map(navItem)}</div>
      </nav>
      <div className="mx-3 mb-3 rounded-xl border border-white/20 bg-[#4C1D95]/70 p-3 text-white shadow-[0_8px_20px_-10px_rgba(40,10,90,.5)]"><div className="mb-3 flex items-center gap-2"><span className="grid size-7 place-items-center rounded-lg bg-white/15 text-gold"><Icon name="shield" size={14}/></span><div><b className="block text-[9px]">Verification coverage</b><span className="text-[8px] text-white/70">Workspace health</span></div><b className="ml-auto text-[10px]">86%</b></div><div className="h-1 rounded-full bg-white/20"><div className="h-full w-[86%] rounded-full bg-gold"/></div></div>
      <div className="border-t border-white/15 p-3"><button className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-white/10"><span className="grid size-9 place-items-center rounded-full bg-[#101B35] text-[10px] font-bold text-white">MC</span><span className="min-w-0 flex-1"><b className="block truncate text-[11px] text-white">Mia Clarke</b><span className="block text-[9px] text-white/60">Recovery Manager</span></span><Icon name="more" size={16} className="text-white/60"/></button></div>
    </aside>
    <div className="lg:pl-[260px]">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-[#F8F6FD]/70 px-4 backdrop-blur-md md:px-6">
        <div className="flex items-center gap-3"><button onClick={()=>setMobileOpen(!mobileOpen)} className="grid size-9 place-items-center rounded-lg border border-white bg-white shadow-sm lg:hidden"><Icon name="grid"/></button><div className="relative hidden w-[340px] md:block"><Icon name="search" size={16} className="absolute left-3 top-3 text-slate-400"/><input className="field h-10 rounded-xl border-white bg-white/90 pl-9 shadow-[0_6px_20px_-10px_rgba(60,40,120,.3)]" placeholder="Search songs, owners, leads, ISRCs…"/><kbd className="absolute right-2.5 top-2.5 rounded border border-[#E4DEF5] bg-white px-1.5 text-[9px] text-slate-400">⌘ K</kbd></div></div>
        <div className="flex items-center gap-1"><button className="top-btn hidden xl:flex"><span className="size-1.5 rounded-full bg-emerald-500"/><span>All systems operational</span></button><span className="mx-2 hidden h-6 w-px bg-[#E0D9F2] sm:block"/><button className="top-btn hidden md:flex"><Icon name="clock" size={17}/><span>Activity</span></button><button className="top-btn hidden sm:flex"><Icon name="help" size={17}/></button><button className="relative grid size-9 place-items-center rounded-xl border border-white bg-white text-slate-500 shadow-[0_6px_16px_-8px_rgba(60,40,120,.35)] hover:bg-[#FAF8FE]"><Icon name="bell" size={18}/><span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-brand ring-2 ring-white"/></button><span className="ml-2 grid size-8 place-items-center rounded-full bg-brand text-[9px] font-bold text-white ring-2 ring-white">MC</span><Icon name="chevron" size={12} className="rotate-90 text-slate-400"/></div>
      </header>
      <main className="mx-auto max-w-[1640px] p-4 md:p-6 lg:p-7">{content}</main>
    </div>
    <button aria-label="Ask TopFloor AI" className="fixed right-4 top-1/2 z-30 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,.7)] ring-4 ring-white/70 transition hover:bg-brand-dark"><Icon name="sparkle" size={20}/></button>
    {importOpen&&<ImportModal close={()=>setImportOpen(false)}/>}
    {song&&<SongDrawer song={song} close={()=>setSong(null)}/>}
  </div>;
}
