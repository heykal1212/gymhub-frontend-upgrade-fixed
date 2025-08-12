'use client'; import {useEffect,useState} from 'react'; const API=process.env.NEXT_PUBLIC_API_URL as string;
type Entry={id:string;userId:string;deviceId:string;checkinAt:string;checkoutAt:string|null};
export default function Attendance(){ const [rows,setRows]=useState<Entry[]>([]); const [userId,setUserId]=useState(''); const [deviceId,setDeviceId]=useState('door1');
const load=()=>fetch(API+'/attendance').then(r=>r.json()).then(setRows); useEffect(()=>{load()},[]);
const checkin=async()=>{ await fetch(API+'/attendance/checkin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId,deviceId})}); setUserId(''); load(); };
const checkout=async()=>{ await fetch(API+'/attendance/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId})}); setUserId(''); load(); };
return(<div className="grid gap-4">
<section className="card p-4"><h2 className="text-lg font-semibold mb-3">Check-in / Checkout</h2>
<div className="grid md:grid-cols-4 gap-3">
  <input className="input" placeholder="User ID" value={userId} onChange={e=>setUserId(e.target.value)}/>
  <input className="input" placeholder="Device ID" value={deviceId} onChange={e=>setDeviceId(e.target.value)}/>
  <button className="btn" onClick={checkin} disabled={!userId}>Check-in</button>
  <button className="btn" onClick={checkout} disabled={!userId}>Checkout</button>
</div></section>
<section className="card p-4"><h2 className="text-lg font-semibold mb-3">Attendance</h2>
<table className="table"><thead><tr><th>User</th><th>Door</th><th>Check-in</th><th>Checkout</th></tr></thead>
<tbody>{rows.map(e=>(<tr key={e.id}><td><code className="text-xs">{e.userId}</code></td><td>{e.deviceId}</td><td>{new Date(e.checkinAt).toLocaleString()}</td><td>{e.checkoutAt?new Date(e.checkoutAt).toLocaleString():'—'}</td></tr>))}</tbody></table></section>
</div>);
}