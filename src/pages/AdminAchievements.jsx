import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const INITIAL_FORM = {
  full_name: '',
  owner_type: 'student',
  title: '',
  subject: '',
  result: '',
  awarded_date: '',
  organization: '',
  verification_url: '',
  document_file: null,
  note: '',
  status: 'approved',
};

function getStoredAccessToken() {
  return (
    localStorage.getItem('accessToken') ||
    localStorage.getItem('access') ||
    localStorage.getItem('token') ||
    ''
  );
}

function getAuthHeaders(isMultipart = false) {
  const token = getStoredAccessToken();
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
}

export default function AdminAchievements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [form, setForm] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // JWT admin login holati
  const [hasToken, setHasToken] = useState(() => Boolean(getStoredAccessToken()));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const loadAchievements = useCallback(async () => {
    setLoading(true);
    try {
      const query = statusFilter !== 'all' ? `?status=${statusFilter}` : '';
      const res = await fetch(`${API_BASE}/api/achievements/${query}`, {
        headers: getAuthHeaders(false),
      });
      if (!res.ok) {
        throw new Error(`API xatosi (${res.status}). Admin login orqali tizimga kiring.`);
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadAchievements();
  }, [loadAchievements]);

  async function handleJwtLogin(e) {
    e.preventDefault();
    if (!username.trim() || !password) {
      setFeedback({ type: 'error', message: 'Foydalanuvchi nomi va parolni kiriting.' });
      return;
    }

    setLoggingIn(true);
    setFeedback({ type: '', message: '' });

    try {
      const res = await fetch(`${API_BASE}/api/token/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access) {
        throw new Error(data.detail || 'Login yoki parol noto‘g‘ri.');
      }

      localStorage.setItem('accessToken', data.access);
      localStorage.setItem('access', data.access);
      if (data.refresh) {
        localStorage.setItem('refreshToken', data.refresh);
      }

      setHasToken(true);
      setPassword('');
      setFeedback({ type: 'success', message: 'JWT token olindi. Endi yutuqlarni saqlashingiz mumkin.' });
      await loadAchievements();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogoutToken() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('access');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setHasToken(false);
    setFeedback({ type: 'success', message: 'Token tozalandi.' });
  }

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (name === 'document_file') {
      setForm((prev) => ({ ...prev, document_file: files?.[0] || null }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  function resetForm() {
    setForm(INITIAL_FORM);
    setEditingId(null);
    const fileInput = document.getElementById('achievement-file-input');
    if (fileInput) fileInput.value = '';
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      full_name: item.full_name || '',
      owner_type: item.owner_type || 'student',
      title: item.title || '',
      subject: item.subject || '',
      result: item.result || '',
      awarded_date: item.awarded_date || '',
      organization: item.organization || '',
      verification_url: item.verification_url || '',
      document_file: null,
      note: item.note || '',
      status: item.status || 'approved',
    });
    setFeedback({ type: '', message: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validateForm() {
    if (!form.full_name.trim() || !form.title.trim()) {
      return 'Ism-familiya va yutuq nomini kiriting.';
    }
    const hasUrl = Boolean(form.verification_url && form.verification_url.trim());
    const hasFile = Boolean(form.document_file);
    const existingItem = editingId ? items.find((i) => i.id === editingId) : null;
    const hasExistingFile = Boolean(existingItem && existingItem.file_url);

    if (!hasUrl && !hasFile && !hasExistingFile) {
      return 'Sertifikat/diplom havolasini kiriting; agar havola bo‘lmasa, PDF yoki rasm fayl yuklang.';
    }
    if (hasUrl && !/^https?:\/\//i.test(form.verification_url.trim())) {
      return 'Havola http:// yoki https:// bilan boshlanishi kerak.';
    }
    if (form.document_file) {
      const allowed = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
      if (!allowed.includes(form.document_file.type)) {
        return 'Faqat PDF, JPG, PNG yoki WEBP fayl yuklash mumkin.';
      }
      if (form.document_file.size > 10 * 1024 * 1024) {
        return 'Fayl hajmi 10 MB dan oshmasligi kerak.';
      }
    }
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setFeedback({ type: 'error', message: errorMsg });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      const isEditing = Boolean(editingId);
      const url = isEditing
        ? `${API_BASE}/api/achievements/${editingId}/`
        : `${API_BASE}/api/achievements/`;
      const method = isEditing ? 'PATCH' : 'POST';

      let body;
      let isMultipart = false;

      if (form.document_file) {
        isMultipart = true;
        const fd = new FormData();
        fd.append('full_name', form.full_name.trim());
        fd.append('owner_type', form.owner_type);
        fd.append('title', form.title.trim());
        fd.append('subject', form.subject.trim());
        fd.append('result', form.result.trim());
        if (form.awarded_date) fd.append('awarded_date', form.awarded_date);
        fd.append('organization', form.organization.trim());
        fd.append('verification_url', form.verification_url.trim());
        fd.append('document_file', form.document_file);
        fd.append('note', form.note.trim());
        fd.append('status', form.status);
        body = fd;
      } else {
        body = JSON.stringify({
          full_name: form.full_name.trim(),
          owner_type: form.owner_type,
          title: form.title.trim(),
          subject: form.subject.trim(),
          result: form.result.trim(),
          awarded_date: form.awarded_date || null,
          organization: form.organization.trim(),
          verification_url: form.verification_url.trim() || null,
          note: form.note.trim(),
          status: form.status,
        });
      }

      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(isMultipart),
        body,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || JSON.stringify(data) || 'Saqlashda xatolik yuz berdi.');
      }

      setFeedback({
        type: 'success',
        message: isEditing ? 'Yutuq ma’lumotlari yangilandi.' : 'Yangi yutuq muvaffaqiyatli qo‘shildi.',
      });
      resetForm();
      await loadAchievements();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleApprove(id) {
    setFeedback({ type: '', message: '' });
    try {
      const res = await fetch(`${API_BASE}/api/achievements/${id}/approve/`, {
        method: 'POST',
        headers: getAuthHeaders(false),
      });
      if (!res.ok) {
        throw new Error('Tasdiqlashda xatolik yuz berdi.');
      }
      setFeedback({ type: 'success', message: 'Yutuq tasdiqlandi va ommaviy reyestrga chiqarildi.' });
      await loadAchievements();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Ushbu yutuq yozuvini rostdan ham o‘chirmoqchimisiz?')) return;
    setFeedback({ type: '', message: '' });
    try {
      const res = await fetch(`${API_BASE}/api/achievements/${id}/`, {
        method: 'DELETE',
        headers: getAuthHeaders(false),
      });
      if (!res.ok) {
        throw new Error('O‘chirishda xatolik yuz berdi.');
      }
      if (editingId === id) resetForm();
      setFeedback({ type: 'success', message: 'Yozuv o‘chirildi.' });
      await loadAchievements();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Sarlavha */}
      <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
            Administrator paneli
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Admin paneli — Yutuqlar
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Yutuq qo‘shish, tahrirlash, tasdiqlash va o‘chirish (havola birinchi o‘rinda, bo‘lmasa PDF/rasm).
          </p>
        </div>

        <Link
          to="/achievements"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition shrink-0"
        >
          ← Ommaviy reyestrga qaytish
        </Link>
      </div>

      {/* API JWT Token Login bloki */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              API avtorizatsiya (Django JWT: `/api/token/`)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {hasToken
                ? 'Brauzerda Bearer token saqlangan. Saqlash, tahrirlash va o‘chirish amallari faol.'
                : 'Yutuq qo‘shish yoki tahrirlash uchun superuser/admin login-paroli bilan token oling.'}
            </p>
          </div>

          <form onSubmit={handleJwtLogin} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Admin username"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-slate-50 focus:bg-white"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-slate-50 focus:bg-white"
            />
            <button
              type="submit"
              disabled={loggingIn}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold transition"
            >
              {loggingIn ? 'Kirilmoqda...' : 'Token olish'}
            </button>
            {hasToken && (
              <button
                type="button"
                onClick={handleLogoutToken}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Tokenni tozalash
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Xabar bloki */}
      {feedback.message && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-semibold border ${
            feedback.type === 'error'
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Yutuq qo'shish / tahrirlash formasi */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">
            {editingId ? `Yutuqni tahrirlash (#${editingId})` : 'Yangi yutuq qo‘shish'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 underline"
            >
              Tahrirlashni bekor qilish
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kimning yutug‘i? *</label>
            <select
              name="owner_type"
              value={form.owner_type}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            >
              <option value="student">O‘quvchi</option>
              <option value="teacher">O‘qituvchi</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Ism-familiya (F.I.Sh.) *</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Masalan: Karimov Sardor"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Yutuq nomi *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Masalan: Informatika olimpiadasi yoki Google Educator sertifikati"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Holati</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            >
              <option value="approved">Tasdiqlangan (ommaga ko‘rinadi)</option>
              <option value="pending">Tekshirilmoqda</option>
              <option value="draft">Qoralama</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Fan yoki yo‘nalish</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Informatika, Matematika, IELTS..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Natija</label>
            <input
              type="text"
              name="result"
              value={form.result}
              onChange={handleChange}
              placeholder="1-o‘rin, Sertifikat, Diplom..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Sana</label>
            <input
              type="date"
              name="awarded_date"
              value={form.awarded_date}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">Tashkilot</label>
            <input
              type="text"
              name="organization"
              value={form.organization}
              onChange={handleChange}
              placeholder="Sertifikat yoki diplom bergan tashkilot"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              1-o‘rinda: Sertifikat/diplom havolasi (URL)
            </label>
            <input
              type="url"
              name="verification_url"
              value={form.verification_url}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              2-o‘rinda: Fayl (PDF yoki rasm, havola bo‘lmasa)
            </label>
            <input
              id="achievement-file-input"
              type="file"
              name="document_file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleChange}
              className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:font-bold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">Izoh</label>
            <textarea
              name="note"
              rows={2}
              value={form.note}
              onChange={handleChange}
              placeholder="Qo‘shimcha ma’lumot..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white font-bold text-sm transition"
          >
            {submitting ? 'Saqlanmoqda...' : editingId ? 'O‘zgarishlarni saqlash' : 'Yutuqni saqlash'}
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
          >
            Tozalash
          </button>
        </div>
      </form>

      {/* Yutuqlar ro'yxati va boshqaruv amallari */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <h2 className="text-lg font-extrabold text-slate-900">Barcha yozuvlar ({items.length})</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'Barchasi' },
              { key: 'approved', label: 'Tasdiqlangan' },
              { key: 'pending', label: 'Tekshirilmoqda' },
              { key: 'draft', label: 'Qoralama' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  statusFilter === tab.key
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm text-slate-500">Yuklanmoqda...</div>
        ) : items.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">Yozuvlar topilmadi.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-3 px-3">F.I.Sh. / Toifa</th>
                  <th className="py-3 px-3">Yutuq / Natija</th>
                  <th className="py-3 px-3">Manba</th>
                  <th className="py-3 px-3">Holat</th>
                  <th className="py-3 px-3 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{item.full_name}</div>
                      <div className="text-xs text-slate-500">
                        {item.owner_type === 'teacher' ? 'O‘qituvchi' : 'O‘quvchi'}
                        {item.awarded_date ? ` · ${item.awarded_date}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">{item.title}</div>
                      <div className="text-xs text-slate-500">
                        {[item.subject, item.result, item.organization].filter(Boolean).join(' · ')}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs">
                      {item.verification_url ? (
                        <a
                          href={item.verification_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-700 font-bold hover:underline"
                        >
                          Havola ↗
                        </a>
                      ) : item.file_url ? (
                        <a
                          href={item.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-700 font-bold hover:underline"
                        >
                          {item.file_type === 'pdf' ? 'PDF fayl ↗' : 'Rasm fayl ↗'}
                        </a>
                      ) : (
                        <span className="text-slate-400">Yo‘q</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${
                          item.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.status === 'approved'
                          ? 'Tasdiqlangan'
                          : item.status === 'pending'
                          ? 'Tekshirilmoqda'
                          : 'Qoralama'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                      {item.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => handleApprove(item.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          Tasdiqlash
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
                      >
                        Tahrirlash
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 text-xs font-bold"
                      >
                        O‘chirish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}