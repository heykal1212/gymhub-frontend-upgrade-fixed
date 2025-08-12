'use client'; import {useEffect,useState} from 'react'; const API=process.env.NEXT_PUBLIC_API_URL as string;
type Tier={id:string;name:string;priceMonth:number;benefits:string[];tierLevel:number};
export default function Tiers(){ const [tiers,setTiers]=useState<Tier[]>([]);
const [name,setName]=useState(''); const [price,setPrice]=useState<number>(800); const [benefits,setBenefits]=useState('Gym floor'); const [level,setLevel]=useState<number>(0);
const load=()=>fetch(API+'/tiers').then(r=>r.json()).then(setTiers); useEffect(()=>{load()},[]);
const add=async()=>{ await fetch(API+'/tiers',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,priceMonth:price,benefits:benefits.split(',').map(s=>s.trim()),tierLevel:level})}); setName(''); setPrice(800); setBenefits('Gym floor'); setLevel(0); load(); };
return(<div className="grid gap-4"><section className="card p-4"><h2 className="text-lg font-semibold mb-3">Create Tier</h2>
<div className="grid md:grid-cols-5 gap-3">
  <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
  <input className="input" type="number" placeholder="Price / month (ETB)" value={price} onChange={e=>setPrice(parseFloat(e.target.value))}/>
  <input className="input" placeholder="Benefits (comma separated)" value={benefits} onChange={e=>setBenefits(e.target.value)}/>
  <input className="input" type="number" placeholder="Level" value={level} onChange={e=>setLevel(parseInt(e.target.value||'0'))}/>
  <button className="btn" onClick={add} disabled={!name}>Add</button>
</div></section>
<section className="card p-4"><h2 className="text-lg font-semibold mb-3">Tiers</h2>
<table className="table"><thead><tr><th>Name</th><th>Price (ETB/month)</th><th>Level</th><th>Benefits</th></tr></thead>
<tbody>{tiers.map(t=>(<tr key={t.id}><td>{t.name}</td><td>{t.priceMonth}</td><td>{t.tierLevel}</td><td>{t.benefits.join(', ')}</td></tr>))}</tbody></table></section></div>);
}