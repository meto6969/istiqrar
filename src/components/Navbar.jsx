import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  // 1. استيراد handleLogout من الكونتكست
  const { isDark, setIsDark, user, favorites, handleLogout } = useContext(AppContext);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // دالة مساعدة لتسجيل الخروج وإغلاق القائمة
  const onLogoutClick = () => {
    handleLogout();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[1000] glass-effect h-16 md:h-20 flex items-center transition-all duration-300">
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* 1. اللوجو (أقصى اليمين) */}
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <img src="/assets/logo.png" alt="Logo" className="h-10 md:h-12 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="font-black text-xl md:text-2xl logo-text tracking-wide uppercase">ISTIQRAR</span>
            <span className="text-[11px] font-bold text-gray-500 tracking-wider">استقرار</span>
          </div>
        </Link>

        {/* 2. الروابط (في المنتصف تماماً للشاشات الكبيرة) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold absolute left-1/2 transform -translate-x-1/2">
          <Link to="/" className="nav-link text-base">الرئيسية</Link>
          <Link to="/listings" className="nav-link text-base">تصفح العقارات</Link>
          <Link to="/offices" className="nav-link text-base">المكاتب العقارية</Link>
          <Link to="/about" className="nav-link text-base">من نحن</Link>
        </nav>

        {/* 3. الأيقونات والبروفايل (أقصى اليسار) */}
        <div className="flex items-center gap-4">
            
          {/* المفضلة */}
          <Link to="/favorites" className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition group">
            <span className="text-xl group-hover:scale-110 block transition">❤️</span>
            {favorites && favorites.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm animate-bounce">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* الوضع الليلي */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
          >
            <span className="text-lg">{isDark ? '☀️' : '🌗'}</span>
          </button>

          {/* البروفايل */}
          {!user ? (
            <Link to="/login" className="btn-sky hidden md:block">👤 دخول</Link>
          ) : (
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-10 h-10 rounded-full bg-sky-900 text-white flex items-center justify-center font-black border-2 border-white shadow-md"
              >
                {/* الحرف الأول من اسم المكتب */}
                {user.charAt(0).toUpperCase()}
              </button>
              
              {/* القائمة المنسدلة للبروفايل */}
              {/* القائمة المنسدلة للبروفايل */}
{dropdownOpen && (
  <div className="absolute top-14 left-0 w-48 glass-effect rounded-2xl shadow-2xl p-2 animate-fade-in text-right z-50">
    
    <Link 
      to="/dashboard" 
      className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl font-bold text-sm text-gray-700 dark:text-white"
      onClick={() => setDropdownOpen(false)}
    >
      <span>📊</span> لوحة التحكم
    </Link>

    {/* 👇 هذا هو الرابط الجديد */}
    <Link 
      to="/profile" 
      className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl font-bold text-sm text-gray-700 dark:text-white"
      onClick={() => setDropdownOpen(false)}
    >
      <span>⚙️</span> إعدادات الحساب
    </Link>
    
    <button 
      onClick={onLogoutClick}
      className="w-full flex items-center gap-3 p-3 text-red-600 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl text-sm transition"
    >
      <span>🚪</span> تسجيل خروج
    </button>
  </div>
)}
            </div>
          )}

          {/* زر الموبايل */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* --- قائمة الموبايل --- */}
      {mobileMenuOpen && (
        <div className="absolute top-16 right-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-xl flex flex-col p-6 gap-4 md:hidden animate-fade-in z-40">
          <Link to="/" className="text-center font-bold py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition" onClick={() => setMobileMenuOpen(false)}>
            الرئيسية
          </Link>
          <Link to="/listings" className="text-center font-bold py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition" onClick={() => setMobileMenuOpen(false)}>
            تصفح العقارات
          </Link>
          <Link to="/offices" className="text-center font-bold py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition" onClick={() => setMobileMenuOpen(false)}>
            المكاتب العقارية
          </Link>
          <Link to="/about" className="text-center font-bold py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition" onClick={() => setMobileMenuOpen(false)}>
            من نحن
          </Link>
          
          {user ? (
             <button onClick={onLogoutClick} className="btn-sky bg-red-500 hover:bg-red-600 w-full justify-center">
               🚪 تسجيل خروج
             </button>
          ) : (
             <Link to="/login" className="btn-sky w-full justify-center" onClick={() => setMobileMenuOpen(false)}>
               👤 تسجيل الدخول
             </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;