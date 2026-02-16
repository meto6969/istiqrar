import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        
        {/* الشبكة العلوية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* 1. الشعار والوصف + أيقونات التواصل */}
          <div>
            {/* 🆕 قسم اللوغو (تم وضع المسار الصحيح) */}
            <div className="flex items-center gap-3 mb-5">
                <img 
                  src="/assets/logo.png" 
                  alt="شعار استقرار" 
                  className="w-16 h-16 object-contain"
                />
                <div>
                  <h2 className="text-2xl font-black text-[#021526] dark:text-white leading-none">ISTIQRAR</h2>
                  <span className="text-sm font-bold text-sky-600 block mt-1">منصة استقرار العقارية</span>
                </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              منصة "استقرار" هي وجهتك الأولى للبحث عن العقارات في العراق. ندار إلكترونياً بالكامل لضمان السرعة والكفاءة.
            </p>
            
            {/* أيقونات التواصل الاجتماعي */}
            <div className="flex gap-4">
              {/* Facebook */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>

              {/* Instagram */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-600 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>

              {/* TikTok */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-black hover:text-white transition-all shadow-sm">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
            </div>
          </div>

          {/* 2. روابط سريعة */}
          <div>
            <h3 className="text-lg font-bold text-[#021526] dark:text-white mb-6">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-500 hover:text-sky-600 transition">الرئيسية</Link></li>
              <li><Link to="/listings" className="text-gray-500 hover:text-sky-600 transition">تصفح العقارات</Link></li>
              <li><Link to="/offices" className="text-gray-500 hover:text-sky-600 transition">المكاتب العقارية</Link></li>
              <li><Link to="/about" className="text-gray-500 hover:text-sky-600 transition">من نحن</Link></li>
            </ul>
          </div>

          {/* 3. العقارات */}
          <div>
            <h3 className="text-lg font-bold text-[#021526] dark:text-white mb-6">العقارات</h3>
            <ul className="space-y-4">
              <li><Link to="/listings?type=sale" className="text-gray-500 hover:text-sky-600 transition">عقارات للبيع</Link></li>
              <li><Link to="/listings?type=rent" className="text-gray-500 hover:text-sky-600 transition">عقارات للإيجار</Link></li>
              <li><Link to="/add-listing" className="text-gray-500 hover:text-sky-600 transition">أضف عقارك مجاناً</Link></li>
            </ul>
          </div>

          {/* 4. تواصل معنا */}
          <div>
            <h3 className="text-lg font-bold text-[#021526] dark:text-white mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              
              {/* رقم الهاتف */}
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-sky-50 dark:bg-sky-900/30 flex items-center justify-center text-sky-600">📞</span>
                <span className="text-gray-500 dir-ltr font-bold text-lg">07734867115</span>
              </li>

              {/* البريد الإلكتروني */}
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-sky-50 dark:bg-sky-900/30 flex items-center justify-center text-sky-600">✉️</span>
                <span className="text-gray-500">info@istiqrar.iq</span>
              </li>
              
              {/* ملاحظة الإدارة الإلكترونية */}
              <li className="flex items-start gap-3 mt-4 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700">
                <span className="text-xl">🌐</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-bold">
                  يتم إدارة المنصة إلكترونياً بالكامل لخدمتكم على مدار الساعة.
                </p>
              </li>

            </ul>
          </div>

        </div>

        {/* الحقوق */}
        <div className="border-t border-gray-100 dark:border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} جميع الحقوق محفوظة لمنصة استقرار.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;