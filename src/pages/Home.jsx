import React from 'react';
import { Link } from 'react-router-dom';
import Features from '../components/Features'; // تأكد من المسار الصحيح للمكون

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section - الكود الذي قدمته */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-white dark:bg-[#021526]">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent to-sky-50 dark:to-sky-900/10 -z-10 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-right">
            <div className="inline-block bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 px-4 py-1.5 rounded-full text-sm font-bold border border-sky-200 dark:border-sky-800">
              ✨ المنصة العقارية رقم #1 في العراق
            </div>
            
            <h1 className="font-black text-5xl sm:text-6xl lg:text-7xl leading-tight text-[#021526] dark:text-white">
              استقرارك المستقبلي <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-600">يبدأ من هنا.</span>
            </h1>
            
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed">
              نجمع لك أرقى العقارات من المكاتب الموثوقة في مكان واحد. بوابتك الآمنة نحو الاستقرار والاستثمار الناجح.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4 justify-start">
              <Link to="/listings" className="bg-[#D4AF37] hover:bg-amber-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-xl shadow-yellow-500/20 hover:scale-105 transition transform">
                ابحث عن عقار 🔍
              </Link>
              <Link to="/login" className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-bold text-lg px-8 py-4 rounded-xl border border-gray-200 dark:border-gray-600 shadow-md transition">
                سجل مكتبك العقاري
              </Link>
            </div>

            <div className="flex gap-10 pt-8 border-t border-gray-100 dark:border-gray-800 justify-start">
                <div>
                    <span className="block font-black text-3xl text-[#021526] dark:text-white">+1,200</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-bold">عقار متاح</span>
                </div>
                <div>
                    <span className="block font-black text-3xl text-[#021526] dark:text-white">+500</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-bold">عملية ناجحة</span>
                </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37] to-sky-500 rounded-3xl opacity-20 blur-3xl group-hover:opacity-30 transition duration-1000"></div>
            <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop" 
                className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover border-4 border-white dark:border-gray-800 transform rotate-2 group-hover:rotate-0 transition duration-700" 
                alt="Modern Building"
            />
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-4 animate-bounce">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full text-green-600 dark:text-green-400 text-2xl">🏠</div>
                <div className="text-right">
                    <div className="text-xs text-gray-400 font-bold">تم البيع للتو</div>
                    <div className="font-bold text-gray-800 dark:text-white">فيلا في الجادرية</div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم الميزات (Features Section) */}
      <Features />

      {/* قسم الدعوة للانضمام (Call to Action) */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-[#021526] rounded-[3rem] p-10 md:p-16 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37] opacity-20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">هل تمتلك مكتباً عقارياً؟</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-xl leading-relaxed">انضم إلى شبكة استقرار اليوم واعرض عقاراتك أمام آلاف الباحثين الجادين. نوفر لك لوحة تحكم متكاملة لإدارة أعمالك.</p>
            <Link to="/login" className="inline-block bg-[#D4AF37] text-[#021526] font-black text-xl px-10 py-4 rounded-2xl hover:bg-white hover:text-[#021526] hover:scale-105 transition duration-300 shadow-xl">سجل مكتبك مجاناً</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;