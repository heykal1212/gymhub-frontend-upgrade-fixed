'use client'; import {useEffect,useState} from 'react'; const API=process.env.NEXT_PUBLIC_API_URL as string;
type User={id:string;name:string;email:string;role:string};
export default function Members(){ const [users,setUsers]=useState<User[]>([]);
const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [role,setRole]=useState('member'); const [busy,setBusy]=useState(false);
const load=()=>fetch(API+'/users').then(r=>r.json()).then(setUsers);
useEffect(()=>{load()},[]);
const add=async()=>{ setBusy(true);
  await fetch(API+'/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,role})});
  setName(''); setEmail(''); setRole('member'); setBusy(false); load();
};
return(<div className="grid gap-4">
  <section className="card p-4"><h2 className="text-lg font-semibold mb-3">Add Member</h2>
    <div className="grid md:grid-cols-4 gap-3">
      <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}/>
      <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
      <select className="select" value={role} onChange={e=>setRole(e.target.value)}>
        <option value="member">member</option><option value="staff">staff</option><option value="trainer">trainer</option><option value="admin">admin</option>
      </select>
      <button className="btn" onClick={add} disabled={busy||!name||!email}>{busy?'Saving…':'Add'}</button>
    </div></section>
  <section className="card p-4"><h2 className="text-lg font-semibold mb-3">Members</h2>
    <table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>ID</th></tr></thead>
      <tbody>{users.map(u=>(<tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td><code className="text-xs">{u.id}</code></td></tr>))}</tbody></table>
  </section></div>);
}