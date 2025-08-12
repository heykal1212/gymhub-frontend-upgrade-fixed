'use client'; import Link from 'next/link'; import { Users, QrCode, Coins, LineChart, Settings, Dumbbell } from 'lucide-react';
export function Nav(){
  return(<header className="sticky top-0 z-40 bg-[rgba(11,15,23,0.85)] backdrop-blur border-b border-[#1f2937]">
    <div className="max-w-6xl mx-auto flex items-center justify-between p-3">
      <div className="flex items-center gap-3"><span className="text-primary font-bold">GH</span><Link href="/" className="font-semibold">GymHub</Link></div>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/">Dashboard</Link>
        <Link href="/members" className="flex items-center gap-1"><Users className="w-4 h-4"/>Members</Link>
        <Link href="/attendance" className="flex items-center gap-1"><QrCode className="w-4 h-4"/>Attendance</Link>
        <Link href="/metrics" className="flex items-center gap-1"><LineChart className="w-4 h-4"/>Metrics</Link>
        <Link href="/payments" className="flex items-center gap-1"><Coins className="w-4 h-4"/>Payments</Link>
        <Link href="/exercises" className="flex items-center gap-1"><Dumbbell className="w-4 h-4"/>Exercises</Link>
        <Link href="/tiers" className="flex items-center gap-1"><Settings className="w-4 h-4"/>Tiers</Link>
      </nav>
    </div>
  </header>);
}