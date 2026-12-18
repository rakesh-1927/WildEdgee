import { useEffect, useState } from 'react';
import { Activity, Dna, Globe2, Leaf, ShieldCheck, PawPrint, FileText, LayoutDashboard, Menu, Search, ArrowUpRight, ThermometerSun, Users, Database, Microscope } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import './App.css';

const nav = [
  ['Overview', LayoutDashboard], ['Species Explorer', PawPrint], ['Genome Comparison', Dna],
  ['Safety Review', ShieldCheck], ['Population Simulator', Activity], ['Habitat Intelligence', Globe2], ['Research Reports', FileText]
];
const species = [
  { name: 'Asian Elephant', latin: 'Elephas maximus', status: 'Endangered', img: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=900' },
  { name: 'Tiger', latin: 'Panthera tigris', status: 'Endangered', img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=900' },
  { name: 'Red Wolf', latin: 'Canis rufus', status: 'Critically endangered', img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=900' }
];
const trend = [{g:'0',v:0.42},{g:'10',v:0.44},{g:'20',v:0.47},{g:'30',v:0.49},{g:'40',v:0.52},{g:'50',v:0.55}];

export default function App(){
 const [active,setActive]=useState('Overview'); const [api,setApi]=useState('Checking backend…'); const [mobile,setMobile]=useState(false);
 useEffect(()=>{fetch('http://127.0.0.1:8000/api/health').then(r=>r.json()).then(d=>setApi(d.status==='healthy'?'Backend connected':'Backend response received')).catch(()=>setApi('Backend not running — frontend works independently'));},[]);
 return <div className="shell">
  <aside className={`sidebar ${mobile?'show':''}`}><div className="brand"><div className="brandmark"><Leaf size={23}/></div><div><b>WILDEDGE</b><small>CONSERVATION OS</small></div></div><p className="navcaption">WORKSPACE</p><nav>{nav.map(([label,Icon])=><button key={label} className={`navlink ${active===label?'selected':''}`} onClick={()=>{setActive(label);setMobile(false)}}><Icon size={18}/><span>{label}</span></button>)}</nav><div className="sidebottom"><span className="pulse"/> SYSTEM ONLINE <small>Research platform · v1.0</small></div></aside>
  <main className="main"><header className="topbar"><button className="menubtn" onClick={()=>setMobile(!mobile)}><Menu/></button><div><small className="crumb">WILDEDGE / WORKSPACE</small><h2>{active}</h2></div><div className="topright"><span className="connection"><i/> {api}</span><div className="avatar">WE</div></div></header>
  {active==='Overview'?<div className="content">
   <section className="hero"><div className="herotext"><span className="kicker">CONSERVATION GENOMICS & ECOLOGICAL INTELLIGENCE</span><h1>Protecting life.<br/><em>Preserving the future.</em></h1><p>Explore species, compare biological sequences, model population recovery and understand changing wildlife habitats.</p><button className="primary" onClick={()=>setActive('Species Explorer')}>Explore species <ArrowUpRight size={16}/></button></div><div className="heroorb"><div className="orbinner"><Dna size={92}/></div></div></section>
   <section className="stats"><Stat icon={PawPrint} label="SPECIES IN STARTER LIST" value="07" note="Problem-statement examples"/><Stat icon={Microscope} label="RESEARCH MODULES" value="05" note="Core workspaces"/><Stat icon={Users} label="FOUNDERS SCENARIO" value="12" note="Initial model condition"/><Stat icon={ThermometerSun} label="WARMING TEST" value="+2.5°C" note="Stage-test scenario"/></section>
   <div className="sectiontitle"><div><span className="kicker">RESEARCH DATABASE</span><h2>Explore wildlife</h2></div><button className="subtle" onClick={()=>setActive('Species Explorer')}>View all <ArrowUpRight size={15}/></button></div>
   <section className="speciesgrid">{species.map(s=><article className="species" key={s.name}><div className="photo"><img src={s.img} alt={s.name}/><span>{s.status}</span></div><div className="speciesbody"><h3>{s.name}</h3><i>{s.latin}</i><button onClick={()=>setActive('Species Explorer')}>Open species profile <ArrowUpRight size={14}/></button></div></article>)}</section>
   <div className="sectiontitle"><div><span className="kicker">SCIENTIFIC WORKSPACE</span><h2>Research modules</h2></div></div><section className="modules">{nav.slice(2).map(([label,Icon],i)=><button className="module" key={label} onClick={()=>setActive(label)}><Icon/><b>{label}</b><p>{['Compare uploaded orthologous FASTA sequences and inspect alignment differences.','Review documented computational safety benchmarks and limitations.','Explore a 50-generation population-diversity simulation.','Examine occurrence records and climate-driven habitat scenarios.','Prepare reproducible research outputs and evaluation evidence.'][i]}</p><ArrowUpRight className="modulearrow" size={17}/></button>)}</section>
   <section className="chartpanel"><div><span className="kicker">ILLUSTRATIVE VISUAL ONLY</span><h2>Population diversity preview</h2><p>Example chart layout — not measured species data.</p></div><ResponsiveContainer width="100%" height={210}><LineChart data={trend}><CartesianGrid strokeDasharray="3 3" stroke="#254536"/><XAxis dataKey="g" stroke="#91ae9d"/><YAxis domain={[0,1]} stroke="#91ae9d"/><Tooltip contentStyle={{background:'#10251b',border:'1px solid #315941',color:'#e9fff0'}}/><Line type="monotone" dataKey="v" stroke="#7be0a5" strokeWidth={3} dot={{r:4}}/></LineChart></ResponsiveContainer></section>
  </div>:<div className="empty"><div className="emptyicon"><Database size={36}/></div><span className="kicker">WILDEDGE RESEARCH WORKSPACE</span><h1>{active}</h1><p>This module is planned in the project structure. Its scientific processing will be connected in the next implementation steps.</p><button className="primary" onClick={()=>setActive('Overview')}>Back to overview</button></div>}
 </main></div>
}
function Stat({icon:Icon,label,value,note}){return <article className="stat"><div className="stathead"><span>{label}</span><Icon size={19}/></div><strong>{value}</strong><small>{note}</small></article>}
