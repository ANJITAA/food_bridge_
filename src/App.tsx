import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const icons = {
  leaf: 'M20 4c-6-1-13 1-14 7-1 4 2 7 6 6 6-1 8-7 8-13ZM4 20c3-5 7-8 12-11',
  logo: 'M5 12h14a7 7 0 0 1-14 0ZM12 11c0-4 3-6 7-6-1 4-3 6-7 6ZM11 10C9 7 7 7 5 7c0 3 2 4 5 4M9 20h6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
  chev: 'm6 9 6 6 6-6',
  utensils: 'M4 3v7a3 3 0 0 0 6 0V3M7 3v18M20 3c-4 2-5 6-5 11h5m0-11v18',
  shop: 'M3 9l2-5h14l2 5v3a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2V9Zm2 6v5h14v-5M3 9h18',
  heart: 'M20.8 5.6a5.3 5.3 0 0 0-7.5 0L12 7l-1.3-1.4a5.3 5.3 0 0 0-7.5 7.5L12 22l8.8-8.9a5.3 5.3 0 0 0 0-7.5Z',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2',
  box: 'm3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10m-4-16 9 4',
  shield: 'M12 22s8-3 8-11V5l-8-3-8 3v6c0 8 8 11 8 11Zm-4-11 3 3 5-5',
  chart: 'M4 3v17h17M8 15l4-5 4 2 5-7',
  truck: 'M1 5h14v12H1V5Zm14 4h4l4 4v4h-8M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm13 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  search: 'M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6',
  bell: 'M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10m-8 13h4',
  qr: 'M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h3v3h3v3h-6zM11 12h2m7 0h1m-9 8v1',
  plus: 'M12 5v14M5 12h14',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  image: 'M3 3h18v18H3zm0 15 6-6 4 4 3-3 5 5m-4-9h.01',
}
type IconName = keyof typeof icons
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={icons[name]} /></svg>
}

const shell = 'mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12'
const card = 'rounded-2xl border border-line bg-white shadow-[0_4px_24px_#1d442508]'
const field = 'min-h-11 w-full rounded-xl border border-[#c5d4c9] bg-white px-3 py-2 text-sm text-ink'
const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0'
function Button({ children, onClick, variant = 'solid', disabled, type = 'button', className = '' }: { children: ReactNode; onClick?: () => void; variant?: 'solid' | 'outline' | 'plain'; disabled?: boolean; type?: 'submit' | 'button'; className?: string }) {
  return <button type={type} className={`${btn} ${variant === 'solid' ? 'bg-forest text-white hover:bg-[#105538] shadow-[0_4px_12px_#176b4520]' : variant === 'outline' ? 'border border-[#b9cfc0] bg-white text-forest hover:bg-[#ecf6ed]' : 'text-forest hover:bg-[#e7f1e8]'} ${className}`} onClick={onClick} disabled={disabled}>{children}</button>
}
function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return <div role="img" aria-label={alt} className={`grid place-items-center bg-[#deecdf] text-forest ${className}`}><Icon name="image" size={36}/></div>
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} onError={() => setBad(true)} />
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-[#d5e7d7] bg-[#eaf4e9] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[.13em] text-[#215f42]">{children}</span>
}
function Heading({ label, title, desc, center = false }: { label: string; title: string; desc?: string; center?: boolean }) {
  return <div className={`mb-8 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}><Eyebrow>{label}</Eyebrow><h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-.045em] sm:text-5xl">{title}</h1>{desc && <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{desc}</p>}</div>
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 content-start gap-1.5 text-sm font-bold">{label}{children}</label>
}

type Page = 'home' | 'how' | 'explore' | 'business' | 'ngo' | 'bags' | 'map' | 'impact' | 'pricing' | 'detail'
type Role = 'Business' | 'NGO / Shelter' | 'Individual'
type Listing = { id: string; name: string; donor: string; area: string; category: string; diet: string; quantity: number; unit: string; dist: number; prep: number; safe: number; pickup: number; storage: string; allergens: string; image: string; kind: 'donation' | 'bag'; price?: number; original?: number; custom?: boolean; recurring?: boolean; collection: string }
type Pickup = { id: string; listing: Listing; quantity: number; status: number; scheduled?: string; receipt?: string }
const minute = 60000
const amount = (n:number, unit:string) => `${n} ${n===1?unit.replace(/s$/,''):unit}`
const initial = Date.now()
const sample = [
  ['Fresh Vegetable Meals','The Green Kitchen','Connaught Place','Prepared Meals','Vegetarian',25,'portions',1.2,'donation',0,0,'Milk; prepared in a shared kitchen'],
  ['Assorted Bakery Bread','Rise & Crumb Bakery','Khan Market','Bakery','Vegetarian',40,'pieces',2.4,'bag',99,249,'Wheat, milk; may contain nuts'],
  ['Fresh Sandwich Packs','The Daily Deli','Lodhi Colony','Prepared Meals','Vegan',15,'packs',3.1,'donation',0,0,'Wheat, soy; may contain sesame'],
  ['Vegetable Biryani','Dilli Darbar Kitchen','Karol Bagh','Prepared Meals','Vegetarian',20,'portions',4.6,'donation',0,0,'Milk and cashews'],
  ['Packaged Grocery Rescue Bag','Harvest Market','Defence Colony','Packaged Goods','Vegan',10,'bags',6.8,'bag',149,349,'Check labels; may contain nuts or soy'],
] as const
const demoListings: Listing[] = sample.map(([name,donor,area,category,diet,quantity,unit,dist,kind,price,original,allergens],i) => ({
  id: String(i+1), name, donor, area, category, diet, quantity, unit, dist, kind, price, original, allergens,
  image: `/images/food-${i}.webp`, prep: initial - (30+i*12)*minute, safe: initial+(105+i*42)*minute, pickup: initial+(15+i*30)*minute,
  storage: kind === 'bag' ? 'Dry, sealed packaging. Follow product labels.' : 'Temperature-controlled storage; confirm handling with the donor.', collection:'Collect from the donor counter',
}))
const categories = ['Prepared Meals','Bakery','Packaged Goods','Produce']
const steps: { name: string; hi: string; icon: IconName; text: string; detail: string }[] = [
  { name:'List', hi:'सूची बनाएँ', icon:'box', text:'Businesses list surplus food in under a minute.', detail:'Add a photo, quantity, allergens, and a safe-until time so partners know exactly what is available.' },
  { name:'Match', hi:'मिलान', icon:'pin', text:'Find nearby verified NGOs with the right capacity.', detail:'The demo considers distance, food category, remaining safe time, required portions, and partner capacity.' },
  { name:'Collect', hi:'संग्रह', icon:'truck', text:'Coordinate a pickup within 90 minutes when safe.', detail:'Choose a collection window with the NGO or a delivery partner before the safe-until deadline.' },
  { name:'Verify', hi:'पुष्टि', icon:'shield', text:'Confirm handover with a QR and receipt photo.', detail:'The QR confirms handover only. Applicable food-safety requirements still apply.' },
  { name:'Report', hi:'रिपोर्ट', icon:'chart', text:'See every contribution in your impact report.', detail:'Review meal, waste, and estimated emissions metrics, then export a sample ESG report.' },
]
const stages = ['Finding Nearby NGOs','NGO Request Sent','Donation Accepted','Pickup Scheduled','Food Successfully Delivered']
const plans = [
  {name:'Starter',price:'₹0', features:['Basic food listings','Donation tracking','Monthly impact summary']},
  {name:'Growth',price:'₹999',features:['Unlimited listings','Pickup coordination','Advanced analytics','ESG reports']},
  {name:'Enterprise',price:'₹4,999',features:['Multi-location management','Advanced reporting','Dedicated support','Corporate sustainability dashboard']},
]
const stats: { icon: IconName; count: number; label: string; hi: string; tone: string }[] = [
  {icon:'utensils',count:25000,label:'Meals Rescued',hi:'भोजन बचाए गए',tone:'bg-[#e8f4e9] text-[#216444]'},
  {icon:'shop',count:150,label:'Food Partners',hi:'खाद्य भागीदार',tone:'bg-[#fff1e1] text-[#985019]'},
  {icon:'heart',count:60,label:'NGO Partners',hi:'एनजीओ भागीदार',tone:'bg-[#e8f4e9] text-[#216444]'},
  {icon:'leaf',count:12000,label:'Kg of Food Saved',hi:'किलो भोजन बचाया',tone:'bg-[#fff1e1] text-[#985019]'},
]
const time = (ms:number) => new Date(ms).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})
const remaining = (ms:number, now:number) => {
  const mins = Math.max(0,Math.ceil((ms-now)/minute))
  return mins === 0 ? 'Expired' : mins > 59 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins}m`
}
function Counter({ value }: { value:number }) {
  const [count,setCount] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    let frame = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry=>entry.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now:number) => { const p=Math.min(1,(now-start)/620); setCount(Math.round(value*(1-(1-p)**3))); if(p<1) frame=requestAnimationFrame(tick) }
      frame=requestAnimationFrame(tick)
    })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  },[value])
  return <span ref={ref}>{count.toLocaleString('en-US')}</span>
}

function Flow({ compact = false, hi = false, start }: { compact?:boolean; hi?:boolean; start:()=>void }) {
  const [active,setActive] = useState(0)
  return <section className={`${shell} ${compact ? 'py-15 sm:py-20' : 'py-12 sm:py-20'}`}>
    <Heading center label={hi?'प्रक्रिया':'THE RESCUE JOURNEY'} title={hi?'अतिरिक्त भोजन से उम्मीद तक':'How FoodBridge Works'} desc={hi?'पाँच आसान चरणों में अतिरिक्त भोजन ज़रूरतमंद लोगों तक पहुँचाएँ।':'Five simple steps to get good food where it belongs — on someone’s plate.'}/>
    <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <svg aria-hidden="true" className="pointer-events-none absolute -top-2 hidden h-8 w-full text-[#83b699] lg:block" viewBox="0 0 1000 32" preserveAspectRatio="none"><path d="M100 16H900" stroke="currentColor" strokeWidth="2" strokeDasharray="5 8" className="motion-safe:animate-[route-dash_2s_linear_infinite]"/></svg>
      {steps.map((step,i)=><button key={step.name} aria-pressed={active===i} onClick={()=>setActive(i)} className={`${card} relative p-5 text-left transition hover:-translate-y-1 ${active===i?'border-forest bg-[#f0f8ef] ring-1 ring-forest':'hover:border-[#9ccbac]'}`}><span className="mb-4 flex items-center justify-between text-forest"><Icon name={step.icon} size={25}/><span className="text-xs font-extrabold">0{i+1}</span></span><h2 className="font-display text-lg font-extrabold">{hi?step.hi:step.name}</h2><p className="mt-2 text-sm leading-6 text-muted">{step.text}</p></button>)}
    </div>
    <div className="mx-auto mt-6 max-w-2xl text-center"><p className="min-h-14 text-sm leading-6 text-muted" aria-live="polite">{steps[active].detail}</p><Button onClick={start}>{hi?'अपनी भोजन बचाव यात्रा शुरू करें':'Start Your Food Rescue Journey'} <Icon name="arrow" size={17}/></Button></div>
  </section>
}

