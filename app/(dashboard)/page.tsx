'use client'; import { useEffect,useState } from 'react'; const API = process.env.NEXT_PUBLIC_API_URL as string;
export default function Page(){ const [status,setStatus]=useState<any>(null);
useEffect(()=>{ fetch(API+'/').then(r=>r.json()).then(setStatus).catch(()=>setStatus({error:'API unreachable'})) },[]);
return(<div className="grid md:grid-cols-3 gap-4">
  <section className="card p-4 md:col-span-2"><h2 className="text-lg font-semibold mb-2">API Health</h2>
    <pre className="text-xs bg-[#0f1420] p-3 rounded overflow-auto">{JSON.stringify(status,null,2)}</pre></section>
  <section className="card p-4"><h2 className="text-lg font-semibold mb-2">Quick Links</h2>
    <ul className="text-sm text-[var(--muted)] list-disc pl-5">
      <li><a href="/members">Members</a></li>
      <li><a href="/tiers">Tiers</a></li>
      <li><a href="/attendance">Attendance</a></li>
    </ul></section></div>);
}