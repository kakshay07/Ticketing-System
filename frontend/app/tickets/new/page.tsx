'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/apiClient';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function NewTicketPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Open' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiClient('/tickets', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      // NAVIGATE BACK TO LIST VIEW
      router.push('/');
    } catch (err) {
      alert("Error creating ticket");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition">
        <ArrowLeft size={18}/> Back to List
      </Link>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold mb-6 text-black">Create New Support Ticket</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Ticket Title</label>
            <input 
              required
              className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition text-gray-800"
              placeholder="What needs help?"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Description</label>
            <textarea 
              className="w-full border border-slate-300 text-gray-800 rounded-xl p-3 h-32 focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Provide more details..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <button 
            disabled={submitting}
            type="submit" 
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-lg shadow-blue-100"
          >
            {submitting ? 'Saving...' : <><Save size={20}/> Save Ticket</>}
          </button>
        </form>
      </div>
    </div>
  );
}