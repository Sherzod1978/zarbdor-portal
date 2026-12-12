import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Admission from './pages/Admission';
import News from './pages/News';
import Login from './pages/Login';
import Collaboration from './pages/Collaboration';
import Achievements from './pages/Achievements';
import Graduates from './pages/Graduates';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';
import AdminAchievements from './pages/AdminAchievements';

function getActiveThemeKey(now = new Date()) {
  const month = now.getMonth() + 1; // 1..12
  const day = now.getDate(); // 1..31

  // 1. Yangi yil: 20-dekabr .. 5-yanvar (1-yanvardan keyin 5 kun)
  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
    return 'new_year';
  }

  // 2. Navro'z: 16-mart .. 26-mart (21-martdan 5 kun avval va 5 kun keyin)
  if (month === 3 && day >= 16 && day <= 26) {
    return 'navruz';
  }

  // 3. Mustaqillik bayrami: 27-avgust .. 6-sentabr (1-sentabrdan 5 kun avval va 5 kun keyin)
  if ((month === 8 && day >= 27) || (month === 9 && day <= 6)) {
    return 'independence';
  }

  // Aks holda odatdagi fasllar
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

export default function App() {
  const [themeKey, setThemeKey] = useState(() => getActiveThemeKey());
  const [searchQuery, setSearchQuery] = useState('');
  const [randomSparkles, setRandomSparkles] = useState([]);

  useEffect(() => {
    setThemeKey(getActiveThemeKey());
  }, []);

  // Yoz yoki Yangi yil bayramida tasodifiy yulduzchalar / chiroqchalar generatori
  useEffect(() => {
    if (themeKey !== 'summer' && themeKey !== 'new_year') {
      setRandomSparkles([]);
      return;
    }

    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now() + Math.random(),
        top: Math.random() * 85 + 5,
        left: Math.random() * 90 + 5,
        scale: Math.random() * 0.7 + 0.75,
      };

      setRandomSparkles((prev) => [...prev.slice(-10), newSparkle]);
    }, 1100);

    return () => clearInterval(interval);
  }, [themeKey]);

  const themeStyles = {
    new_year: {
      name: 'Yangi yil bayrami',
      badge: '🎄 Yangi yil muborak!',
      bgGradient: 'from-sky-100 via-indigo-100 to-rose-100',
      accentColor: 'text-red-900',
      particles: ['❅', '❄\uFE0E', '❅', '❄\uFE0E'],
    },
    navruz: {
      name: "Navro'z bayrami",
      badge: "🌿 Navro'z ayyomingiz muborak!",
      bgGradient: 'from-lime-100 via-emerald-100 to-amber-100',
      accentColor: 'text-emerald-900',
      particles: ['🌱', '🌷', '🌿', '🌸'],
    },
    independence: {
      name: 'Mustaqillik bayrami',
      badge: '🇺🇿 Mustaqillik bayrami muborak!',
      bgGradient: 'from-sky-100 via-blue-100 to-emerald-100',
      accentColor: 'text-sky-950',
      particles: ['✨', '❖', '✦', '❖'],
    },
    autumn: {
      name: 'Kuz',
      badge: '',
      bgGradient: 'from-amber-100 via-orange-100 to-amber-200',
      accentColor: 'text-amber-950',
      particles: ['🍁'],
    },
    winter: {
      name: 'Qish',
      badge: '',
      bgGradient: 'from-slate-100 via-sky-100 to-white',
      accentColor: 'text-sky-950',
      particles: ['❅', '❄\uFE0E'],
    },
    spring: {
      name: 'Bahor',
      badge: '',
      bgGradient: 'from-emerald-100 via-pink-100 to-teal-100',
      accentColor: 'text-emerald-950',
      particles: ['🌸'],
    },
    summer: {
      name: 'Yoz',
      badge: '',
      bgGradient: 'from-yellow-100 via-amber-100 to-orange-200',
      accentColor: 'text-amber-950',
      particles: ['✨'],
    },
  };

  // Qish va Yangi yil qor parchalari: turli joy, o'lcham, tezlik va kechikish bilan
  const winterSnowflakes = [
    { symbol: '❅', left: '5%',  size: '0.65rem', duration: '11s',   delay: '0s',    opacity: 0.75 },
    { symbol: '❄\uFE0E', left: '13%', size: '1.05rem', duration: '16s',   delay: '-5s',   opacity: 0.95 },
    { symbol: '❅', left: '22%', size: '0.75rem', duration: '13s',   delay: '-9s',   opacity: 0.85 },
    { symbol: '❄\uFE0E', left: '30%', size: '0.6rem',  duration: '9.5s',  delay: '-2s',   opacity: 0.7  },
    { symbol: '❅', left: '39%', size: '1.1rem',  duration: '17s',   delay: '-12s',  opacity: 0.95 },
    { symbol: '❄\uFE0E', left: '48%', size: '0.7rem',  duration: '12s',   delay: '-6s',   opacity: 0.8  },
    { symbol: '❅', left: '56%', size: '0.95rem', duration: '14.5s', delay: '-1s',   opacity: 0.9  },
    { symbol: '❄\uFE0E', left: '65%', size: '0.65rem', duration: '10.5s', delay: '-8s',   opacity: 0.75 },
    { symbol: '❅', left: '74%', size: '1.0rem',  duration: '15.5s', delay: '-11s',  opacity: 0.9  },
    { symbol: '❄\uFE0E', left: '83%', size: '0.7rem',  duration: '12.5s', delay: '-4s',   opacity: 0.8  },
    { symbol: '❅', left: '91%', size: '0.85rem', duration: '13.5s', delay: '-7s',   opacity: 0.85 },
    { symbol: '❄\uFE0E', left: '96%', size: '0.6rem',  duration: '10s',   delay: '-3s',   opacity: 0.7  },
  ];

  const current = themeStyles[themeKey];
  const isSnowTheme = themeKey === 'winter' || themeKey === 'new_year';

  return (
    <div
      className={`relative min-h-screen flex flex-col justify-between bg-gradient-to-br ${current.bgGradient} text-gray-900 transition-all duration-700 font-sans`}
    >
      {/* Dynamic Seasonal & Holiday Effects */}
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {(themeKey === 'summer' || themeKey === 'new_year') &&
          randomSparkles.map((item) => (
            <span
              key={item.id}
              className="absolute animate-ping text-xl opacity-80 duration-700 select-none"
              style={{
                top: `${item.top}%`,
                left: `${item.left}%`,
                transform: `scale(${item.scale})`,
              }}
            >
              {themeKey === 'new_year' ? '❄️' : '✨'}
            </span>
          ))}

        {isSnowTheme ? (
          winterSnowflakes.map((flake, index) => (
            <span
              key={index}
              className="absolute top-0 select-none animate-fall text-white"
              style={{
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                animationIterationCount: 'infinite',
                filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.25))',
                opacity: flake.opacity,
              }}
            >
              {flake.symbol}
            </span>
          ))
        ) : (
          themeKey !== 'summer' &&
          current.particles.map((item, index) => (
            <span
              key={index}
              className="absolute top-0 select-none animate-fall"
              style={{
                left: `${12 + index * 22}%`,
                animationDuration: `${11 + index * 2}s`,
                animationDelay: `${-index * 3}s`,
                animationIterationCount: 'infinite',
                fontSize: '1.15rem',
                filter: 'drop-shadow(0px 2px 3px rgba(0,0,0,0.15))',
                opacity: 0.7,
              }}
            >
              {item}
            </span>
          ))
        )}
      </div>

      {/* Header & Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Zarbdor IM Logo"
              className="h-10 w-auto object-contain bg-transparent"
            />
            <div className="flex flex-col">
              <span className={`text-2xl font-black leading-none ${current.accentColor}`}>
                Zarbdor IM
              </span>
              {current.badge && (
                <span className="text-[11px] font-bold text-orange-600 mt-1">
                  {current.badge}
                </span>
              )}
            </div>
          </Link>

          {/* Qidiruv oynasi */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <input
              type="text"
              placeholder="Maktab bo'ylab qidiruv..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all shadow-inner"
            />
            <span className="absolute left-3.5 top-2.5 text-gray-400 text-sm">🔍</span>
          </div>

          {/* Menyu Navigatsiyasi */}
          <nav className="flex items-center space-x-6 text-base font-bold shrink-0">
            <div className="relative group py-2">
              <Link to="/" className="hover:text-orange-600 transition flex items-center gap-1">
                Boş sahifa ▾
              </Link>
              <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-2xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                <Link
                  to="/login"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-semibold transition"
                >
                  🏫 Öqituvçi va öquvçilar hamkorligi
                </Link>
              </div>
            </div>

            <div className="relative group py-2">
              <Link to="/about" className="hover:text-orange-600 transition flex items-center gap-1">
                Maktab haqida ▾
              </Link>
              <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-2xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                <Link
                  to="/about"
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-semibold transition"
                >
                  ℹ️ Biz haqimizda
                </Link>
                <Link
                  to="/achievements"
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-semibold transition border-t border-gray-50"
                >
                  🏆 Yutuqlar
                </Link>
                <Link
                  to="/graduates"
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-semibold transition border-t border-gray-50"
                >
                  🎓 Bitiruvçilar
                </Link>
              </div>
            </div>

            <Link to="/admission" className="hover:text-orange-600 transition">Qabul</Link>
            <Link to="/news" className="hover:text-orange-600 transition">Yangiliklar</Link>
            <Link to="/contact" className="hover:text-orange-600 transition">Boğlaniş</Link>
          </nav>
        </div>
      </header>

      {/* Asosiy Yönalişlar */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home current={current} searchQuery={searchQuery} />} />
          <Route path="/about" element={<About currentSeason={current} />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/admission" element={<Admission currentSeason={current} />} />
          <Route path="/news" element={<News currentSeason={current} />} />
          <Route path="/contact" element={<Contact currentSeason={current} />} />
          <Route path="/login" element={<Login currentSeason={current} />} />
          <Route path="/collaboration" element={<Collaboration />} />
          <Route path="/graduates" element={<Graduates currentSeason={current} />} />

          {/* Admin panel faqat yashirin /admin manzili orqali ishlaydi */}
          <Route path="/admin" element={<AdminPanel onBackToSite={() => (window.location.href = '/')} />} />
          <Route path="/admin/achievements" element={<AdminAchievements />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-[#1f1f1f] text-white pt-12 pb-8 border-t border-gray-800 z-10 relative">
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 20px',
            gap: '40px',
          }}
          className="mb-10"
        >
          <div style={{ minWidth: '280px' }}>
            <h3 className="text-xl font-bold mb-4 text-white">Zarbdor IM</h3>
            <div className="space-y-3 text-gray-300 text-sm md:text-base leading-relaxed">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  <strong className="text-white">Manzil:</strong> Jizzax viloyati, Zarbdor tumani
                </span>

                <a
                  href="https://maps.google.com/?q=Zarbdor+ixtisoslashtirilgan+maktabi+Jizzax"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-transparent hover:bg-orange-600 text-white text-xs font-bold rounded-xl border border-white/20 shadow-md transition-all duration-300 hover:scale-105"
                  title="Google xaritada köriş"
                >
                  <img
                    src="/location.png"
                    alt="Location icon"
                    className="w-5 h-5 object-contain"
                  />
                </a>
              </div>
              <p>
                <strong className="text-white">Tel:</strong> +998 (94) 344-92-07
              </p>
              <p>
                <strong className="text-white">Email:</strong> info@zarbdorim.uz
              </p>
            </div>
          </div>

          <div style={{ minWidth: '220px' }}>
            <h3 className="text-xl font-bold mb-4 text-white">Tezkor Havolalar</h3>
            <ul className="space-y-2 text-sm md:text-base list-disc list-inside">
              <li>
                <Link to="/about" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Maktab haqida
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Yutuqlar
                </Link>
              </li>
              <li>
                <Link to="/graduates" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Bitiruvçilar
                </Link>
              </li>
              <li>
                <Link to="/admission" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Qabul şartlari
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Yangiliklar
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-indigo-400 hover:text-indigo-300 hover:underline transition">
                  Boğlaniş
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-xs md:text-sm text-gray-400">
          © Zarbdor ixtisoslaştirilgan maktabi - 2026
        </div>
      </footer>
    </div>
  );
}