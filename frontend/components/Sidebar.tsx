'use client';
import { useState } from 'react';
import { LayoutDashboard, Ticket as TicketIcon, Settings, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-[#0F172A] text-slate-300 transition-all duration-300 flex flex-col h-screen sticky top-0`}>
      <div className="p-6 text-white font-bold text-xl flex items-center justify-between">
        {!isCollapsed && <span className="flex items-center gap-2"><div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">TS</div>Ticketing System</span>}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="hover:bg-slate-800 p-1 rounded">
          {isCollapsed ? <ChevronRight size={20}/> : <ChevronLeft size={20}/>}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {/* <Link href="/" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg cursor-pointer">
          <LayoutDashboard size={20}/> {!isCollapsed && <span>Dashboard</span>}
        </Link> */}
        <Link href="/" className="flex items-center gap-3 p-3 bg-blue-600/10 text-blue-400 rounded-lg">
          <TicketIcon size={20}/> {!isCollapsed && <span>Tickets</span>}
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 p-3 w-full hover:bg-slate-800 rounded-lg">
          <LogOut size={20}/> {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}