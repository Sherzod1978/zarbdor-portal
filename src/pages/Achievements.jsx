import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export default function Achievements() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, students: 0, teachers: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [ownerFilter, setOwnerFilter] = useState('all'); // 'all' | 'student' | 'teacher'
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState('all');

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/achievements/stats/`);
      if (!res.ok) return;
      const data = await res.json();
      setStats({
        total: data.total ?? 0,
        students: data.students ?? 0,
        teachers: data.teachers ?? 0,
      });
    } catch {
      // Statistika yuklanmasa, ro'yxat asosida hisoblashga o'tamiz
    }
  }, []);

  const fetchAchievements = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (ownerFilter !== 'all') {
        params.set('owner_type', ownerFilter);
      }
      if (searchTerm.trim()) {
        params.set('search', searchTerm.trim());
      }

      const queryString = params.toString();
      const url = `${API_BASE}/api/achievements/${queryString ? `?${queryString}` : ''}`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Yutuqlarni yuklashda xatolik (${res.status}). Backend ishlayotganini tekshiring.`);
      }

      const data = await res.json();
      const list = Array.isArray(data) ? data : data.results || [];
      setItems(list);
    } catch (err) {
      setError(err.message || 'Server bilan bog‘lanib bo‘lmadi.');
    } finally {
      setLoading(false);
    }
  }, [ownerFilter, searchTerm]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAchievements();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchAchievements]);

  const availableYears = useMemo(() => {
    const years = new Set();
    items.forEach((item) => {
      if (item.awarded_date) {
        const y = String(item.awarded_date).slice(0, 4);
        if (/^\d{4}$/.test(y)) years.add(y);
      }
    });
    return Array.from(years).sort((a, b) => b.localeCompare(a));
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (yearFilter !== 'all') {
        const itemYear = item.awarded_date ? String(item.awarded_date).slice(0, 4) : '';
        if (itemYear !== yearFilter) return false;
      }
      return true;
    });
  }, [items, yearFilter]);

  const displayStats = useMemo(() => {
    if (stats.total > 0 || stats.students > 0 || stats.teachers > 0) {
      return stats;
    }
    const studentsCount = items.filter((i) => i.owner_type === 'student').length;
    const teachersCount = items.filter((i) => i.owner_type === 'teacher').length;
    return {
      total: items.length,
      students: studentsCount,
      teachers: teachersCount,
    };
  }, [stats, items]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Yuqori sarlavha va statistika */}
      <div className="bg-white/95 rounded-2xl shadow-md border border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
              Elektron yutuqlar reyestri
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">
              Maktab yutuqlari
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              O‘quvchilar va o‘qituvchilarning tasdiqlangan sertifikat, diplom, olimpiada va tanlov natijalari.
            </p>
          </div>

          <Link
            to="/admin/achievements"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition shrink-0"
          >
            ⚙️ Admin boshqaruvi
          </Link>
        </div>

        {/* Statistika kartochkalari */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs font-bold uppercase text-slate-500">Jami tasdiqlangan</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{displayStats.total}</div>
          </div>
          <div className="rounded-xl bg-orange-50/70 border border-orange-200/70 p-4">
            <div className="text-xs font-bold uppercase text-orange-700">O‘quvchilar yutuqlari</div>
            <div className="text-2xl font-black text-orange-900 mt-1">{displayStats.students}</div>
          </div>
          <div className="rounded-xl bg-sky-50/70 border border-sky-200/70 p-4">
            <div className="text-xs font-bold uppercase text-sky-700">O‘qituvchilar yutuqlari</div>
            <div className="text-2xl font-black text-sky-900 mt-1">{displayStats.teachers}</div>
          </div>
        </div>
      </div>

      {/* Filtr va qidiruv paneli */}
      <div className="bg-white/95 rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'Barchasi' },
            { key: 'student', label: '🎓 O‘quvchilar' },
            { key: 'teacher', label: '👨‍🏫 O‘qituvchilar' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setOwnerFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                ownerFilter === tab.key
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {availableYears.length > 0 && (
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">Barcha yillar</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}-yil
                </option>
              ))}
            </select>
          )}

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ism, yutuq, fan yoki tashkilot bo‘yicha qidirish..."
            className="w-full sm:w-80 px-4 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Holat xabarlari yoki yutuqlar kartochkalari */}
      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-5 text-sm font-semibold">
          {error}
        </div>
      ) : loading ? (
        <div className="bg-white/90 rounded-2xl border border-slate-200 p-10 text-center text-sm font-semibold text-slate-500">
          Yutuqlar bazadan yuklanmoqda...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white/90 rounded-2xl border border-slate-200 p-10 text-center text-sm font-semibold text-slate-500">
          Tanlangan filtr bo‘yicha tasdiqlangan yutuqlar topilmadi.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const hasUrl = Boolean(item.verification_url && item.verification_url.trim());
            const hasFile = Boolean(item.file_url);

            return (
              <article
                key={item.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200 p-5 flex flex-col justify-between transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                        item.owner_type === 'teacher'
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}
                    >
                      {item.owner_type === 'teacher' ? 'O‘qituvchi' : 'O‘quvchi'}
                    </span>
                    {item.awarded_date && (
                      <span className="text-xs font-semibold text-slate-500">
                        {item.awarded_date}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-base font-black text-slate-900 leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm font-bold text-slate-700 mt-1">{item.full_name}</p>
                  </div>

                  {(item.subject || item.result || item.organization) && (
                    <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                      {item.subject && (
                        <div>
                          <span className="font-bold text-slate-700">Fan / yo‘nalish:</span>{' '}
                          {item.subject}
                        </div>
                      )}
                      {item.result && (
                        <div>
                          <span className="font-bold text-slate-700">Natija:</span> {item.result}
                        </div>
                      )}
                      {item.organization && (
                        <div>
                          <span className="font-bold text-slate-700">Tashkilot:</span>{' '}
                          {item.organization}
                        </div>
                      )}
                    </div>
                  )}

                  {item.note && (
                    <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                      {item.note}
                    </p>
                  )}
                </div>

                {/* Tasdiqlash manbasi: 1-o'rinda havola, 2-o'rinda fayl */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  {hasUrl ? (
                    <a
                      href={item.verification_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-700 hover:text-orange-800 hover:underline"
                    >
                      🔗 Havolani ochish ↗
                    </a>
                  ) : hasFile ? (
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:text-sky-800 hover:underline"
                    >
                      {item.file_type === 'pdf' ? '📄 PDF hujjatni ko‘rish ↗' : '🖼️ Sertifikat rasmini ko‘rish ↗'}
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400 italic">Manba biriktirilmagan</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}