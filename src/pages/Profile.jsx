import React, { useState, useEffect, useContext } from 'react';
import { db, auth } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore'; // 👈 لاحظ: استبدلنا updateDoc بـ setDoc
import { updateEmail, updateProfile } from 'firebase/auth'; 
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { firebaseUser } = useContext(AppContext);
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [formData, setFormData] = useState({
    officeName: '',
    email: '',
    phone: '',
    city: 'بغداد',
    address: ''
  });

  // جلب البيانات
  useEffect(() => {
    const fetchData = async () => {
      if (!firebaseUser) return;

      try {
        const docRef = doc(db, "users", firebaseUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setFormData({
            officeName: data.officeName || firebaseUser.displayName || '',
            email: firebaseUser.email || '', 
            phone: data.phone || '',
            city: data.city || 'بغداد',
            address: data.address || ''
          });
        } else {
            // في حالة عدم وجود ملف، نملأ البيانات من المصادقة فقط
            setFormData({
                officeName: firebaseUser.displayName || '',
                email: firebaseUser.email || '',
                phone: '',
                city: 'بغداد',
                address: ''
            });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [firebaseUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMessage({ type: '', text: '' });

    try {
      if (!firebaseUser) throw new Error("يجب تسجيل الدخول أولاً");

      // 👇 الحل السحري: نستخدم setDoc مع merge: true
      // هذا سيقوم بإنشاء الملف إذا كان مفقوداً، أو تحديثه إذا كان موجوداً
      const userRef = doc(db, "users", firebaseUser.uid);
      await setDoc(userRef, {
        officeName: formData.officeName,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        email: formData.email,
        uid: firebaseUser.uid // نضمن وجود الـ ID
      }, { merge: true });

      // تحديث بيانات الدخول (Auth)
      if (formData.email !== firebaseUser.email) {
        await updateEmail(firebaseUser, formData.email);
      }
      if (formData.officeName !== firebaseUser.displayName) {
        await updateProfile(firebaseUser, { displayName: formData.officeName });
      }

      setMessage({ type: 'success', text: 'تم تحديث البيانات بنجاح! 🎉' });
      
      setTimeout(() => {
         window.location.reload(); 
      }, 1500);

    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.code === 'auth/requires-recent-login') {
        setMessage({ type: 'error', text: 'لتغيير الإيميل، يرجى تسجيل الخروج والدخول مجدداً للأمان.' });
      } else {
        setMessage({ type: 'error', text: 'حدث خطأ أثناء التحديث. حاول مرة أخرى.' });
      }
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="text-center py-20">جاري تحميل البيانات...</div>;

  return (
    <div className="container mx-auto px-4 py-12 pt-28 md:pt-36 animate-fade-in">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
        
        <h1 className="text-3xl font-black text-[#021526] dark:text-white mb-8 text-center">
          إعدادات الحساب ⚙️
        </h1>

        {message.text && (
          <div className={`p-4 rounded-xl mb-6 text-center font-bold ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">اسم المكتب العقاري</label>
            <input 
              type="text" 
              name="officeName"
              value={formData.officeName}
              onChange={handleChange}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white font-bold"
              placeholder="اسم المكتب..."
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">البريد الإلكتروني</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white font-bold ltr"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">رقم الهاتف</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white font-bold"
              placeholder="0770..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">المدينة</label>
              <select 
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white font-bold cursor-pointer"
              >
                <option value="بغداد">بغداد</option>
                <option value="البصرة">البصرة</option>
                <option value="أربيل">أربيل</option>
                <option value="النجف">النجف</option>
                <option value="نينوى">نينوى</option>
                <option value="كربلاء">كربلاء</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">العنوان التفصيلي</label>
              <input 
                type="text" 
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white font-bold"
                placeholder="المنطقة، الشارع..."
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={updating}
            className={`w-full bg-[#021526] hover:bg-sky-600 text-white font-bold py-4 rounded-xl transition shadow-lg mt-8 ${updating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {updating ? 'جاري الحفظ...' : 'حفظ التعديلات 💾'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Profile;