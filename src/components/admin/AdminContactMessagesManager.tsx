import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useContactMessages } from '../../hooks/useCMSContent';
import { ContactMessageItem } from '../../types';
import {
  Mail,
  Search,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  X,
  Send,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export const AdminContactMessagesManager: React.FC = () => {
  const { messages, unreadCount, loading } = useContactMessages();
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<ContactMessageItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [updating, setUpdating] = useState(false);

  const filteredMessages = messages.filter((msg) => {
    const matchesStatus = statusFilter === 'All' || msg.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      msg.name.toLowerCase().includes(q) ||
      msg.email.toLowerCase().includes(q) ||
      msg.phone.toLowerCase().includes(q) ||
      msg.subject.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleUpdateStatus = async (item: ContactMessageItem, newStatus: 'New' | 'Read' | 'Replied' | 'Closed') => {
    setUpdating(true);
    try {
      await setDoc(
        doc(db, 'contactMessages', item.id),
        { status: newStatus, updatedAt: new Date().toISOString() },
        { merge: true }
      );
      if (selectedMessage?.id === item.id) {
        setSelectedMessage((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update message status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    setUpdating(true);
    try {
      await deleteDoc(doc(db, 'contactMessages', deleteItem.id));
      setDeleteItem(null);
      if (selectedMessage?.id === deleteItem.id) {
        setSelectedMessage(null);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete message.');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> New
          </span>
        );
      case 'Read':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Read
          </span>
        );
      case 'Replied':
        return (
          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center gap-1">
            <Send className="w-3.5 h-3.5" /> Replied
          </span>
        );
      case 'Closed':
        return (
          <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Closed
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header & Filters */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            Contact Enquiries & Messages
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold shadow-sm">
                {unreadCount} New
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage visitor messages submitted through the public Contact Us page form.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sender, email, subject..."
              className="w-full pl-9 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700 bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Read">Read</option>
            <option value="Replied">Replied</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Messages List / Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 font-medium">Loading contact messages...</div>
        ) : filteredMessages.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No contact messages found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                  <th className="p-4">Sender Name</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Phone / Email</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date Received</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredMessages.map((msg) => (
                  <tr
                    key={msg.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      msg.status === 'New' ? 'bg-emerald-50/30 font-semibold' : ''
                    }`}
                  >
                    <td className="p-4">
                      <p className="font-extrabold text-slate-900 text-sm">{msg.name}</p>
                    </td>
                    <td className="p-4 max-w-xs truncate font-bold text-slate-800">
                      {msg.subject}
                    </td>
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{msg.email}</p>
                      <p className="text-[11px] text-slate-400">{msg.phone}</p>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(msg.status)}
                    </td>
                    <td className="p-4 text-slate-500 font-mono text-[11px]">
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setSelectedMessage(msg);
                          if (msg.status === 'New') {
                            handleUpdateStatus(msg, 'Read');
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold text-xs border border-slate-200 transition-colors"
                      >
                        Read Message
                      </button>
                      <button
                        onClick={() => setDeleteItem(msg)}
                        className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors"
                        title="Delete message"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DETAIL MODAL */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  CONTACT MESSAGE DETAILS
                </span>
                <h3 className="text-lg font-bold text-slate-900">{selectedMessage.subject}</h3>
              </div>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Sender Name</p>
                  <p className="text-sm font-bold text-slate-900">{selectedMessage.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Status</p>
                  <div className="mt-1">{getStatusBadge(selectedMessage.status)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Email Address</p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="font-bold text-emerald-700 hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Phone Number</p>
                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="font-bold text-emerald-700 hover:underline"
                  >
                    {selectedMessage.phone}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-slate-400 font-bold uppercase text-[10px] mb-1">Message Body</p>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 font-medium leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            {/* Status Action Buttons */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Update Status:</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleUpdateStatus(selectedMessage, 'Replied')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-sm"
                >
                  Mark Replied
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedMessage, 'Closed')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-slate-700 text-white font-bold text-xs hover:bg-slate-800 shadow-sm"
                >
                  Mark Closed
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedMessage, 'Read')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-sm"
                >
                  Mark Read
                </button>
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" /> Direct Email Reply
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {deleteItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Message?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete message from "{deleteItem.name}"?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteItem(null)}
                className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={updating}
                className="px-6 py-2.5 rounded-2xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 shadow-md"
              >
                Delete Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
