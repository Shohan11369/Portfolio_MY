'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const emptyProject = { title: '', description: '', tech: '', liveUrl: '', githubUrl: '', imageUrl: '', status: 'Live' };

export default function AdminDashboard() {
  const router = useRouter();
  const [authLoading, setAuthLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null); // Keeps track of the project currently being edited
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [file, setFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [currentCv, setCurrentCv] = useState('');
  const [messages, setMessages] = useState([]);

  // Auth guard via session API
  useEffect(() => {
    fetch('/api/auth/session')
      .then((r) => {
        if (!r.ok) router.push('/admin/login');
        else setAuthLoading(false);
      })
      .catch(() => router.push('/admin/login'));
  }, [router]);

  // Fetch data once authenticated
  useEffect(() => {
    if (authLoading) return;
    setLoadingProjects(true);
    
    Promise.all([
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/cv').then(r => r.json()),
      fetch('/api/contact').then(r => r.json())
    ]).then(([projectsData, cvData, messagesData]) => {
      setProjects(projectsData);
      setCurrentCv(cvData.url);
      setMessages(Array.isArray(messagesData) ? messagesData : []);
      setLoadingProjects(false);
    }).catch(() => setLoadingProjects(false));
  }, [authLoading]);

  const handleCvUpload = async () => {
    if (!cvFile) return;
    setSaving(true);
    const formData = new FormData();
    formData.append('file', cvFile);
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    if (res.ok) {
      const data = await res.json();
      const saveRes = await fetch('/api/cv', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: data.url }) 
      });
      if (saveRes.ok) {
        setCurrentCv(data.url);
        setCvFile(null);
        showToast('CV updated successfully!');
      }
    } else {
      showToast('CV upload failed', 'error');
    }
    setSaving(false);
  };


  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    console.log('handleSave called. File state:', file);
    console.log('handleSave called. Form state:', form);
    setSaving(true);
    const parsedTech = Array.isArray(form.tech) 
      ? form.tech 
      : form.tech.split(',').map((t) => t.trim()).filter(Boolean);

    let imageUrl = form.imageUrl;
    
    // Client-side conversion to Base64
    if (file) {
      console.log('Processing file for Base64 conversion:', file.name);
      imageUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
      console.log('Base64 conversion complete.');
    } else {
      console.log('No file to process. Current imageUrl:', imageUrl);
    }

    const payload = {
      ...form,
      imageUrl,
      tech: parsedTech,
    };
    
    console.log('Payload prepared:', payload);


    if (editingId) {
      // Edit / Update mode
      const res = await fetch('/api/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, _id: editingId }),
      });
      if (res.ok) {
        setProjects((p) => p.map((pr) => pr._id === editingId ? { ...payload, _id: editingId } : pr));
        setForm(emptyProject);
        setFile(null);
        setEditingId(null);
        showToast('Project updated successfully!');
      } else {
        showToast('Failed to update project.', 'error');
      }
    } else {
      // Add / Create mode
      const formData = new FormData();
      Object.entries(payload).forEach(([key, value]) => {
        if (key === 'tech') {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      const res = await fetch('/api/projects', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const result = await res.json();
        setProjects((p) => [...p, { ...payload, _id: result.insertedId }]);
        setForm(emptyProject);
        setFile(null);
        showToast('Project added successfully!');
      } else {
        showToast('Failed to add project.', 'error');
      }
    }
    setSaving(false);
  };

  const handleStartEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      description: project.description || '',
      tech: Array.isArray(project.tech) ? project.tech.join(', ') : project.tech || '',
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      imageUrl: project.imageUrl || '',
      status: project.status || 'Live',
    });
    setFile(null);
    // Scroll smoothly to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyProject);
    setFile(null);
  };

  const handleDelete = async (id) => {
    setDeleteId(id);
    const res = await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setProjects((p) => p.filter((pr) => pr._id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
      showToast('Project deleted.');
    } else {
      showToast('Delete failed.', 'error');
    }
    setDeleteId(null);
  };

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleDeleteMessage = async (id) => {
    // If we're already in 'confirm' mode, perform the delete
    if (confirmDeleteId === id) {
      setConfirmDeleteId(null);
      const res = await fetch(`/api/contact?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMessages((m) => m.filter((msg) => msg._id !== id));
        showToast('Message deleted.');
      } else {
        showToast('Delete failed.', 'error');
      }
    } else {
      // Otherwise, set the state to show the confirm button
      setConfirmDeleteId(id);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  if (authLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          <div style={{ width: 40, height: 40, border: '3px solid rgba(139,92,246,0.3)', borderTopColor: '#8b5cf6', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 1rem' }} />
          Checking session…
        </div>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    padding: '0.7rem 0.9rem',
    borderRadius: '0.5rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#f1f5f9',
    fontSize: '0.875rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  };

  return (
    <div style={{ minHeight: '100vh', padding: '6rem 1.5rem 3rem' }}>
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            style={{
              position: 'fixed',
              top: 80,
              left: '50%',
              zIndex: 200,
              padding: '0.7rem 1.5rem',
              borderRadius: '0.75rem',
              background: toast.type === 'success' ? 'rgba(34,197,94,0.15)' : 'rgba(248,113,113,0.15)',
              border: `1px solid ${toast.type === 'success' ? 'rgba(34,197,94,0.4)' : 'rgba(248,113,113,0.4)'}`,
              color: toast.type === 'success' ? '#4ade80' : '#f87171',
              fontWeight: 600,
              fontSize: '0.875rem',
              whiteSpace: 'nowrap',
            }}
          >
            {toast.type === 'success' ? '✓ ' : '⚠ '}{toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Manage your portfolio projects</p>
          </div>
          <button
            id="logout-btn"
            onClick={handleLogout}
            className="btn-outline"
            style={{ borderColor: 'rgba(248,113,113,0.3)', color: '#f87171' }}
          >
            Logout →
          </button>
        </div>

        {/* CV Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{ padding: '2rem', marginBottom: '2rem' }}
        >
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>📄 Manage CV</h2>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <input type="file" accept="application/pdf" style={inputStyle}
              onChange={(e) => setCvFile(e.target.files[0])} />
            <button className="btn-gradient" onClick={handleCvUpload} disabled={saving || !cvFile}>
              {saving ? 'Uploading...' : 'Upload CV'}
            </button>
          </div>
          {currentCv && <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current CV: <a href={currentCv} target="_blank" rel="noreferrer" style={{ color: '#8b5cf6' }}>View File</a></p>}
        </motion.div>

        {/* Project Form (Handles both Add & Edit) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{ padding: '2rem', marginBottom: '2rem' }}
        >
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            {editingId ? '⚡ Edit Project' : '✦ Add New Project'}
          </h2>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <div>
                <label style={labelSt}>Title *</label>
                <input required style={inputStyle} placeholder="My Awesome App" value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
              </div>
              <div>
                <label style={labelSt}>Image Upload</label>
                <input type="file" accept="image/*" style={{ ...inputStyle, padding: '0.4rem' }}
                  onChange={(e) => setFile(e.target.files[0])}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                {form.imageUrl && !file && <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>Current: {form.imageUrl}</p>}
              </div>
            </div>
            <div>
              <label style={labelSt}>Description</label>
              <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} placeholder="What does this project do?"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <div>
                <label style={labelSt}>Tech Stack (comma-separated)</label>
                <input style={inputStyle} placeholder="React, Node.js, MongoDB" value={form.tech}
                  onChange={(e) => setForm((f) => ({ ...f, tech: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
              </div>
              <div>
                <label style={labelSt}>Status</label>
                <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
                  <option value="Live">Live</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <div>
                <label style={labelSt}>Live URL</label>
                <input style={inputStyle} placeholder="https://myapp.com" value={form.liveUrl}
                  onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
              </div>
              <div>
                <label style={labelSt}>GitHub URL</label>
                <input style={inputStyle} placeholder="https://github.com/..." value={form.githubUrl}
                  onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button id="add-project-btn" type="submit" className="btn-gradient" disabled={saving}>
                {saving ? 'Saving…' : editingId ? 'Update Project' : '+ Add Project'}
              </button>
              {editingId && (
                <button type="button" className="btn-outline" onClick={handleCancelEdit}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </motion.div>

        {/* Messages */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>✉ Messages ({messages.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map((m, i) => (
              <div key={m._id || i} className="glass-card" style={{ padding: '1.25rem', position: 'relative' }}>
                <div style={{ fontWeight: 700 }}>{m.name} <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({m.email})</span></div>
                <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>{m.message}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(m.createdAt).toLocaleString()}</div>
                  {confirmDeleteId === m._id ? (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => handleDeleteMessage(m._id)}
                        className="btn-gradient"
                        style={{ padding: '0.2rem 0.5rem', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, border: 'none' }}
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => setConfirmDeleteId(null)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '0.5rem', padding: '0.2rem 0.5rem', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setConfirmDeleteId(m._id)}
                      style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', borderRadius: '0.5rem', padding: '0.2rem 0.5rem', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 }}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
            Your Projects ({projects.length})
          </h2>
          {loadingProjects ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>Loading…</div>
          ) : projects.length === 0 ? (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No projects yet. Add one above ↑
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {projects.map((p, i) => (
                <motion.div
                  key={p._id || i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="glass-card"
                  style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>
                        {p.imageUrl ? <img src={p.imageUrl} alt={p.title} style={{ width: 40, height: 40, borderRadius: '0.5rem', objectFit: 'cover' }} /> : (p.emoji || '🚀')}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {Array.isArray(p.tech) ? p.tech.join(', ') : p.tech || 'No tech listed'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                    {p.status && (
                      <span style={{ padding: '0.2rem 0.65rem', borderRadius: 999, fontSize: '0.7rem', fontWeight: 700, background: p.status === 'Live' ? 'rgba(34,197,94,0.15)' : 'rgba(250,204,21,0.15)', color: p.status === 'Live' ? '#4ade80' : '#facc15', border: `1px solid ${p.status === 'Live' ? 'rgba(34,197,94,0.3)' : 'rgba(250,204,21,0.3)'}` }}>
                        {p.status}
                      </span>
                    )}
                    <button
                      onClick={() => handleStartEdit(p)}
                      style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd', borderRadius: '0.5rem', padding: '0.4rem 0.75rem', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, transition: 'all 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.18)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.08)'; }}
                    >
                      Edit
                    </button>
                    <button
                      id={`delete-${p._id || i}`}
                      onClick={() => handleDelete(p._id)}
                      disabled={deleteId === p._id}
                      style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171', borderRadius: '0.5rem', padding: '0.4rem 0.75rem', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, transition: 'all 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(248,113,113,0.18)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(248,113,113,0.08)'; }}
                    >
                      {deleteId === p._id ? '…' : 'Delete'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const labelSt = {
  display: 'block',
  fontSize: '0.77rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: '0.35rem',
  letterSpacing: '0.04em',
};
