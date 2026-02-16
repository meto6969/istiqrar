import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    officeName: '',
    email: '',
    password: '',
    phone: '',
    city: 'بغداد',
    address: ''
  });

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. إنشاء المستخدم في Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // 2. حفظ بيانات المكتب الإضافية في Firestore
      // نستخدم user.uid لكي يكون اسم المستند هو نفسه معرف المستخدم
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        officeName: formData.officeName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        createdAt: serverTimestamp(),
        role: 'office' // لتحديد الصلاحية مستقبلاً
      });

      alert("تم إنشاء حساب مكتبك بنجاح! 🎉");
      navigate('/dashboard');

    } catch (err) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('هذا البريد الإلكتروني مسجل مسبقاً.');
      } else if (err.code === 'auth/weak-password') {
        setError('كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل).');
      } else {
        setError('حدث خطأ أثناء التسجيل: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 w-full max-w-2xl">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#021526] dark:text-white mb-2">تسجيل مكتب عقاري جديد 🏠</h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold text-sm">انضم لمنصة استقرار وابدأ بنشر عقاراتك</p>
        </div>

        {error && <div className="bg-red-100 text-red-600 p-3 rounded-xl mb-4 text-sm font-bold text-center">{error}</div>}

        <form onSubmit={handleSignup} className="grid md:grid-cols-2 gap-6">
          
          {/* اسم المكتب */}
          <div className="col-span-2">
            <label className="label">اسم المكتب العقاري</label>
            <input 
              type="text" required placeholder="مثال: مكتب النور للعقارات" 
              className="input-field"
              value={formData.officeName}
              onChange={(e) => setFormData({...formData, officeName: e.target.value})}
            />
          </div>

          {/* الإيميل */}
          <div>
            <label className="label">البريد الإلكتروني</label>
            <input 
              type="email" required placeholder="office@example.com" 
              className="input-field ltr"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* كلمة المرور */}
          <div>
            <label className="label">كلمة المرور</label>
            <input 
              type="password" required placeholder="••••••••" 
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {/* الهاتف */}
          <div>
            <label className="label">رقم الهاتف</label>
            <input 
              type="tel" required placeholder="07700000000" 
              className="input-field ltr"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          {/* المدينة */}
          <div>
            <label className="label">المدينة</label>
            <select 
              className="input-field"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
            >
              <option value="بغداد">بغداد</option>
              <option value="البصرة">البصرة</option>
              <option value="أربيل">أربيل</option>
              <option value="النجف">النجف</option>
              <option value="الموصل">الموصل</option>
            </select>
          </div>

          {/* العنوان التفصيلي */}
          <div className="col-span-2">
            <label className="label">العنوان التفصيلي</label>
            <input 
              type="text" placeholder="مثال: المنصور - شارع 14 رمضان - قرب..." 
              className="input-field"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="col-span-2 mt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#D4AF37] hover:bg-amber-600 text-white font-black py-4 rounded-xl shadow-lg transition transform active:scale-95 text-lg disabled:opacity-50"
            >
              {loading ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب الآن 🚀'}
            </button>
          </div>

        </form>

        <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">لديك حساب بالفعل؟ <Link to="/login" className="text-sky-600 font-bold hover:underline">سجل دخولك هنا</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;