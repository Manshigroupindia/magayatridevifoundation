import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useDonationSubmissions } from '../../../hooks/useDonateCMSContent';
import { DonationSubmissionItem } from '../../../types';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Trash2,
  Eye,
  X,
  FileText,
  Search,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export const AdminDonateSubmissionsManager: React.FC = () => {
  const { submissions, loading } = useDonationSubmissions();
  const [selectedSubmission, setSelectedSubmission] = useState<DonationSubmissionItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<DonationSubmissionItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [updating, setUpdating] = useState(false);

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesStatus = statusFilter === 'All' || sub.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      sub.name.toLowerCase().includes(q) ||
      sub.email.toLowerCase().includes(q) ||
      sub.phone.toLowerCase().includes(q) ||
      sub.transactionId.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleUpdateStatus = async (item: DonationSubmissionItem, newStatus: 'Pending' | 'Reviewed' | 'Verified' | 'Rejected') => {
    setUpdating(true);
    try {
      await setDoc(
        doc(db, 'donationSubmissions', item.id),
        { status: newStatus, updatedAt: new Date().toISOString() },
        { merge: true }
      );
      if (selectedSubmission?.id === item.id) {
        setSelectedSubmission((prev) => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    setUpdating(true);
    try {
      await deleteDoc(doc(db, 'donationSubmissions', deleteItem.id));
      setDeleteItem(null);
      if (selectedSubmission?.id === deleteItem.id) {
        setSelectedSubmission(null);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete record.');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Verified
          </span>
        );
      case 'Reviewed':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Reviewed
          </span>
        );
      case 'Rejected':
        return (
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> Rejected
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Bar & Filters */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Donation Confirmation Submissions
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review and verify donation confirmation records submitted by donors.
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
              placeholder="Search donor name, phone, UTR..."
              className="w-full pl-9 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700 bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Verified">Verified</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 font-medium">Loading submissions...</div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No donation confirmation submissions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                  <th className="p-4">Donor Name</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">UTR / Transaction No.</th>
                  <th className="p-4">Donation Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{sub.name}</p>
                      <p className="text-[11px] text-slate-400">{sub.email} • {sub.phone}</p>
                    </td>
                    <td className="p-4 font-extrabold text-emerald-700 text-sm">
                      ₹{sub.amount}
                    </td>
                    <td className="p-4 font-mono text-slate-800 font-bold">
                      {sub.transactionId}
                    </td>
                    <td className="p-4 text-slate-600">
                      {sub.donationDate}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(sub.status)}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedSubmission(sub)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold text-xs border border-slate-200 transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => setDeleteItem(sub)}
                        className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors"
                        title="Delete record"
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
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  DONATION RECORD DETAILS
                </span>
                <h3 className="text-lg font-bold text-slate-900">{selectedSubmission.name}</h3>
              </div>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Donation Amount</p>
                  <p className="text-xl font-black text-emerald-700">₹{selectedSubmission.amount}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">UTR / Transaction ID</p>
                  <p className="text-sm font-mono font-bold text-slate-900">{selectedSubmission.transactionId}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Email</p>
                  <p className="font-bold text-slate-800">{selectedSubmission.email}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Phone</p>
                  <p className="font-bold text-slate-800">{selectedSubmission.phone}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Donation Date</p>
                  <p className="font-bold text-slate-800">{selectedSubmission.donationDate}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Current Status</p>
                  <div className="mt-1">{getStatusBadge(selectedSubmission.status)}</div>
                </div>
              </div>

              {selectedSubmission.message && (
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Donor Message / Note</p>
                  <p className="p-3 bg-slate-50 rounded-xl text-slate-700 font-medium italic mt-1">
                    "{selectedSubmission.message}"
                  </p>
                </div>
              )}

              {selectedSubmission.screenshotUrl && (
                <div>
                  <p className="text-slate-400 font-bold uppercase text-[10px] mb-1">Uploaded Payment Screenshot</p>
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 max-h-56 bg-slate-900 group">
                    <img
                      src={selectedSubmission.screenshotUrl}
                      alt="Payment screenshot"
                      className="w-full h-full object-contain"
                    />
                    <a
                      href={selectedSubmission.screenshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-2 right-2 p-2 rounded-xl bg-black/60 text-white hover:bg-black/80 transition-colors text-xs font-bold flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Full View
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Status Change Buttons */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Update Submission Status:</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleUpdateStatus(selectedSubmission, 'Verified')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm"
                >
                  Mark Verified
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedSubmission, 'Reviewed')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-sm"
                >
                  Mark Reviewed
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedSubmission, 'Rejected')}
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 shadow-sm"
                >
                  Mark Rejected
                </button>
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
            <h3 className="text-lg font-bold text-slate-900">Delete Donation Submission?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete this donor confirmation record for "{deleteItem.name}"?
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
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
