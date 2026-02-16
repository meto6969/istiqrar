import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // 👈 1. أضفنا Link هنا
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard'); 
    } catch (err) {
      console.error(err);
      setError('فشل الدخول! تأكد من الإيميل وكلمة المرور.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 w-full max-w-md">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#021526] dark:text-white mb-2">مرحباً بعودتك 👋</h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold text-sm">سجل دخولك لإدارة عقاراتك</p>
        </div>

        {error && <div className="bg-red-100 text-red-600 p-3 rounded-xl mb-4 text-sm font-bold text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="label">البريد الإلكتروني</label>
            <input 
              type="email" 
              required
              placeholder="name@company.com" 
              className="input-field ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="label">كلمة المرور</label>
            <input 
              type="password" 
              required
              placeholder="••••••••" 
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white font-black py-4 rounded-xl shadow-lg transition transform active:scale-95 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'جاري التحقق...' : 'تسجيل الدخول 🔓'}
          </button>
        </form>

        {/* 👇 2. هنا التعديل الذي طلبته */}
        <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              ليس لديك حساب؟{' '}
              <Link to="/signup" className="text-sky-600 font-bold cursor-pointer hover:underline transition">
                سجل مكتبك الجديد هنا
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;