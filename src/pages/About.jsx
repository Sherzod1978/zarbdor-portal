
About.jsx fayli kodi:
import React from 'react';
import { Link } from 'react-router-dom';

export default function About({ currentSeason }) {
  // Agar App.js dan currentSeason kelmasa, xatolik chiqmasligi uchun standart qiymat
  const current = currentSeason || {
    name: 'Kuz', 
    bgGradient: 'from-amber-100 via-orange-100 to-amber-200', 
    heroBg: 'from-amber-600 to-orange-700',
    accentColor: 'text-amber-950', 
    particles: ['🍁', '🍁', '🍁']
  };

  const management = [
    { 
      name: "Feruz Qarabayev", 
      role: "Maktab Direktori", 
      image: "/direktor.png",
      desc: "Maktab faoliyatini boşqarish va ta'lim sifatini nazorat qilish bo'yicha yuqori tajribaga ega rahbar."
    },
    { 
      name: "Şohjahon Amirov", 
      role: "Öquv işlari böyicha direktor örinbosari", 
      image: "/Amirov.png",
      desc: "Öquv jarayonini rejalashtirish va ilğor pedagogik texnologiyalarni joriy etiş."
    },
    { 
      name: "Dilfuza Bekamova", 
      role: "Ma'naviy va ma'rifiy işlar böyiça direktor örinbosari", 
      image: "/Dilfuza.jpg",
      desc: "Öquvçilar örtasida ma'naviy-axloqiy muhitni şakllantiriş va loyihalarni boşqariş."
    },
    { 
      name: "Iroda Nişonova", // 4-shaxs misoli
      role: "Maktab psixologi", 
      image: "/Iroda.jpg",
      desc: "Öquvçilarning ruhiy holatini kuzatiş, ularga psixologik yordam körsatiriş va şaxsiy rivojlanişiga kömaklaşiş.  "
    }
  ];

  const features = [
    { title: "Zamonaviy IT Laboratoriya", desc: "Sönggi rusumdagi kompyuterlar, 3D printerlar va robototexnika töplamlari.", icon: "💻" },
    { title: "Şinam va şaffof sinflar", desc: "Interaktiv doskalar hamda qulay ergonomik mebellar bilan jihozlangan.", icon: "🏫" },
    { title: "Sport va salomatlik", desc: "Yopiq va oçiq sport maydonchalari, voleybol va futbol tögaraklari.", icon: "⚽" },
    { title: "Boy Kutubxona va Media-markaz", desc: "Minglab ilmiy, badiiy va elektron kitoblar bazasi.", icon: "📚" }
  ];

  return (
    <div className={relative min-h-screen bg-gradient-to-br ${current.bgGradient} text-gray-900 transition-all duration-700 font-sans pb-20 overflow-hidden}>
      
      {/* Dinamik Fasl Effektlari */}
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {current.particles && current.particles.map((item, index) => {
          const leftPos = Math.random() * 100;
          const duration = 6 + Math.random() * 8;
          const delay = Math.random() * 5;
          const size = 0.9 + Math.random() * 0.8;

          return (
            <span
              key={index}
              className="absolute top-0 select-none animate-fall"
              style={{
                left: ${leftPos}%,
                animationDuration: ${duration}s,
                animationDelay: ${delay}s,
                fontSize: ${size}rem,
                filter: 'drop-shadow(0px 2px 3px rgba(0,0,0,0.15))',
                opacity: 0.85
              }}
            >
              {item}
            </span>
          );
        })}
      </div>

      {/* Banner */}
      <div className={py-16 px-6 text-center text-white bg-gradient-to-r ${current.heroBg} shadow-lg relative z-10}>
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-block mb-6 px-5 py-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-md text-sm font-semibold transition">
            ← Boş sahifaga qaytiş
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-4 drop-shadow-sm">
            Maktabimiz haqida
          </h1>
          <p className="text-lg md:text-xl font-medium text-blue-900 max-w-2xl mx-auto leading-relaxed">
            Zarbdor Ixtisoslaştirilgan Maktabi — iqtidorli yoşlarni kaşf etuvçi va ularni kelajak yetakçilariga aylantiruvçi maskan.
          </p>
        </div>
      </div>

      {/* Tarix va Missiya */}
      <section className="max-w-6xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-orange-600 font-extrabold text-sm uppercase tracking-wider">Bizning missiyamiz</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6">Kelajak texnologiyalari va mukammal ta'lim</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Maktabimiz öquvçilarga çuqurlaştirilgan aniq va tabiiy fanlar, zamonaviy axborot texnologiyalari hamda xorijiy tillarni mukammal örgatişga ixtisoslaşgan.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Biz har bir öquvçining şaxsiy iqtidorini yuzaga çiqariş uçun xavfsiz, zamonaviy va rağbatlantiruvçi ta'lim muhitini yaratamiz.
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
            <div className="text-6xl mb-4">🏛️</div>
            <h3 className="text-2xl font-bold mb-2">Prezident Agentligi Tizimida</h3>
            <p className="text-gray-600 text-lg">
              Ixtisoslaştirilgan ta'lim muassasalari agentligi tizimiga kiruvçi uşbu maktabda darslar xalqaro standartlar va ilğor metodikalar asosida olib boriladi.
            </p>
          </div>
        </div>
      </section>

      {/* Maktab Rahbariyati va Mutaxassislar (4 ta shaxs uchun lg:grid-cols-4) */}
      <section className="max-w-[1500px] mx-auto px-6 py-16 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">Maktab Rahbariyati va Mutaxassislar</h2>
          <p className="text-gray-600 text-lg mt-2">Tajribali va fidoyi jamoamiz bilan tanishing</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
          {management.map((person, idx) => (
            <div 
              key={idx} 
              className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 flex flex-col items-center mx-auto w-full max-w-md"
            >
              {person.image ? (
                <div className="w-36 h-36 mb-6 rounded-full overflow-hidden shrink-0">
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="text-5xl mb-6 bg-orange-100 w-36 h-36 rounded-full flex items-center justify-center shrink-0">
                  👤
                </div>
              )}

              <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
              <span className="inline-block px-3 py-1.5 bg-orange-100 text-orange-800 text-xs font-bold rounded-full mb-4">
                {person.role}
              </span>
              <p className="text-gray-600 text-sm leading-relaxed">{person.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sharoitlar */}
      <section className="bg-white/80 backdrop-blur-md py-16 border-y border-gray-200 relative z-10">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">Maktabimizda yaratilgan şaroitlar</h2>
            <p className="text-gray-600 text-lg mt-2">Zamonaviy ta'lim uçun barça imkoniyatlar bir joyda jamlangan</p>
          </div>

          <div 
            style={{ 
              flexDirection: 'row', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '24px' 
            }}
            className="flex"
          >
            {features.map((item, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-3xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 text-center flex flex-col items-center"
                style={{ flex: '1 1 250px', maxWidth: '320px' }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

shu sahifami?
Ha, aynan shu fayl — About.jsx, ya'ni Zarbdor IM portalidagi «Maktabimiz haqida» sahifasi.

Siz yuborgan kod asosida maktab pasporti bo‘limini shu sahifaga qo‘shamiz. Mavjud dizaynni buzmaymiz.

Men quyidagi o‘zgarishlarni taklif qilaman:

Banner ostiga «Maktab pasporti» bo‘limini joylashtiramiz.

Pasport ma'lumotlari chiroyli kartochkalar va statistik ko‘rsatkichlarda aks etadi.

Maktab binosi va jihozlari rasmlarini joylashtirish imkoniyati bo‘ladi.

Ma'lumotlar administrator panelidan boshqariladi.

Admin ma'lumotni o‘zgartirsa, ommaviy About.jsx sahifasida avtomatik yangilanadi.

Muhim: About.jsx faqat ma'lumotlarni ko‘rsatadi. Ma'lumot kiritish uchun alohida AdminSchoolPassport.jsx yaratamiz.

Bitta narsani aniqlashtiray: hozirgi portalda Firebase (Firestore va Authentication) hali ishlayaptimi yoki PostgreSQL/Django REST API ga o‘tishga qaror qildingizmi?

Shunga qarab mavjud loyihaga eng kam o‘zgartirish kiritadigan yechimni ishlab chiqamiz.

Veb-sahifa uchun domen nomini ro‘yxatdan o‘tkazish bo‘yicha variantlar bor.



postgreSQL/Django ham qo'shildi
Ajoyib! Demak, Zarbdor IM portalida React + Vite + Django REST API + PostgreSQL arxitekturasidan foydalanamiz.

Maktab pasportini ham shu backend orqali boshqaramiz. Mavjud About.jsx dizaynini saqlab qolamiz.

Ishlab chiqiladigan tuzilma
React — Frontend

About.jsx va AdminSchoolPassport.jsx

Django REST API

Ma'lumotlarni olish, qo‘shish, tahrirlash, o‘chirish

PostgreSQL

Maktab pasporti ma'lumotlari

1. Maktab pasporti uchun ma'lumotlar
Umumiy ma'lumotlar

Maktab tarixi

O‘quvchilar soni

Pedagoglar tarkibi

Rahbariyat

Maktab binosi va infratuzilmasi

IT va robototexnika laboratoriyalari

Moddiy-texnik baza

Ta'lim yutuqlari

Maktab faoliyatiga oid rasmlar va hujjatlar

2. Administrator imkoniyatlari
Barcha ma'lumotlarni admin panelidan boshqarish, rasmlarni yuklash, tahrirlash va saytda e'lon qilish imkoniyati bo‘ladi.

3. Endi backendni tekshirib olaylik
Bitta savol: Django backendda maktab pasporti uchun model va API endpointlar yaratib bo‘linganmi yoki hali yaratish kerakmi?

Agar hali yaratilmagan bo‘lsa, avval PostgreSQL modellarini, Django API'larini, keyin React komponentlarini ketma-ket ishlab chiqamiz. Mavjud loyihangizdagi boshqa funksiyalarga tegmaymiz.






https://senet.cloud/schools

Manage PCs, games and student logins. Usage reports for funding requests.

About.jsx fayl yangi kodini yarat
Tayyor Yangi About.jsx faylini yaratdim.

About.jsx

React komponenti • 446 qator

About.jsx faylini yuklab olish

Yangi koddagi o‘zgarishlar
Mavjud sahifaning dizayni va asosiy bo‘limlari saqlandi.

Banner ostiga «Maktab pasporti» bo‘limi qo‘shildi.

O‘quvchilar, pedagoglar, sinflar va kompyuterlar statistikasi qo‘shildi.

Maktab tarixi, missiyasi va yutuqlarini ko‘rsatish imkoniyati yaratildi.

Maktab rasmlari uchun fotogalereya qo‘shildi.

Ma'lumotlar Django REST API orqali olinadi.

API ishlamasa, foydalanuvchiga xatolik xabari ko‘rsatiladi.

Muhim: backend API manzili
Hozircha kodda quyidagi manzil ishlatilmoqda:

const SCHOOL_PASSPORT_URL =
  `${API_BASE_URL}/api/school-passport/`;

Bu endpoint Django'da hali mavjud bo'lmasa, backendda yaratish kerak. Ma'lumotlar to‘g‘ri chiqishi uchun Django serializer maydonlari ham koddagi maydonlarga mos bo‘lishi lozim.

Keyingi qadam
Eski About.jsx faylining nusxasini saqlang.

Yangi faylni src/pages/About.jsx o‘rniga joylashtiring.

Loyihani ishga tushirib tekshiring.

Keyin Django backend qismini ishlab chiqamiz: PostgreSQL modeli, serializer, API va administrator paneli. Shunda maktab pasportidagi ma'lumotlarni admin orqali kiritish mumkin bo‘ladi.


About.jsx
Code
React dashboard va sahifalar uchun UI komponentlar to‘plami foydali bo‘lishi mumkin.







        )}
      </section>

      {/* Tarix va missiya — hozircha sahifadagi mavjud matn saqlangan */}
      <section className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-orange-600 font-extrabold text-sm uppercase tracking-wider">
              Bizning missiyamiz
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6">
              Kelajak texnologiyalari va mukammal ta'lim
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Maktabimiz o'quvchilarga chuqurlashtirilgan aniq va tabiiy fanlar, zamonaviy axborot texnologiyalari hamda xorijiy tillarni mukammal o'rgatishga ixtisoslashgan.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Biz har bir o'quvchining shaxsiy iqtidorini yuzaga chiqarish uchun xavfsiz, zamonaviy va rag'batlantiruvchi ta'lim muhitini yaratamiz.
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-gray-100">
            <div className="text-6xl mb-4">🏛️</div>
            <h3 className="text-2xl font-bold mb-2">Prezident agentligi tizimida</h3>
            <p className="text-gray-600 text-lg">
              Ixtisoslashtirilgan ta'lim muassasalari agentligi tizimiga kiruvchi ushbu maktabda darslar xalqaro standartlar va ilg'or metodikalar asosida olib boriladi.
            </p>
          </div>
        </div>
      </section>

      {/* Maktab rahbariyati va mutaxassislar */}
      <section className="max-w-[1500px] mx-auto px-6 py-16 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">
            Maktab rahbariyati va mutaxassislar
          </h2>
          <p className="text-gray-600 text-lg mt-2">Tajribali va fidoyi jamoamiz bilan tanishing</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
          {management.map((person) => (
            <div
              key={person.name}
              className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-gray-100 text-center hover:shadow-2xl transition-all duration-300 flex flex-col items-center mx-auto w-full max-w-md"
            >
              {person.image ? (
                <div className="w-36 h-36 mb-6 rounded-full overflow-hidden shrink-0">
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="text-5xl mb-6 bg-orange-100 w-36 h-36 rounded-full flex items-center justify-center shrink-0">
                  👤
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
              <span className="inline-block px-3 py-1.5 bg-orange-100 text-orange-800 text-xs font-bold rounded-full mb-4">
                {person.role}
              </span>
              <p className="text-gray-600 text-sm leading-relaxed">{person.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Maktab sharoitlari */}
      <section className="bg-white/80 backdrop-blur-md py-16 border-y border-gray-200 relative z-10">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
              Maktabimizda yaratilgan sharoitlar
            </h2>
            <p className="text-gray-600 text-lg mt-2">
              Zamonaviy ta'lim uchun barcha imkoniyatlar bir joyda jamlangan
            </p>
          </div>

          <div className="flex flex-row flex-wrap justify-center gap-6">
            {features.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 text-center flex flex-col items-center"
                style={{ flex: '1 1 250px', maxWidth: '320px' }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