function ListingCard({ listing:l, now, open, reserve, accept }: { listing:Listing; now:number; open:()=>void; reserve:()=>void; accept?:boolean }) {
  return <article className={`${card} group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg`}>
    <button onClick={open} className="relative block w-full text-left" aria-label={`View ${l.name}`}><Photo src={l.image} alt={l.name} className="h-48 w-full"/><span className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-extrabold ${l.kind==='donation'?'bg-[#eaf7e8] text-[#215b3e]':'bg-[#ffead5] text-[#843c0c]'}`}>{l.kind==='donation'?'NGO DONATION':`${Math.round((1-(l.price||0)/(l.original||1))*100)}% OFF · RESCUE BAG`}</span></button>
    <div className="p-5"><p className="text-sm font-bold text-forest">{l.donor}</p><button className="min-h-11 text-left font-display text-xl font-extrabold hover:text-forest" onClick={open}>{l.name}</button><p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted"><span className="inline-flex items-center gap-1"><Icon name="pin" size={15}/>{l.area} · {l.dist} km</span><span>{l.quantity} {l.unit} available</span></p><dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 text-sm"><div><dt className="text-muted">Prepared</dt><dd className="font-bold">{time(l.prep)}</dd></div><div><dt className="text-muted">Safe until {time(l.safe)}</dt><dd className="font-bold text-[#985019]">{remaining(l.safe,now)}</dd></div></dl><p className="mt-3 text-sm text-muted"><b>Allergens:</b> {l.allergens}</p>
    {l.kind==='bag' && <p className="mt-3 text-lg font-extrabold text-forest">₹{l.price} <del className="text-sm font-medium text-muted">₹{l.original}</del></p>}
    <Button className="mt-4 w-full" onClick={reserve} disabled={!l.quantity || l.safe<=now}>{l.kind==='bag'?'Reserve & Pay':accept?'Accept Donation':'Request Donation'}<Icon name="arrow" size={16}/></Button></div>
  </article>
}

function Marketplace({ listings, now, mode, showMap, open, reserve, hi }: { listings:Listing[]; now:number; mode:'explore'|'bags'; showMap:()=>void; open:(l:Listing)=>void; reserve:(l:Listing)=>void; hi:boolean }) {
  const [query,setQuery]=useState('')
  const [filters,setFilters]=useState({category:'',distance:'',availability:'available',diet:'',pickup:''})
  const update=(k:keyof typeof filters,v:string)=>setFilters(f=>({...f,[k]:v}))
  const visible=listings.filter(l=>(mode!=='bags'||l.kind==='bag')&&`${l.name} ${l.area} ${l.donor}`.toLowerCase().includes(query.toLowerCase().trim())&&(!filters.category||l.category===filters.category)&&(!filters.distance||l.dist<=Number(filters.distance))&&(!filters.diet||l.diet===filters.diet)&&(!filters.pickup||(l.pickup>=now&&(l.pickup-now)/minute<=Number(filters.pickup)))&&(!filters.availability||(l.safe>now&&(filters.availability==='available'?l.quantity>0:!l.quantity))))
  return <section className={`${shell} py-10 sm:py-14`}>
    <Heading label={hi?'दिल्ली • डेमो मार्केटप्लेस':'DELHI • DEMO MARKETPLACE'} title={mode==='bags'?(hi?'रेस्क्यू बैग':'Rescue Bag Marketplace'):(hi?'भोजन खोजें':'Explore Food Near You')} desc={mode==='bags'?'Save good food at a good price. Reserve a sample rescue bag and collect it from a local partner.':'Find surplus food across Delhi. Browse free NGO donations and discounted rescue bags. All listings are samples or created in this session.'}/>
    <div className={`${card} mb-6 p-4`}>
      <div className="flex flex-wrap gap-3"><label className="relative min-w-[min(100%,18rem)] flex-1"><Icon name="search" className="absolute left-3 top-3 text-forest"/><input aria-label="Search food, location, or restaurant" placeholder={hi?'भोजन, जगह या रेस्टोरेंट खोजें':'Search food, location, or restaurant'} className={`${field} pl-10`} value={query} onChange={e=>setQuery(e.target.value)}/></label><Button variant="outline" onClick={showMap}><Icon name="map" size={17}/> Map view</Button></div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {([{k:'category',label:'Category',opts:categories.map(x=>[x,x])},{k:'distance',label:'Distance',opts:[['2','Within 2 km'],['5','Within 5 km'],['10','Within 10 km']]},{k:'availability',label:'Availability',opts:[['available','Available only'],['reserved','Fully reserved']]},{k:'diet',label:'Diet',opts:[['Vegetarian','Vegetarian'],['Vegan','Vegan'],['Mixed','Mixed']]},{k:'pickup',label:'Pickup time',opts:[['30','Next 30 min'],['60','Next 1 hour'],['120','Next 2 hours']]}] as {k:keyof typeof filters;label:string;opts:string[][]}[]).map(x=><Field key={x.k} label={x.label}><select className={field} value={filters[x.k]} onChange={e=>update(x.k,e.target.value)}><option value="">Any</option>{x.opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></Field>)}
      </div>
    </div>
    <p className="mb-4 text-sm font-bold text-muted" aria-live="polite">{visible.length} {visible.length===1?'listing':'listings'}</p>
    {visible.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(l=><ListingCard key={l.id} listing={l} now={now} open={()=>open(l)} reserve={()=>reserve(l)}/>)}</div>:<div className={`${card} grid justify-items-center gap-3 p-10 text-center`}><Icon name="search" size={30}/><b>No listings match these filters</b><p className="text-sm text-muted">Try another area, category, or pickup window.</p><Button variant="outline" onClick={()=>{setQuery('');setFilters({category:'',distance:'',availability:'',diet:'',pickup:''})}}>Clear filters</Button></div>}
  </section>
}

const partnerPins = [
  {id:'ngo1',name:'Umeed Community Kitchen',area:'Mandi House',type:'NGO',x:50,y:36,dist:1.6,need:30,capacity:45},
  {id:'ngo2',name:'Aasra Night Shelter',area:'Nizamuddin',type:'Shelter',x:68,y:71,dist:3.4,need:22,capacity:25},
  {id:'v1',name:'Ananya · Delivery Volunteer',area:'India Gate',type:'Volunteer',x:57,y:53,dist:2.2,need:0,capacity:0},
]
const pinTones: Record<string,string> = {Donor:'#176b45',NGO:'#275b9a',Shelter:'#844d24',Volunteer:'#70438d'}
function RescueMap({ listings, now, open, embedded = false }: { listings:Listing[]; now:number; open:(l:Listing)=>void; embedded?:boolean }) {
  const [filter,setFilter]=useState('All')
  const [selected,setSelected]=useState('')
  const [zoom,setZoom]=useState(false)
  const [area,setArea]=useState('')
  const positions=[[38,30],[49,59],[42,72],[19,25],[55,85]]
  const all=[...listings.filter(l=>l.quantity>0&&l.safe>now).map((l,i)=>({id:l.id,name:l.donor,area:l.area,type:'Donor',x:positions[i%5][0],y:positions[i%5][1],dist:l.dist,listing:l})),...partnerPins.map(p=>({...p,listing:undefined}))]
  const markers=all.filter(p=>(filter==='All'||p.type===filter)&&(!area||p.area===area))
  const current=markers.find(p=>p.id===selected)
  return <section className={embedded?'':`${shell} py-10 sm:py-14`}>
    {!embedded&&<Heading label="DELHI • ILLUSTRATIVE MAP" title="Food Rescue Map" desc="Explore sample donors, shelters, and delivery partners. This is a schematic of Delhi, not live GPS or routing."/>}
    <div className="mb-4 flex flex-wrap gap-2">{['All',...Object.keys(pinTones)].map(k=><button key={k} aria-pressed={filter===k} className={`${btn} border border-line ${filter===k?'bg-forest text-white':'bg-white text-ink'}`} onClick={()=>{setFilter(k);setSelected('')}}>{k!=='All'&&<span className="h-2 w-2 rounded-full" style={{background:filter===k?'white':pinTones[k]}}/>}{k}</button>)}<select aria-label="Filter by location" className={`${field} w-auto max-w-full`} value={area} onChange={e=>{setArea(e.target.value);setSelected('')}}><option value="">All locations</option>{[...new Set(all.map(p=>p.area))].map(a=><option key={a}>{a}</option>)}</select></div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-line bg-[#edf0e4] sm:min-h-[460px]">
        <div className={`absolute inset-0 transition-transform ${zoom?'scale-[1.22]':''}`}>
          <svg aria-label="Schematic of central Delhi" role="img" className="absolute h-full w-full" viewBox="0 0 800 480" preserveAspectRatio="none">
            <defs><pattern id="streets" width="57" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><path d="M0 22h57M30 0v44" stroke="#fff" strokeWidth="3"/></pattern></defs>
            <rect width="800" height="480" fill="url(#streets)"/>
            <path d="M0 370Q80 275 147 327T215 480H0ZM470 125q105-77 193-22l-63 85-96-5ZM564 468l-41-76 97-48 65 136Z" fill="#d6e7cb"/>
            <path d="M662-40C570 62 743 141 655 251S682 392 731 503" stroke="#b7dbec" strokeWidth="49" fill="none"/>
            <path d="M0 205q247-57 326-35t473 67M112 0q113 150 278 224t99 256M0 358q250 34 462-52t338 8M426 0q-103 136 43 277t150 203M0 73q213 73 383-12t417 9" stroke="#fffdf5" strokeWidth="10" fill="none"/>
            <path d="M0 205q247-57 326-35t473 67M112 0q113 150 278 224t99 256M0 358q250 34 462-52t338 8" stroke="#e3d8b4" strokeWidth="3" fill="none"/>
            <g fill="#506358" fontSize="14" fontWeight="700"><text x="249" y="119">Connaught Place</text><text x="86" y="165">Karol Bagh</text><text x="410" y="235">India Gate</text><text x="228" y="378">Lodhi Colony</text><text x="514" y="383">Nizamuddin</text><text x="719" y="192" transform="rotate(75 719 192)">Yamuna</text></g>
          </svg>
          {markers.map(p=><button key={p.id} aria-label={`${p.name}, ${p.type}`} aria-pressed={selected===p.id} onClick={()=>setSelected(p.id)} style={{left:`${p.x}%`,top:`${p.y}%`,background:pinTones[p.type]}} className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white text-white shadow-md transition hover:z-10 hover:scale-110 ${selected===p.id?'z-10 ring-2 ring-ink':''}`}><Icon name={p.type==='Donor'?'shop':p.type==='Volunteer'?'truck':p.type==='NGO'?'heart':'shield'} size={18}/></button>)}
        </div>
        <button aria-label={zoom?'Zoom out':'Zoom in'} className={`${btn} absolute bottom-3 right-3 bg-white shadow-md`} onClick={()=>setZoom(!zoom)}>{zoom?'−':'+'}</button><span className="absolute bottom-3 left-3 rounded-lg bg-white px-3 py-1.5 text-xs font-bold">Illustrative map · Delhi</span>
      </div>
      <aside className={`${card} min-w-0 p-4`}>
        {current?<div className="mb-3 rounded-xl bg-[#edf6ec] p-3" aria-live="polite"><b>{current.name}</b><p className="text-sm text-muted">{current.type} · {current.area} · {current.dist} km</p>{current.listing&&<><p className="mt-2 text-sm">{current.listing.quantity} {current.listing.unit} · Safe until {time(current.listing.safe)}</p><Button className="mt-2" onClick={()=>open(current.listing!)}>View listing</Button></>}</div>:<h3 className="mb-3 font-extrabold">Nearby locations</h3>}
        <div className="max-h-[355px] space-y-1 overflow-auto">{markers.length?markers.map(p=><button key={p.id} aria-pressed={selected===p.id} onClick={()=>setSelected(p.id)} className="block w-full rounded-lg p-2.5 text-left text-sm hover:bg-paper"><b>{p.name}</b><span className="block text-muted">{p.area} · {p.dist} km</span>{p.listing&&<span className="block text-muted">{p.listing.quantity} {p.listing.unit} · until {time(p.listing.safe)}</span>}</button>):<p className="p-2 text-sm text-muted">No locations match these filters.</p>}</div>
      </aside>
    </div>
  </section>
}

