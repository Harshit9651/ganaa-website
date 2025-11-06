import { useEffect, useState } from "react";

function Dashboard({ onLogout }) {
  const [submissions, setSubmissions] = useState([]);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

  useEffect(() => {
    let timer;
    const fetchData = () => {
      setLoading(true);
      fetch(`${API_BASE}/api/consultations`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch');
          return res.json();
        })
        .then(data => {
          setSubmissions(data);
          setError(null);
        })
        .catch(err => {
          console.error('Fetch error:', err);
          setError(err.message);
        })
        .finally(() => {
          setLoading(false);
        });

      timer = setTimeout(fetchData, 10000); // Poll every 10 seconds
    };
    fetchData();
    return () => clearTimeout(timer);
  }, [API_BASE]);

  const filtered = submissions.filter((sub) =>
    sub.name?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Update lead status
  const handleLeadStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_BASE}/api/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadStatus: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update');

      const updated = await response.json();

      // Update local state
      setSubmissions(prev =>
        prev.map(sub => sub._id === id ? updated : sub)
      );
    } catch (err) {
      alert('Failed to update lead status: ' + err.message);
    }
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    fetch(`${API_BASE}/api/consultations/${deletingId}`, {
      method: 'DELETE',
    })
      .then(res => res.json())
      .then(() => {
        setSubmissions((subs) => subs.filter(s => s._id !== deletingId));
        setDeletingId(null);
        setShowConfirm(false);
      })
      .catch(err => {
        alert('Failed to delete: ' + err.message);
        setShowConfirm(false);
      });
  };

  // ✅ Lead status badge colors
  const getLeadStatusColor = (status) => {
    switch (status) {
      case 'hot': return 'bg-red-100 text-red-800 border-red-300';
      case 'warm': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'cold': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (loading && submissions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Loading submissions...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold text-dark-charcoal">
          Consultation Submissions
        </h1>
        {onLogout && (
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <input
        className="mb-4 px-3 py-2 border rounded w-full max-w-xs"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-max bg-white rounded shadow mb-8">
          <thead className="bg-primary-green text-light-green">
            <tr>
              <th className="p-3 text-left min-w-[180px]">Date/Time</th>
              <th className="p-3 text-left min-w-[120px]">Name</th>
              <th className="p-3 text-left min-w-[150px]">Mobile</th>
              <th className="p-3 text-left min-w-[200px]">Email</th>
              <th className="p-3 text-left min-w-[250px]">Message</th>
              <th className="p-3 text-left min-w-[250px]">Page URL</th>
              <th className="p-3 text-left min-w-[160px]">IP Address</th>
              <th className="p-3 text-left min-w-[150px]">Lead Status</th>
              <th className="p-3 text-left min-w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr className="border-b hover:bg-gray-50" key={s._id}>
                <td className="p-3">{new Date(s.dateTime).toLocaleString()}</td>
                <td className="p-3 max-w-xs break-words">{s.name}</td>
                <td className="p-3">{s.countryCode} {s.mobile}</td>
                <td className="p-3 break-words">{s.email || '-'}</td>
                <td
                  className="p-3 max-w-xs break-words whitespace-pre-wrap overflow-hidden"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflowWrap: "break-word",
                  }}
                >
                  {s.message || '-'}
                </td>
                <td className="p-3 break-words">
                  <a
                    href={s.pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {s.pageUrl}
                  </a>
                </td>
                <td className="p-3 break-words font-mono text-sm">{s.ipAddress}</td>

                <td className="p-3">
                  <select
                    value={s.leadStatus || 'select'}
                    onChange={(e) => handleLeadStatusChange(s._id, e.target.value)}
                    className={`px-3 py-1 rounded border text-sm font-semibold ${getLeadStatusColor(s.leadStatus)}`}
                  >
                    <option value="select">Select</option>
                    <option value="hot">Hot</option>
                    <option value="warm">Warm</option>
                    <option value="cold">Cold</option>
                  </select>
                </td>

                <td className="p-3">
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    onClick={() => handleDelete(s._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && !loading && (
          <p className="text-center text-gray-500 py-8">No submissions found</p>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-2">Are you sure?</h2>
            <p className="mb-4">Do you want to permanently delete this entry?</p>
            <button
              className="bg-red-600 text-white px-4 py-2 rounded mr-2"
              onClick={confirmDelete}
            >
              Yes, Delete
            </button>
            <button
              className="bg-gray-300 px-4 py-2 rounded"
              onClick={() => setShowConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;