'use client';
import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/apiClient';
import { Trash2, Edit3, Plus, Search } from 'lucide-react';
import Link from 'next/link';

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = await apiClient('/tickets');
      setTickets(data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Delete this ticket?')) {
      await apiClient(`/tickets/${id}`, { method: 'DELETE' });
      fetchTickets();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tickets</h1>
          <p className="text-slate-500">Manage your support requests</p>
        </div>
        <Link href="/tickets/new" className="bg-[#0c2772] hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-blue-200 transition-all">
          <Plus size={20} /> Create Ticket
        </Link>
      </div>

      <div className="bg-slate-200 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-300 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Desc</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              // SKELETON LOADING STATE
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-6"><div className="h-4 bg-white-200 rounded w-3/4"></div></td>
                  <td className="px-6 py-6"><div className="h-4 bg-white-200 rounded w-3/4"></div></td>
                  <td className="px-6 py-6"><div className="h-4 bg-white-200 rounded w-1/4"></div></td>
                  <td className="px-6 py-6"><div className="h-4 bg-white-200 rounded w-12 ml-auto"></div></td>
                </tr>
              ))
            ) : tickets.map((ticket: any) => (
              <tr key={ticket.id} className="hover:bg-slate-50/50 transition">
                <td className="px-6 py-4 font-medium text-slate-800">{ticket.title}</td>
                <td className="px-6 py-4 font-medium text-slate-800">{ticket.description}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${ticket.status === 'Done' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {ticket.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className=" text-slate-400 hover:text-blue-600 transition">
                    <Link href={`/tickets/${ticket.id}`} className="inline-block  text-blue-400 hover:text-blue-600 transition">
                  <Edit3 size={18}/>
                    </Link></button>
                  <button onClick={() => handleDelete(ticket.id)} className="p-2 text-red-400 hover:text-red-600 transition"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}