const metrics = ['Meals rescued','Food saved (kg)','CO₂ avoided (kg)'] as const
function Chart({ rescued = 0, scope = 'network' }: {rescued?:number;scope?:'network'|'donor'}) {
  const [metric,setMetric]=useState(0)
  const [month,setMonth]=useState(5)
  const increment=[rescued,Math.round(rescued*.48),Math.round(rescued*1.248)][metric]
  const values=(scope==='donor'?[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]:[[2800,3200,3800,4350,5150,5700],[1250,1500,1800,2100,2450,2900],[3250,3900,4680,5460,6370,7540]])[metric].map((v,i)=>i===5?v+increment:v)
  const months=values.map((_,i)=>new Date(new Date().getFullYear(),new Date().getMonth()+i-5,1).toLocaleDateString('en-IN',{month:'short'}))
  const max=Math.max(1,...values)*1.12
  return <div className={`${card} p-4 sm:p-6`}>
    <div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="font-display text-xl font-extrabold">Impact over time</h2><p className="mt-1 text-sm text-muted">Illustrative six-month trend</p></div><select aria-label="Chart metric" className={`${field} w-full sm:w-auto`} value={metric} onChange={e=>setMetric(Number(e.target.value))}>{metrics.map((m,i)=><option key={m} value={i}>{m}</option>)}</select></div>
    <p aria-live="polite" className="mt-4 min-h-7 text-sm font-bold text-forest">{months[month]} · {values[month].toLocaleString('en-IN')} {metrics[metric].toLowerCase()}</p>
    <div className="flex h-48 items-end gap-1.5 border-b border-line bg-[repeating-linear-gradient(to_top,transparent_0px,transparent_46px,#e5ede5_47px,#e5ede5_48px)] sm:gap-4">{values.map((v,i)=><button key={i} onClick={()=>setMonth(i)} onFocus={()=>setMonth(i)} onMouseEnter={()=>setMonth(i)} aria-label={`${months[i]}: ${v} ${metrics[metric]}`} aria-pressed={month===i} className="relative h-full min-w-0 flex-1 rounded-t-lg"><span className={`absolute inset-x-0 bottom-0 min-h-0.5 rounded-t-lg transition-colors ${month===i?'bg-forest':'bg-[#a1cdb0]'}`} style={{height:`${v/max*100}%`}}/></button>)}</div>
    <div className="mt-2 flex gap-1.5 sm:gap-4">{months.map((m,i)=><span key={i} className="flex-1 text-center text-xs font-bold text-muted">{m}</span>)}</div>
  </div>
}
function Impact({ rescued }: {rescued:number}) {
  const [compare,setCompare]=useState(65)
  const impactNumbers=[25000+rescued,12000+Math.round(rescued*.48),31200+Math.round(rescued*1.248),8400,150,60]
  return <section className={`${shell} py-12 sm:py-18`}>
    <Heading label="OUR IMPACT • DEMO DATA" title="Every Meal Rescued Is a Step Towards a Better Planet." desc="Good Food. Zero Waste. Better Tomorrow. Follow the social and environmental value of keeping food in use."/>
    <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{['Meals rescued','Kg of food saved','Kg of CO₂ avoided','Beneficiaries supported','Active food partners','NGO partnerships'].map((m,i)=><div key={m} className={`${card} p-4`}><p className="font-display text-2xl font-extrabold text-forest sm:text-3xl"><Counter value={impactNumbers[i]}/></p><p className="mt-1 text-sm text-muted">{m}</p></div>)}</div>
    <div className="grid gap-5 lg:grid-cols-2"><Chart rescued={rescued}/><div className={`${card} p-5 sm:p-6`}><h2 className="font-display text-xl font-extrabold">One kitchen, two outcomes</h2><p className="mt-2 text-sm text-muted">Illustrative comparison for a kitchen with 100 kg of surplus. Adjust the share rescued.</p><Field label={`Share rescued: ${compare}%`}><input className="my-3 h-11 w-full accent-forest" type="range" min="0" max="100" value={compare} onChange={e=>setCompare(Number(e.target.value))}/></Field><p className="text-sm font-bold">Before · 100 kg goes to waste</p><div className="mb-4 mt-2 h-5 rounded bg-[#edb483]"/><p className="text-sm font-bold">After · {100-compare} kg wasted, {compare} kg rescued</p><div className="mt-2 flex h-5 overflow-hidden rounded bg-[#edb483]"><div className="h-full bg-forest" style={{width:`${compare}%`}}/></div></div></div>
    <h2 className="mb-4 mt-10 font-display text-2xl font-extrabold">Connecting rescue to the UN goals</h2>
    <div className="grid gap-4 md:grid-cols-3">{[['02','Zero Hunger','Direct edible surplus towards people who need it.'],['12','Responsible Consumption and Production','Keep good food out of the waste stream.'],['13','Climate Action','Reduce the climate impact of wasted food.']].map(([n,t,d])=><article className={`${card} p-5`} key={n}><Eyebrow>SDG {n}</Eyebrow><h3 className="mt-3 font-display text-xl font-extrabold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></article>)}</div>
    <article className={`${card} mt-7 grid overflow-hidden md:grid-cols-2`}><Photo src="/images/food-5.webp" alt="Illustrative community food distribution" className="h-64 w-full md:h-full"/><div className="p-6 sm:p-9"><Eyebrow>ILLUSTRATIVE STORY</Eyebrow><h2 className="mt-4 font-display text-2xl font-extrabold">From closing time to dinner time</h2><p className="mt-3 leading-7 text-muted">In this fictional Delhi story, a bakery partnered with a nearby shelter to redirect its evening bread surplus to the next morning’s community breakfast.</p><blockquote className="mt-4 border-l-2 border-forest pl-4 font-bold">“A predictable pickup means we can plan breakfast with confidence.”</blockquote><p className="mt-2 text-sm text-muted">Illustrative quote · fictional shelter coordinator</p></div></article>
  </section>
}

function Pricing({ plan, select }: { plan:string; select:(p:string)=>void }) {
  return <section className={`${shell} py-12 sm:py-18`}><Heading center label="TRANSPARENT DEMO PRICING" title="Built for businesses. Free for beneficiaries." desc="Verified NGOs and shelters never pay for donations. These sample plans are not billed."/><div className="grid gap-4 md:grid-cols-3">{plans.map(p=><article key={p.name} className={`${card} flex flex-col p-6 ${p.name==='Growth'?'border-forest ring-1 ring-forest':''}`}><h2 className="font-display text-xl font-extrabold">{p.name}</h2><p className="my-4 font-display text-4xl font-extrabold text-forest">{p.price}<span className="text-sm text-muted"> / month</span></p><ul className="mb-6 flex-1 space-y-3">{p.features.map(f=><li key={f} className="flex items-center gap-2 text-sm"><Icon name="check" size={17} className="text-forest"/>{f}</li>)}</ul><Button variant={p.name==='Growth'?'solid':'outline'} disabled={plan===p.name} onClick={()=>select(p.name)}>{plan===p.name?'Current demo plan':`Choose ${p.name}`}</Button></article>)}</div><div className={`${card} mt-6 p-6`}><h2 className="font-display text-xl font-extrabold">How we fund the rescue network</h2><p className="mt-2 leading-7 text-muted">Business subscriptions fund coordination and reporting. A small illustrative ₹5 service fee applies only to individual rescue-bag orders. CSR-funded delivery partnerships help cover transport without charging NGOs.</p></div></section>
}

function ListingForm({ submit }: {submit:(l:Listing)=>void}) {
  const [category,setCategory]=useState(categories[0])
  const [kind,setKind]=useState<Listing['kind']>('donation')
  const [error,setError]=useState('')
  function handle(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data=new FormData(e.currentTarget), val=(k:string)=>String(data.get(k)||'').trim()
    const prep=Date.parse(val('prep')),safe=Date.parse(val('safe')),pickup=Date.parse(val('pickup'))
    const photo=data.get('image') as File
    if(!['name','donor','address','storage','allergens'].every(k=>val(k))) return setError('Please complete all required text fields.')
    if(prep>Date.now()||safe<=Date.now()||safe<=prep||pickup<=Date.now()||pickup>=safe) return setError('Preparation must be in the past, and pickup must be in the future before the safe-until deadline.')
    if(kind==='bag'&&Number(val('price'))>=Number(val('original'))) return setError('Set a rescue price lower than the original price.')
    if(photo.size && (!photo.type.startsWith('image/')||photo.size>5_000_000)) return setError('Upload an image smaller than 5 MB.')
    submit({id:crypto.randomUUID(),name:val('name'),donor:val('donor'),category,diet:val('diet'),quantity:Number(val('quantity')),unit:val('unit'),dist:2.5,area:val('address'),prep,safe,pickup,storage:val('storage'),allergens:val('allergens'),image:photo.size?URL.createObjectURL(photo):`/images/food-${category==='Bakery'?1:category==='Packaged Goods'?4:0}.webp`,kind,price:Number(val('price')),original:Number(val('original')),custom:true,recurring:data.has('recurring'),collection:val('collection')})
  }
  return <form onSubmit={handle} className={`${card} grid gap-4 p-5 sm:grid-cols-2 sm:p-6`}>
    <div className="sm:col-span-2"><h2 className="font-display text-xl font-extrabold">List surplus food</h2><p className="mt-1 text-sm text-muted">Add food details, set collection times, and confirm safety before publishing.</p></div>
    <Field label="Food name"><input className={field} name="name" required placeholder="e.g. Fresh vegetable meals"/></Field>
    <Field label="Business name"><input className={field} name="donor" required placeholder="e.g. Green Kitchen"/></Field>
    <Field label="Food category"><select className={field} value={category} onChange={e=>{setCategory(e.target.value);if(!['Bakery','Packaged Goods'].includes(e.target.value))setKind('donation')}}>{categories.map(x=><option key={x}>{x}</option>)}</select></Field>
    <Field label="Dietary preference"><select className={field} name="diet"><option>Vegetarian</option><option>Vegan</option><option>Mixed</option></select></Field>
    <Field label="Available quantity"><input className={field} type="number" min="1" max="10000" name="quantity" required/></Field><Field label="Quantity unit"><select className={field} name="unit"><option>portions</option><option>pieces</option><option>packs</option><option>bags</option></select></Field>
    <Field label="Preparation time"><input className={field} type="datetime-local" name="prep" required/></Field><Field label="Safe until"><input className={field} type="datetime-local" name="safe" required/></Field>
    <Field label="Pickup time"><input className={field} type="datetime-local" name="pickup" required/></Field><Field label="Pickup address"><input className={field} name="address" required placeholder="Street address, Delhi"/></Field>
    <Field label="Storage conditions"><input className={field} name="storage" required placeholder="Describe temperature and storage"/></Field><Field label="Allergens and cross-contact"><input className={field} name="allergens" required placeholder="List known allergens and cross-contact"/></Field>
    <Field label="Collection method"><select className={field} name="collection"><option>Collect from the donor counter</option><option>Delivery partner pickup</option><option>NGO-arranged pickup</option></select></Field>
    <Field label="Listing type"><select className={field} value={kind} onChange={e=>setKind(e.target.value as Listing['kind'])}><option value="donation">Free NGO donation</option><option value="bag" disabled={!['Bakery','Packaged Goods'].includes(category)}>Discounted rescue bag</option></select></Field>
    {kind==='bag'&&<><Field label="Original price (₹)"><input name="original" type="number" min="2" required className={field}/></Field><Field label="Rescue price (₹)"><input name="price" type="number" min="1" required className={field}/></Field></>}
    <Field label="Food image (optional, up to 5 MB)"><input name="image" type="file" accept="image/*" className={`${field} file:mr-3 file:font-bold file:text-forest`}/></Field>
    <label className="flex min-h-11 items-center gap-2 text-sm font-bold"><input className="size-5 accent-forest" type="checkbox" name="recurring"/> Mark as a daily recurring listing (demo)</label>
    <fieldset className="rounded-xl bg-[#eef6ed] p-4 sm:col-span-2"><legend className="font-extrabold text-forest">Food-safety checklist</legend>{['I checked the condition, packaging, and storage of this food.','I provided accurate allergen information and a collection deadline.','I confirm the food meets applicable food-safety requirements.'].map(text=><label key={text} className="flex min-h-11 items-center gap-2 text-sm"><input className="size-5 shrink-0 accent-forest" type="checkbox" required/>{text}</label>)}<p className="text-sm text-muted">This checklist is illustrative; FoodBridge does not certify food or donors.</p></fieldset>
    {error&&<p role="alert" className="text-sm font-bold text-[#9b3027] sm:col-span-2">{error}</p>}<div className="sm:col-span-2"><Button type="submit"><Icon name="plus" size={17}/>Publish demo listing</Button></div>
  </form>
}
function Matching({ listing, now, convert }: {listing:Listing;now:number;convert:(id:string)=>void}) {
  const [step,setStep]=useState(0)
  const [wait,setWait]=useState(20)
  const eligible=['Bakery','Packaged Goods'].includes(listing.category)&&listing.safe>now&&listing.quantity>0
  const candidates=partnerPins.filter(p=>p.type!=='Volunteer'&&listing.safe>now+30*minute&&(p.type==='NGO'||listing.category!=='Prepared Meals')&&p.capacity>0).map(p=>({...p,score:Math.round(100-p.dist*9-Math.abs(p.need-listing.quantity)*.4-Math.max(0,listing.quantity-p.capacity)*1.5)})).sort((a,b)=>b.score-a.score)
  return <div className="mt-4 rounded-xl bg-[#edf6ec] p-4"><h3 className="font-extrabold">Smart matching preview</h3><p className="mt-1 text-sm text-muted">Simulated ranking based on distance, need, capacity, category, and safe time. No partner is contacted.</p><div className="my-3 flex flex-wrap gap-2">{stages.map((s,i)=><span key={s} className={`rounded-full px-2.5 py-1 text-xs font-bold ${i<=(step===5?1:step)?'bg-forest text-white':'bg-white text-muted'}`}>{s}</span>)}</div>
  {step===5?<><p className="text-sm font-bold">No acceptance after {wait} simulated minutes.</p>{eligible?<Button className="mt-2" onClick={()=>convert(listing.id)}>Offer as discounted rescue bag</Button>:<p className="mt-2 text-sm text-muted">This food is not eligible for individual rescue bags.</p>}</>:<><div className="space-y-1 text-sm">{candidates.length?candidates.map(p=><p key={p.id}><b>{p.name}</b> · {p.dist} km · needs {p.need} · capacity {p.capacity} · score {p.score}</p>):<p>No eligible demo partners found.</p>}</div><div className="mt-3 flex flex-wrap items-end gap-2">{step<4&&candidates.length>0&&<Button variant="outline" onClick={()=>setStep(step+1)}>Simulate next status</Button>}{step<2&&<><Field label="Wait window"><select className={`${field} w-auto`} value={wait} onChange={e=>setWait(Number(e.target.value))}><option value="20">20 min</option><option value="30">30 min</option><option value="45">45 min</option></select></Field><Button variant="plain" onClick={()=>setStep(5)}>Simulate no response</Button></>}</div></>}
  </div>
}

const tabs:Record<Role,string[]> = {
  Business:['Overview','Add Surplus Food','My Listings','Pickup Requests','Donation History','Impact Reports','Subscription','Settings'],
  'NGO / Shelter':['Overview','Nearby Food','Rescue Map','Pickup Scheduling','Donation History','Settings'],
  Individual:['Overview','Find Rescue Bags','Order History','Settings'],
}
function downloadReport(rescued:number, delivered:number) {
  const file=new Blob([`FoodBridge demo ESG report,${new Date().toLocaleDateString('en-IN')}\nMetric,Value\nMeals rescued,${rescued}\nFood saved (kg),${(rescued*.48).toFixed(1)}\nEstimated CO2 avoided (kg),${(rescued*1.248).toFixed(1)}\nSuccessful pickups,${delivered}\n`],{type:'text/csv;charset=utf-8'})
  const url=URL.createObjectURL(file),a=document.createElement('a')
  a.href=url;a.download='foodbridge-demo-esg.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function Dashboard({ role, listings, orders, now, tab, setTab, add, open, reserve, manage, go, plan, selectPlan, message, convert, capacity, setCapacity, name }:{role:Role;listings:Listing[];orders:Pickup[];now:number;tab:string;setTab:(s:string)=>void;add:(l:Listing)=>void;open:(l:Listing)=>void;reserve:(l:Listing)=>void;manage:(p:Pickup)=>void;go:(p:Page)=>void;plan:string;selectPlan:(p:string)=>void;message:(s:string)=>void;convert:(id:string)=>void;capacity:number;setCapacity:(n:number)=>void;name:string}) {
  const business=role==='Business',ngo=role==='NGO / Shelter'
  const [matching,setMatching]=useState('')
  const relevant=orders.filter(p=>business?p.listing.custom:ngo?p.listing.kind==='donation':p.listing.kind==='bag')
  const completed=relevant.filter(p=>p.status===4)
  const portions=completed.reduce((sum,p)=>sum+p.quantity,0)
  const nearby=listings.filter(l=>l.kind==='donation'&&l.quantity>0&&l.safe>now)
  const history=tab==='Donation History'||tab==='Order History'
  const visibleOrders=history?(ngo||business?completed:relevant):relevant.filter(p=>p.status!==4)
  return <section className={`${shell} py-8 sm:py-11`}>
    <Heading label={business?'DONOR WORKSPACE':ngo?'NGO / SHELTER WORKSPACE':'INDIVIDUAL WORKSPACE'} title={`${business?'Business':ngo?'NGO':'Rescue bag'} dashboard`} desc={`${name?`Welcome, ${name}. `:''}Demo workspace. Changes last for this session only.`}/>
    <div className="grid gap-5 lg:grid-cols-[218px_minmax(0,1fr)]">
      <nav aria-label={`${role} dashboard`} className={`${card} fixed inset-x-0 bottom-0 z-20 flex gap-1 overflow-x-auto rounded-none p-2 shadow-xl lg:sticky lg:top-24 lg:z-auto lg:block lg:self-start lg:rounded-2xl`}>
        {tabs[role].map(t=><button key={t} aria-current={tab===t?'page':undefined} onClick={()=>t==='Find Rescue Bags'?go('bags'):setTab(t)} className={`min-h-11 shrink-0 rounded-xl px-3 py-2 text-left text-sm font-extrabold transition lg:mb-1 lg:w-full ${tab===t?'bg-[#e8f4e9] text-forest':'text-muted hover:bg-paper'}`}>{t}</button>)}
      </nav>
      <div className="min-w-0 pb-16 lg:pb-0">
        {tab==='Overview'&&<>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#113d2e] p-5 text-white sm:p-7"><div><p className="text-sm font-bold text-[#c8e6ce]">{business?'DONOR ACTION CENTRE':ngo?'ILLUSTRATIVE VERIFICATION STATUS':'RESCUE BAG ACCOUNT'}</p><h2 className="mt-1 font-display text-2xl font-extrabold">{business?'Give today’s surplus a second life.':ngo?'Demo-verified shelter':'Make your next meal a rescue.'}</h2></div><Button className="bg-[#d9ebcd] !text-[#183a27] hover:bg-white" onClick={()=>business?setTab('Add Surplus Food'):ngo?setTab('Nearby Food'):go('bags')}><Icon name={business?'plus':'arrow'} size={17}/>{business?'List Surplus Food':ngo?'Find nearby donations':'Browse rescue bags'}</Button></div>
          {business?<><div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">{[['Total Food Donated',`${portions} units`],['Meals Rescued',portions],['Waste Prevented',`${(portions*.48).toFixed(1)} kg`],['CO₂ Avoided',`${(portions*1.248).toFixed(1)} kg`],['Successful Pickups',completed.length]].map(([k,v])=><div className={`${card} p-4`} key={k}><p className="font-display text-xl font-extrabold text-forest">{v}</p><p className="mt-1 text-sm text-muted">{k}</p></div>)}</div><Chart scope="donor" rescued={portions}/><div className={`${card} mt-4 p-4`}><h3 className="font-extrabold">WhatsApp listing concept</h3><p className="my-2 text-sm text-muted">Small businesses could send a structured listing to a future WhatsApp assistant. No messages are sent from this demo.</p><Button variant="outline" onClick={()=>setTab('Add Surplus Food')}>Preview listing fields</Button></div></>:ngo?<><div className="mb-5 grid gap-3 sm:grid-cols-3">{[['Today’s capacity',`${capacity} portions`],['Estimated food requirement','30 portions'],['Nearby donations',nearby.length]].map(([k,v])=><div key={k} className={`${card} p-4`}><p className="font-display text-xl font-extrabold text-forest">{v}</p><p className="text-sm text-muted">{k}</p></div>)}</div><div className="mb-5 rounded-2xl border border-[#edcdab] bg-[#fff2e3] p-4"><h3 className="flex items-center gap-2 font-extrabold"><Icon name="bell" size={18}/>Urgent food notifications</h3><p className="mt-2 text-sm">{nearby.filter(l=>l.safe-now<=120*minute).length?`${nearby.filter(l=>l.safe-now<=120*minute).length} sample donation(s) expire within two hours.`:'No urgent donations in the current demo.'}</p><Button variant="plain" className="mt-2" onClick={()=>setTab('Nearby Food')}>Review available food</Button></div><RescueMap embedded listings={nearby} now={now} open={open}/></>:<div className={`${card} p-5`}><h3 className="font-extrabold">{relevant.length} sample orders · {completed.length} collected</h3><Button variant="outline" className="mt-3" onClick={()=>setTab('Order History')}>View order history</Button></div>}
        </>}
        {tab==='Add Surplus Food'&&<ListingForm submit={add}/>}
        {tab==='My Listings'&&<div className="space-y-3">{listings.filter(l=>l.custom).length?listings.filter(l=>l.custom).map(l=><article key={l.id} className={`${card} p-4`}><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-extrabold">{l.name}</h3><p className="text-sm text-muted">{l.quantity} {l.unit} left · {l.kind==='bag'?'Rescue bag':'NGO donation'}{l.recurring?' · Daily recurrence flagged':''}</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>open(l)}>View listing</Button>{l.kind==='donation'&&<Button variant="plain" onClick={()=>setMatching(matching===l.id?'':l.id)}>{matching===l.id?'Hide matching':'Preview matching'}</Button>}</div></div>{matching===l.id&&l.kind==='donation'&&<Matching listing={l} now={now} convert={convert}/>}</article>):<div className={`${card} p-6`}><h3 className="font-extrabold">No surplus listed yet</h3><Button className="mt-3" onClick={()=>setTab('Add Surplus Food')}>List surplus food</Button></div>}</div>}
        {tab==='Nearby Food'&&(nearby.length?<div className="grid gap-4 sm:grid-cols-2">{nearby.map(l=><ListingCard key={l.id} listing={l} now={now} open={()=>open(l)} reserve={()=>reserve(l)} accept/>)}</div>:<div className={`${card} p-5`}>No donations are available right now.</div>)}
        {tab==='Rescue Map'&&<RescueMap embedded listings={nearby} now={now} open={open}/>}
        {(history||tab==='Pickup Requests'||tab==='Pickup Scheduling')&&<div className={`${card} space-y-3 p-5`}><h2 className="font-display text-xl font-extrabold">{tab}</h2>{visibleOrders.length?visibleOrders.map(p=><article key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-4"><div><p className="font-bold">{p.listing.name} · {amount(p.quantity,p.listing.unit)}</p><p className="text-sm text-muted">{p.status===4?'Collection confirmed (demo)':p.status===3?`Pickup scheduled · ${p.scheduled}`:'Reserved · choose a pickup time'}</p></div><Button variant="outline" onClick={()=>manage(p)}>{p.status===4?'View receipt':'Manage pickup'}</Button></article>):<p className="text-sm text-muted">No {history?'history':'active pickups'} in this demo yet. Reservations and handover confirmations will appear here.</p>}</div>}
        {tab==='Impact Reports'&&<><Chart scope="donor" rescued={portions}/><Button className="mt-4" onClick={()=>downloadReport(portions,completed.length)}>Download demo ESG report (CSV)</Button></>}
        {tab==='Subscription'&&<div className={`${card} p-5`}><h2 className="font-display text-xl font-extrabold">Business subscription</h2><p className="my-3 text-sm text-muted">Current plan: <b>{plan}</b>. Changes are simulated and never billed.</p><div className="flex flex-wrap gap-2">{plans.map(p=><Button key={p.name} disabled={p.name===plan} onClick={()=>selectPlan(p.name)} variant="outline">{p.name} · {p.price}</Button>)}</div><Button variant="plain" className="mt-4" onClick={()=>go('pricing')}>Compare plan benefits</Button></div>}
        {tab==='Settings'&&<form className={`${card} space-y-4 p-5`} onSubmit={e=>{e.preventDefault();if(ngo)setCapacity(Number(new FormData(e.currentTarget).get('capacity')));message('Demo settings saved for this session.')}}><h2 className="font-display text-xl font-extrabold">Workspace settings</h2>{ngo&&<Field label="Daily capacity (portions)"><input className={field} name="capacity" type="number" min="0" max="10000" defaultValue={capacity} required/></Field>}<p className="text-sm text-muted">Use the bell in the header to review and clear session notifications.</p>{ngo&&<Button type="submit">Save settings</Button>}</form>}
      </div>
    </div>
  </section>
}

const navItems:{page:Page;en:string;hi:string}[]=[
  {page:'home',en:'Home',hi:'मुख पृष्ठ'},{page:'how',en:'How It Works',hi:'कैसे काम करता है'},{page:'explore',en:'Explore Food',hi:'भोजन खोजें'},{page:'business',en:'For Businesses',hi:'व्यवसायों के लिए'},{page:'ngo',en:'For NGOs',hi:'एनजीओ के लिए'},{page:'impact',en:'Impact',hi:'प्रभाव'},
]
function Brand({footer=false}: {footer?:boolean}) {
  return <span className="inline-flex shrink-0 items-center gap-2.5"><span className={`grid size-10 place-items-center rounded-[12px] ${footer?'bg-[#d9ebcd] text-[#123f2f]':'bg-forest text-white'}`}><Icon name="logo" size={29}/></span><span className={`font-display text-[23px] font-extrabold tracking-[-.055em] ${footer?'text-white':'text-[#183e2d]'}`}>Food<span className={footer?'text-[#a9d9ad]':'text-forest'}>Bridge</span></span></span>
}
function Home({ hi, go, join, explore, listings, rescued, now, open, reserve }: {hi:boolean;go:(p:Page)=>void;join:()=>void;explore:()=>void;listings:Listing[];rescued:number;now:number;open:(l:Listing)=>void;reserve:(l:Listing)=>void}) {
  const highlighted=listings.filter(l=>l.quantity>0&&l.safe>now).slice(0,3)
  return <>
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_84%_45%,#eaf1e1_0%,#f7f9ef_50%,#fafbf5_86%)]">
      <svg aria-hidden="true" viewBox="0 0 260 260" className="pointer-events-none absolute -right-11 top-0 hidden h-62 w-62 text-[#dce9d6] md:block"><g fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M33 65c86-65 223 14 204 124S70 287 24 215-7 95 33 65Z"/><path d="M45 77c79-60 197 8 184 105S80 270 33 205 8 99 45 77Z"/><path d="M53 87c71-51 182 10 165 93S89 257 46 198 20 112 53 87Z"/></g></svg>
      <svg aria-hidden="true" viewBox="0 0 220 110" className="pointer-events-none absolute -left-9 bottom-0 hidden w-56 text-[#e2ebdc] lg:block"><path d="M-15 108C22 37 99 24 132 41s41 53 82 46M-15 95C22 24 99 11 132 28s41 53 82 46M-15 82C22 11 99-2 132 15s41 53 82 46M-15 69C22-2 99-15 132 2s41 53 82 46" fill="none" stroke="currentColor"/></svg>
      <div className={`${shell} relative grid items-center gap-9 pb-12 pt-12 sm:pb-[4.5rem] sm:pt-15 lg:grid-cols-[.99fr_1.04fr] lg:gap-[4.1rem] xl:pb-[4.6rem] xl:pt-[4.9rem]`}>
        <div className="relative z-1">
          <Eyebrow><Icon name="leaf" size={15}/>{hi?'दिल्ली में भोजन की बर्बादी रोकें':'GOOD FOOD. GREATER GOOD.'}</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2.65rem,5.25vw,5.05rem)] font-extrabold leading-[1.035] tracking-[-.072em] text-[#143d2e] xl:mt-6">
            <span className="block">{hi?'भोजन बचाएँ।':'Rescue Food.'}</span>
            <span className="block">{hi?'बर्बादी घटाएँ।':'Reduce Waste.'}</span>
            <span className="relative inline-block text-[#ad521d]">{hi?'उम्मीद जगाएँ।':'Feed Hope.'}<svg aria-hidden="true" viewBox="0 0 326 15" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-[#edab6e]"><path d="M3 12C84 1 197-2 323 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/></svg></span>
          </h1>
          <p className="mt-7 max-w-[460px] text-[17px] font-medium leading-[1.75] text-[#4d6054] sm:text-[18px]">{hi?'अतिरिक्त भोजन उन लोगों तक पहुँचाएँ जिन्हें इसकी सबसे ज़्यादा ज़रूरत है। एक बार में एक भोजन।':'Connecting surplus food with the people who need it most. One rescued meal at a time.'}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button className="min-h-[52px] px-[18px] sm:px-5" onClick={explore}>{hi?'भोजन बचाना शुरू करें':'Start Rescuing Food'}<Icon name="arrow" size={18}/></Button>
            <Button className="min-h-[52px] px-[18px] sm:px-5" variant="outline" onClick={join}><Icon name="heart" size={18}/>{hi?'भागीदार बनें':'Become a Partner'}</Button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-[#42614d]"><Icon name="pin" size={17}/>{hi?'दिल्ली से शुरू, एक बेहतर कल के लिए।':'Rooted in Delhi. Built for a better tomorrow.'}</p>
        </div>
        <div className="relative min-w-0 self-center pb-4 sm:pb-0">
          <Photo eager src="/images/kitchen.webp" alt="Delhi community kitchen volunteers packing surplus meals for redistribution" className="aspect-[1.28] w-full rounded-[24px] shadow-[0_20px_60px_#2d492826] sm:rounded-[30px]"/>
          <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-[#fcfff8] px-3.5 py-2 text-xs font-extrabold tracking-[.04em] text-[#244f39] shadow-md sm:right-5 sm:top-5"><span className="size-2 rounded-full bg-[#398d59]"/>{hi?'दिल्ली, भारत':'DELHI, INDIA'}</div>
          <div className="absolute -bottom-2 left-2 flex max-w-[calc(100%-1rem)] items-center gap-3 rounded-[16px] border border-white bg-white px-3 py-3 shadow-[0_8px_34px_#193c3130] sm:-bottom-4 sm:-left-6 sm:px-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-[#e7f4e7] text-forest"><Icon name="check" size={22}/></span><div><p className="text-sm font-extrabold text-[#1d412e]">{hi?'भोजन बचाया गया!':'Food rescue complete!'}</p><p className="mt-0.5 text-sm text-muted">{hi?'25 भोजन ज़रूरतमंदों तक पहुँचे · डेमो':'25 meals redirected · Demo activity'}</p></div>
          </div>
        </div>
      </div>
    </section>
    <section aria-label="Illustrative network impact" className="border-y border-line bg-white">
      <div className={`${shell} py-7 sm:py-8`}>
        <div className="mb-5 flex items-center justify-center gap-3 text-center text-xs font-extrabold uppercase tracking-[.19em] text-forest"><span className="h-px w-7 bg-[#c0d6c3]"/>{hi?'हमारा सामूहिक प्रभाव':'OUR COLLECTIVE IMPACT'}<span className="rounded-full bg-[#f0f5ee] px-2 py-1 text-xs tracking-normal text-muted">{hi?'डेमो डेटा':'Demo data'}</span><span className="h-px w-7 bg-[#c0d6c3]"/></div>
        <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-4">{stats.map((s,i)=><div key={s.label} className={`flex items-center gap-2 sm:gap-4 lg:justify-center ${i%2?'border-l border-line pl-3 sm:pl-5':''} ${i===2?'lg:border-l lg:border-line':''}`}><span className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-12 ${s.tone}`}><Icon name={s.icon} size={22}/></span><div><p className="whitespace-nowrap font-display text-[22px] font-extrabold leading-none tracking-[-.05em] text-[#173d2e] sm:text-[32px]"><Counter value={s.count+(i===0?rescued:i===3?Math.round(rescued*.48):0)}/>+</p><p className="mt-1.5 text-sm font-semibold leading-tight text-muted">{hi?s.hi:s.label}</p></div></div>)}</div>
      </div>
    </section>
    <Flow compact hi={hi} start={explore}/>
    <section className="border-y border-line bg-[#edf4e9]"><div className={`${shell} py-12 sm:py-16`}><div className="flex flex-wrap items-start justify-between gap-x-6"><Heading label={hi?'आपके आस-पास':'GOOD FOOD NEARBY'} title={hi?'आज क्या उपलब्ध है?':'See what’s available today'} desc={hi?'दिल्ली में दान और रेस्क्यू बैग की डेमो लिस्टिंग।':'A sample of Delhi’s rescue bags and free donations for NGO partners.'}/><Button variant="outline" onClick={explore}>{hi?'सभी लिस्टिंग देखें':'Explore all listings'}<Icon name="arrow" size={17}/></Button></div>{highlighted.length>0&&<div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{highlighted.map(l=><ListingCard key={l.id} listing={l} now={now} open={()=>open(l)} reserve={()=>reserve(l)}/>)}</div>}</div></section>
    <section className={`${shell} grid gap-4 py-12 md:grid-cols-3 sm:py-16`}>{([{icon:'shop',title:'For food businesses',text:'Donate surplus, simplify pickups, and report on impact.',page:'business'},{icon:'heart',title:'For NGOs & shelters',text:'Find free food nearby and coordinate safe handovers.',page:'ngo'},{icon:'box',title:'For individuals',text:'Pick up discounted rescue bags from local businesses.',page:'bags'}] as {icon:IconName;title:string;text:string;page:Page}[]).map(x=><article key={x.page} className={`${card} p-5`}><span className="grid size-11 place-items-center rounded-xl bg-[#e9f4e9] text-forest"><Icon name={x.icon}/></span><h2 className="mt-3 font-display text-xl font-extrabold">{x.title}</h2><p className="mt-2 text-sm text-muted">{x.text}</p><Button className="mt-3" variant="plain" onClick={()=>go(x.page)}>Explore workspace<Icon name="arrow" size={16}/></Button></article>)}</section>
  </>
}

function ListingDetail({ l, now, back, reserve }: {l:Listing;now:number;back:()=>void;reserve:()=>void}) {
  return <section className={`${shell} py-8 sm:py-12`}><Button variant="plain" onClick={back}><Icon name="arrow" className="rotate-180" size={17}/> Back to listings</Button><div className="mt-4 grid gap-6 lg:grid-cols-2"><Photo key={l.id} src={l.image} alt={l.name} className="aspect-[4/3] w-full rounded-2xl"/><div><Heading label={l.kind==='donation'?'FREE NGO DONATION':'DISCOUNTED RESCUE BAG'} title={l.name} desc={`${l.donor} · ${l.area} · ${l.dist} km (sample distance)`}/><dl className={`${card} grid gap-4 p-5 sm:grid-cols-2`}>{[['Available',`${l.quantity} ${l.unit}`],['Category and diet',`${l.category} · ${l.diet}`],['Preparation',time(l.prep)],['Safe until',`${time(l.safe)} · ${remaining(l.safe,now)}`],['Pickup',`${l.area}, Delhi · from ${time(l.pickup)}`],['Collection method',l.collection],['Storage conditions',l.storage],['Allergens',l.allergens]].map(([k,v])=><div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-0.5 text-sm font-bold">{v}</dd></div>)}</dl><p className="my-4 flex items-start gap-2 rounded-xl bg-[#edf6ec] p-3 text-sm text-[#294f3a]"><Icon name="shield" size={20}/>Confirm handling and allergens with the donor. QR handover is a receipt only and does not certify food safety.</p>{l.kind==='bag'&&<p className="mb-3 font-display text-xl font-extrabold text-forest">₹{l.price} <del className="text-sm text-muted">₹{l.original}</del> <span className="text-sm text-muted">+ demo service fee</span></p>}<Button disabled={!l.quantity||l.safe<=now} onClick={reserve}>{l.kind==='bag'?'Reserve & Pay':'Request Donation'} <Icon name="arrow" size={17}/></Button></div></div></section>
}

type ModalState = {kind:'join'|'login'|'alerts';partner?:boolean} | {kind:'reserve'|'pickup';id:string}
function Modal({ title, close, children }: {title:string;close:()=>void;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const d=ref.current
    d?.showModal()
    return ()=>{d?.close()}
  },[])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100%-2rem),36rem)] overflow-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-[#112c26]/55"><div className="p-5 sm:p-7"><div className="mb-4 flex items-start justify-between gap-3"><h2 id="dialog-title" className="my-auto font-display text-2xl font-extrabold tracking-[-.04em]">{title}</h2><button aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-paper text-forest hover:bg-[#e5f0e4]"><Icon name="close"/></button></div>{children}</div></dialog>
}
const roleCards: {role:Role;icon:IconName;copy:string;hi:string}[]=[
  {role:'Business',icon:'shop',copy:'List surplus, coordinate pickups, and track your impact.',hi:'व्यवसाय'},
  {role:'NGO / Shelter',icon:'heart',copy:'Find free donations and arrange collection.',hi:'एनजीओ / आश्रय'},
  {role:'Individual',icon:'box',copy:'Reserve discounted surplus food from local businesses.',hi:'व्यक्तिगत'},
]
function Onboarding({ login, partner, hi, finish, swap }: {login:boolean;partner?:boolean;hi:boolean;finish:(role:Role,name:string)=>void;swap:()=>void}) {
  const [role,setRole]=useState<Role>(partner?'Business':'Individual')
  const [step,setStep]=useState(login?1:0)
  return <>{step===0?<div className="space-y-3"><p className="text-sm text-muted">{hi?'शुरू करने के लिए एक डेमो भूमिका चुनें।':'Choose a role to preview how FoodBridge works for you.'}</p>{roleCards.map(r=><button key={r.role} aria-pressed={role===r.role} onClick={()=>setRole(r.role)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${role===r.role?'border-forest bg-[#edf6ec] ring-1 ring-forest':'border-line hover:bg-paper'}`}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e4f1e5] text-forest"><Icon name={r.icon}/></span><span><b>{hi?r.hi:r.role}</b><span className="block text-sm text-muted">{r.copy}</span></span></button>)}<Button className="w-full" onClick={()=>setStep(1)}>{hi?'आगे बढ़ें':'Continue'}<Icon name="arrow" size={17}/></Button></div>:<form className="space-y-3" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);finish(role,String(data.get('name')||''))}}>
    <p className="rounded-xl bg-[#eef6ed] p-3 text-sm text-muted">Demo access only. No account is created, and no credentials or email are stored. Use a sample email.</p>
    {login?<Field label={hi?'भूमिका':'Workspace role'}><select className={field} value={role} onChange={e=>setRole(e.target.value as Role)}>{roleCards.map(r=><option key={r.role} value={r.role}>{hi?r.hi:r.role}</option>)}</select></Field>:<><p className="text-sm font-extrabold text-forest">{role}</p><Field label={hi?'नाम':'Display name'}><input className={field} name="name" required maxLength={45} placeholder="Demo name" autoComplete="off"/></Field></>}
    <Field label={hi?'ईमेल':'Email address'}><input className={field} type="email" name="email" required placeholder="demo@example.com" autoComplete="off"/></Field>
    <Button type="submit" className="w-full">{login?'Continue to demo workspace':'Create demo profile'}<Icon name="arrow" size={17}/></Button>{!login&&<Button variant="plain" onClick={()=>setStep(0)}>Change role</Button>}
  </form>}<Button variant="plain" className="mt-2 w-full" onClick={swap}>{login?'New to FoodBridge? Preview signup':'Already explored? Demo login'}</Button></>
}
function ReserveForm({ l, now, capacity, confirm }: {l:Listing;now:number;capacity:number;confirm:(n:number)=>void}) {
  const [qty,setQty]=useState(1)
  const [error,setError]=useState('')
  const max=l.kind==='donation'?Math.min(l.quantity,capacity):l.quantity
  const valid=max>0&&l.safe>now
  return <form className="space-y-4" onSubmit={e=>{e.preventDefault();if(!valid||qty<1||qty>max)return setError('This quantity is no longer available.');confirm(qty)}}>
    <div className="rounded-xl bg-[#edf6ec] p-4"><b>{l.name}</b><p className="text-sm text-muted">{l.donor} · {l.area} · Pickup from {time(l.pickup)}</p><p className="mt-1 text-sm font-bold text-[#914715]">Safe until {time(l.safe)} · {remaining(l.safe,now)}</p></div>
    {valid?<><Field label={`Quantity (${max} ${l.unit} can be reserved)`}><input type="number" min="1" max={max} required className={field} value={qty||''} onChange={e=>setQty(Number(e.target.value))}/></Field>{l.kind==='bag'?<div className="rounded-xl border border-line p-3 text-sm"><p>₹{l.price} × {qty} + ₹5 service fee</p><p className="mt-1 text-lg font-extrabold">Demo total: ₹{(l.price||0)*qty+5}</p><p className="text-muted">No payment details are collected and no charge is made.</p></div>:<p className="text-sm text-muted">Free sample donation for verified NGOs and shelters. This reserves units in the demo workspace only.</p>}</>:<p className="text-sm font-bold text-[#9b3027]">This listing is unavailable, expired, or exceeds remaining demo NGO capacity.</p>}
    <p className="text-sm text-muted"><b>Allergens:</b> {l.allergens}</p>
    {error&&<p role="alert" className="text-sm font-bold text-[#9b3027]">{error}</p>}<Button type="submit" className="w-full" disabled={!valid}>{l.kind==='bag'?'Simulate payment & reserve':'Confirm demo donation'}<Icon name="arrow" size={17}/></Button>
  </form>
}
function ManagePickup({ p, now, schedule, verify, cancel }: {p:Pickup;now:number;schedule:(s:string)=>void;verify:(photo?:string)=>void;cancel:()=>void}) {
  const [slot,setSlot]=useState('')
  const [code,setCode]=useState('')
  const [error,setError]=useState('')
  const demoCode=`FB-${p.id.slice(0,4).toUpperCase()}`
  const [earliest]=useState(()=>Math.max(p.listing.pickup,Math.ceil((Date.now()+minute)/(5*minute))*5*minute))
  const slots=[earliest,earliest+15*minute,earliest+30*minute].filter(x=>x>now&&x<p.listing.safe)
  return <div className="space-y-4">
    <div className="rounded-xl bg-[#edf6ec] p-4"><p className="font-extrabold">{p.listing.name} · {amount(p.quantity,p.listing.unit)}</p><p className="text-sm text-muted">{p.listing.area} · Safe until {time(p.listing.safe)}</p></div>
    <ol className="grid gap-2" aria-label="Demo pickup tracking">{['Reservation accepted','Pickup scheduled','Collection confirmed'].map((s,i)=><li key={s} className="flex items-center gap-2 text-sm"><span className={`grid size-6 place-items-center rounded-full ${p.status>=i+2?'bg-forest text-white':'bg-paper text-muted'}`}>{p.status>=i+2?<Icon name="check" size={14}/>:<span aria-hidden="true">{i+1}</span>}</span>{s}{i===1&&p.scheduled?` · ${p.scheduled}`:''}</li>)}</ol>
    {p.status===2&&(slots.length?<form className="space-y-3" onSubmit={e=>{e.preventDefault();if(slots.some(x=>String(x)===slot&&x>Date.now()))schedule(time(Number(slot)))}}><Field label="Choose a pickup time"><select className={field} value={slot} onChange={e=>setSlot(e.target.value)} required><option value="">Select time</option>{slots.map(x=><option key={x} value={x}>{time(x)}</option>)}</select></Field><Button type="submit">Schedule demo pickup</Button></form>:<p className="text-sm font-bold text-[#9b3027]">No safe pickup windows remain. Cancel this reservation.</p>)}
    {p.status===3&&<form className="space-y-3" onSubmit={e=>{e.preventDefault();if(p.listing.safe<=Date.now())return setError('The safe-until time has passed. Do not collect this food.');if(code.trim().toUpperCase()!==demoCode)return setError('That code does not match. Enter the sample code displayed above.');const photo=new FormData(e.currentTarget).get('receipt') as File;if(photo.size&&(!photo.type.startsWith('image/')||photo.size>5_000_000))return setError('Choose a receipt image smaller than 5 MB.');setError('');verify(photo.size?URL.createObjectURL(photo):undefined)}}><div className="flex items-center gap-3 rounded-xl border border-line p-3"><Icon name="qr" size={47} className="text-forest"/><div><b>{demoCode}</b><p className="text-sm text-muted">Illustrative QR. Enter the sample code to simulate handover.</p></div></div><Field label="Demo collection code"><input className={field} value={code} onChange={e=>setCode(e.target.value)} required placeholder={demoCode}/></Field><Field label="Receipt photo (optional demo attachment)"><input className={field} name="receipt" type="file" accept="image/*"/></Field>{error&&<p role="alert" className="text-sm font-bold text-[#9b3027]">{error}</p>}<Button type="submit">Confirm demo handover</Button></form>}
    {p.status===4?<><p className="rounded-xl bg-[#edf6ec] p-3 text-sm font-bold text-forest">Collection recorded in the demo. Receipt reference: {demoCode}.</p>{p.receipt&&<Photo src={p.receipt} alt="Sample handover receipt" className="h-40 w-full rounded-xl"/>}</>:<Button variant="plain" className="!text-[#9b3027]" onClick={cancel}>Cancel reservation</Button>}
    <p className="text-sm text-muted">This workflow does not use GPS, a QR scanner, or food-safety certification. Food must meet applicable food-safety requirements.</p>
  </div>
}

const destinations:Page[]=['home','how','explore','business','ngo','bags','map','impact','pricing','detail']
function route(): {page:Page;id:string} {
  const [p,id='']=window.location.hash.replace(/^#\/?/,'').split('/')
  return {page:destinations.includes(p as Page)?p as Page:'home',id}
}
export default function App() {
  const [current,setCurrent]=useState(route)
  const [backPage,setBackPage]=useState<Page>('explore')
  const [hi,setHi]=useState(false)
  const [navOpen,setNavOpen]=useState(false)
  const [modal,setModal]=useState<ModalState|null>(null)
  const [listings,setListings]=useState(demoListings)
  const [orders,setOrders]=useState<Pickup[]>([])
  const [now,setNow]=useState(Date.now)
  const [plan,setPlan]=useState('Starter')
  const [activeRole,setActiveRole]=useState<Role>('Individual')
  const [profile,setProfile]=useState('')
  const [tab,setTab]=useState('Overview')
  const [capacity,setCapacity]=useState(45)
  const [alerts,setAlerts]=useState<string[]>([])
  const [toast,setToast]=useState('')
  const main=useRef<HTMLElement>(null)
  useEffect(()=>{
    const change=()=>{setCurrent(route());setNavOpen(false);window.scrollTo({top:0,behavior:'instant'});main.current?.focus({preventScroll:true})}
    window.addEventListener('hashchange',change)
    const ticking=window.setInterval(()=>setNow(Date.now()),15000)
    return ()=>{window.removeEventListener('hashchange',change);window.clearInterval(ticking)}
  },[])
  useEffect(()=>{document.documentElement.lang=hi?'hi':'en'},[hi])
  useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),4300);return()=>clearTimeout(timer)},[toast])
  useEffect(()=>{document.title=current.page==='home'?'FoodBridge — Turning Surplus Into Support':`${navItems.find(n=>n.page===current.page)?.en??({bags:'Rescue Bags',map:'Rescue Map',pricing:'Pricing',detail:'Food Listing'} as Partial<Record<Page,string>>)[current.page]??'Workspace'} · FoodBridge`},[current.page])
  const notify=(msg:string)=>{setToast(msg);setAlerts(a=>[msg,...a].slice(0,20))}
  function go(page:Page,id='',dashboardTab='Overview') {
    const hash=page==='home'?'#/':`#/${page}${id?`/${id}`:''}`
    setNavOpen(false)
    setTab(dashboardTab)
    if(window.location.hash!==hash)window.location.hash=hash
    else {window.scrollTo({top:0,behavior:'instant'});main.current?.focus({preventScroll:true})}
  }
  const open=(l:Listing)=>{setBackPage(current.page==='detail'?'explore':current.page);go('detail',l.id)}
  const beginReserve=(l:Listing)=>{setModal({kind:'reserve',id:l.id});setNow(Date.now())}
  const manage=(p:Pickup)=>setModal({kind:'pickup',id:p.id})
  const choosePlan=(p:string)=>{setPlan(p);notify(`${p} demo plan selected. No billing.`)}
  const role:Role=current.page==='business'?'Business':current.page==='ngo'?'NGO / Shelter':'Individual'
  const login=(r:Role,name:string)=>{setActiveRole(r);setProfile(name.trim());setModal(null);go(r==='Business'?'business':r==='NGO / Shelter'?'ngo':'bags',r==='Individual'?'account':'');notify('Your demo workspace is ready.')}
  const remainingCapacity=Math.max(0,capacity-orders.filter(p=>p.listing.kind==='donation').reduce((sum,p)=>sum+p.quantity,0))
  const l=listings.find(x=>x.id===(modal?.kind==='reserve'?modal.id:current.id))
  const p=modal?.kind==='pickup'?orders.find(x=>x.id===modal.id):undefined
  const rescued=orders.filter(x=>x.status===4).reduce((s,x)=>s+x.quantity,0)
  function confirm(l:Listing,quantity:number) {
    if(l.safe<=Date.now()||quantity>l.quantity||quantity<1||(l.kind==='donation'&&quantity>remainingCapacity)){notify('This listing or quantity is no longer available.');return}
    const id=crypto.randomUUID()
    setListings(x=>x.map(item=>item.id===l.id?{...item,quantity:item.quantity-quantity}:item))
    setOrders(x=>[{id,listing:l,quantity,status:2},...x])
    setModal({kind:'pickup',id})
    notify(l.kind==='bag'?'Demo order reserved. No charge was made.':'Demo donation reserved. Choose a pickup time.')
  }
  function cancelPickup(p:Pickup) {
    setOrders(x=>x.filter(item=>item.id!==p.id))
    setListings(x=>x.map(item=>item.id===p.listing.id?{...item,quantity:item.quantity+p.quantity}:item))
    setModal(null)
    notify('Reservation canceled. Quantity returned to the listing.')
  }
  const add=(item:Listing)=>{setListings(x=>[item,...x]);setTab('My Listings');notify('Demo listing published. It now appears in Explore Food.')}
  const convert=(id:string)=>{setListings(x=>x.map(item=>item.id===id?{...item,kind:'bag',price:99,original:249}:item));notify('Eligible food is now shown as a discounted rescue bag.')}
  const page=current.page
  const isDashboard=page==='business'||page==='ngo'||(page==='bags'&&current.id==='account')
  const close=()=>setModal(null)
  const footerGroups=[{title:'Explore',links:[['Explore Food','explore'],['Rescue Bags','bags'],['Delhi Rescue Map','map'],['Our Impact','impact']]},{title:'Get involved',links:[['How It Works','how'],['For Businesses','business'],['For NGOs','ngo'],['Demo Pricing','pricing']]}]
  return <div className="min-h-screen">
    <a href="#main-content" onClick={e=>{e.preventDefault();main.current?.focus()}} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-[#e6ede5] bg-white/98 shadow-[0_1px_12px_#163c2810]">
      <div className={`${shell} flex min-h-[76px] items-center justify-between gap-2 sm:gap-4`}>
        <a href="#/" aria-label="FoodBridge home" className="flex min-h-11 items-center rounded-xl" onClick={e=>{e.preventDefault();go('home')}}><Brand/></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">{navItems.map(n=><a key={n.page} href={n.page==='home'?'#/':`#/${n.page}`} onClick={e=>{e.preventDefault();go(n.page)}} aria-current={page===n.page?'page':undefined} className={`flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-sm font-bold transition hover:bg-paper ${page===n.page?'bg-[#eaf4ea] text-forest':'text-[#34473b]'}`}>{hi?n.hi:n.en}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-extrabold text-forest hover:bg-paper" aria-label={hi?'Switch to English':'हिंदी में बदलें'} title={hi?'Switch to English':'Switch to Hindi'} onClick={()=>setHi(x=>!x)}><Icon name="globe" size={17}/><span>{hi?'EN':'हिंदी'}</span></button>
          {isDashboard&&<button className="relative grid size-11 place-items-center rounded-lg text-forest hover:bg-paper" aria-label={`Notifications (${alerts.length})`} onClick={()=>setModal({kind:'alerts'})}><Icon name="bell" size={19}/>{alerts.length>0&&<span className="absolute right-2 top-2 size-2 rounded-full bg-[#af4e15]"/>}</button>}
          {!isDashboard&&<Button variant="plain" className="hidden whitespace-nowrap px-2 sm:inline-flex" onClick={()=>setModal({kind:'login'})}>{hi?'लॉग इन':'Login'}</Button>}
          <Button className="hidden whitespace-nowrap !rounded-lg sm:inline-flex" onClick={()=>setModal({kind:'join'})}>{hi?'शुरू करें':'Get Started'}<Icon name="arrow" size={16}/></Button>
          <button aria-label={navOpen?'Close main menu':'Open main menu'} aria-expanded={navOpen} aria-controls="mobile-menu" className="grid size-11 place-items-center rounded-lg text-forest hover:bg-paper xl:hidden" onClick={()=>setNavOpen(!navOpen)}><Icon name={navOpen?'close':'menu'}/></button>
        </div>
      </div>
      {navOpen&&<nav id="mobile-menu" aria-label="Main menu" className={`${shell} grid max-h-[calc(100dvh-76px)] grid-cols-2 gap-1 overflow-auto border-t border-line py-3 xl:hidden`} onKeyDown={e=>{if(e.key==='Escape'){setNavOpen(false);document.querySelector<HTMLButtonElement>('[aria-controls=\"mobile-menu\"]')?.focus()}}}>{[...navItems,{page:'bags' as Page,en:'Rescue Bags',hi:'रेस्क्यू बैग'},{page:'map' as Page,en:'Delhi Rescue Map',hi:'दिल्ली का नक्शा'},{page:'pricing' as Page,en:'Pricing',hi:'मूल्य'}].map(n=><a key={n.page} href={n.page==='home'?'#/':`#/${n.page}`} onClick={e=>{e.preventDefault();go(n.page)}} aria-current={page===n.page?'page':undefined} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-extrabold text-forest hover:bg-paper">{hi?n.hi:n.en}</a>)}<Button variant="outline" onClick={()=>{setNavOpen(false);setModal({kind:'login'})}}>{hi?'लॉग इन':'Login'}</Button><Button onClick={()=>{setNavOpen(false);setModal({kind:'join'})}}>{hi?'शुरू करें':'Get Started'}</Button></nav>}
    </header>
    <main ref={main} id="main-content" tabIndex={-1} className="outline-none">
      <div key={`${page}/${current.id}`} className={page==='home'?'':'motion-safe:animate-[rise_.25s_ease-out]'}>
        {page==='home'&&<Home hi={hi} go={go} join={()=>setModal({kind:'join',partner:true})} explore={()=>go('explore')} listings={listings} now={now} rescued={rescued} open={open} reserve={beginReserve}/>}
        {page==='how'&&<Flow hi={hi} start={()=>setModal({kind:'join'})}/>}
        {(page==='explore'||(page==='bags'&&!isDashboard))&&<><Marketplace listings={listings} now={now} mode={page} hi={hi} showMap={()=>go('map')} open={open} reserve={beginReserve}/><div className={`${shell} mb-10 flex flex-wrap gap-2`}><Button variant="outline" onClick={()=>go(page==='bags'?'explore':'bags')}>{page==='bags'?'Browse all food':'Browse rescue bags'}</Button>{page==='bags'&&<Button variant="outline" onClick={()=>go('bags','account','Order History')}>View order history</Button>}</div></>}
        {page==='detail'&&(l?<ListingDetail l={l} now={now} back={()=>go(backPage)} reserve={()=>beginReserve(l)}/>:<section className={`${shell} py-12`}><Heading title="Listing not found" label="FOODBRIDGE" desc="This listing might belong to an earlier demo session."/><Button onClick={()=>go('explore')}>Browse sample listings</Button></section>)}
        {isDashboard&&<Dashboard key={role} role={role} listings={listings} orders={orders} now={now} tab={tabs[role].includes(tab)?tab:'Overview'} setTab={setTab} add={add} open={open} reserve={beginReserve} manage={manage} go={go} plan={plan} selectPlan={choosePlan} message={notify} convert={convert} capacity={remainingCapacity} setCapacity={n=>setCapacity(n+capacity-remainingCapacity)} name={activeRole===role?profile:''}/>}
        {page==='map'&&<RescueMap listings={listings} now={now} open={open}/>}
        {page==='impact'&&<Impact rescued={rescued}/>}
        {page==='pricing'&&<Pricing plan={plan} select={choosePlan}/>}
      </div>
    </main>
    <footer className={`bg-[#123f2f] text-white ${isDashboard?'pb-15 lg:pb-0':''}`}><div className={`${shell} grid gap-7 py-9 sm:grid-cols-[1.3fr_1fr_1fr] sm:py-12`}><div><a href="#/" onClick={e=>{e.preventDefault();go('home')}} className="inline-flex min-h-11 items-center rounded-xl"><Brand footer/></a><p className="mt-3 font-display text-lg font-extrabold">{hi?'अतिरिक्त भोजन, ज़रूरतमंदों का सहारा।':'Turning Surplus Into Support.'}</p><p className="mt-2 max-w-sm text-sm leading-6 text-[#d0e5d6]">A Delhi food-rescue prototype. Listings, metrics, and integrations are illustrative. Session changes reset on refresh.</p></div>{footerGroups.map(g=><div key={g.title}><h2 className="mb-1 font-display font-extrabold">{g.title}</h2><ul className="grid grid-cols-2 sm:grid-cols-1">{g.links.map(([text,p])=><li key={p}><a href={`#/${p}`} onClick={e=>{e.preventDefault();go(p as Page)}} className="inline-flex min-h-11 items-center text-sm font-bold text-[#d0e5d6] hover:text-white hover:underline">{text}</a></li>)}</ul></div>)}</div><div className="border-t border-white/20"><div className={`${shell} flex flex-wrap justify-between gap-2 py-4 text-sm text-[#d0e5d6]`}><span>© {new Date().getFullYear()} FoodBridge · Frontend demo</span><span>Good Food. Zero Waste. Better Tomorrow.</span></div></div></footer>
    {toast&&<div role="status" className="pointer-events-none fixed inset-x-4 bottom-[4.65rem] z-40 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl bg-[#143d2e] px-4 py-3 text-sm font-bold text-white shadow-lg lg:bottom-5"><Icon name="check" size={18}/>{toast}</div>}
    {modal&&<Modal key={modal.kind} close={close} title={modal.kind==='join'?(hi?'फ़ूडब्रिज से जुड़ें':'Get started with FoodBridge'):modal.kind==='login'?(hi?'डेमो लॉग इन':'Demo login'):modal.kind==='alerts'?'Session notifications':modal.kind==='pickup'?'Pickup & handover':l?.kind==='bag'?'Reserve a rescue bag':'Request a donation'}>
      {(modal.kind==='join'||modal.kind==='login')&&<Onboarding login={modal.kind==='login'} partner={modal.partner} hi={hi} finish={login} swap={()=>setModal({kind:modal.kind==='login'?'join':'login'})}/>}
      {modal.kind==='reserve'&&l&&<ReserveForm l={l} now={now} capacity={remainingCapacity} confirm={n=>confirm(l,n)}/>}
      {modal.kind==='pickup'&&p&&<ManagePickup key={p.id} p={p} now={now} schedule={s=>{setOrders(x=>x.map(k=>k.id===p.id?{...k,status:3,scheduled:s}:k));notify(`Demo pickup scheduled for ${s}.`)}} verify={receipt=>{setOrders(x=>x.map(k=>k.id===p.id?{...k,status:4,receipt}:k));notify('Demo handover confirmed. Impact totals updated.')}} cancel={()=>cancelPickup(p)}/>}
      {modal.kind==='alerts'&&(alerts.length?<><ul className="space-y-2">{alerts.map((a,i)=><li key={i} className="rounded-xl bg-paper p-3 text-sm">{a}</li>)}</ul><Button className="mt-4" variant="outline" onClick={()=>setAlerts([])}>Clear notifications</Button></>:<p className="text-sm text-muted">No changes or pickup notifications in this session yet.</p>)}
    </Modal>}
  </div>
}
