'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { apiClient } from '@/lib/apiClient';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function EditTicketPage() {
  const router = useRouter();
  const params = useParams(); 
  const [formData, setFormData] = useState({ title: '', description: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        // Fetch all tickets and find the specific one by ID
        const data = await apiClient(`/tickets`); 
        const ticket = data.find((t: any) => t.id === Number(params.id));
        if (ticket) {
          setFormData({ 
            title: ticket.title, 
            description: ticket.description || '', 
            status: ticket.status 
          });
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiClient(`/tickets/${params.id}`, {
        method: 'PATCH',
        body: JSON.stringify(formData)
      });
      alert("ticket updated successfully")
      router.push('/'); // Redirect to the ticket list
    } catch (err) {
      alert("Error updating ticket");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <Loader2 className="animate-spin text-blue-600" size={40}/>
        <p className="text-slate-500 font-medium">Loading ticket details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back Link */}
      <Link href="/tickets" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-8 font-medium transition-colors group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/> 
        Back to Ticket List
      </Link>
      
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Edit Ticket</h1>
          <p className="text-slate-500 mt-1">Update the details for ticket #{params.id}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2 uppercase tracking-tight">
              Ticket Title
            </label>
            <input 
              required
              type="text"
              className="w-full border border-slate-300 rounded-xl p-4 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm"
              placeholder="Enter subject..."
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2 uppercase tracking-tight">
              Detailed Description
            </label>
            <textarea 
              className="w-full border border-slate-300 rounded-xl p-4 bg-white text-slate-900 h-40 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm resize-none"
              placeholder="Describe the issue..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          {/* Status Dropdown */}
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2 uppercase tracking-tight">
              Current Status
            </label>
            <select 
              className="w-full border border-slate-300 rounded-xl p-4 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm appearance-none"
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value})}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <Link 
              href="/tickets" 
              className="flex-1 text-center py-4 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl border border-slate-200 transition"
            >
              Cancel
            </Link>
            <button 
              disabled={submitting}
              type="submit" 
              className=" bg-blue-600 text-white py-4 px-8 rounded-2xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-lg shadow-blue-100 active:scale-[0.98]"
            >
              {submitting ? (
                <Loader2 className="animate-spin" size={20}/>
              ) : (
                <><Save size={20}/> Save Changes</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}