import React, { useState, useEffect, useContext } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs, deleteDoc, doc, getDoc } from 'firebase/firestore';
import { AppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { firebaseUser } = useContext(AppContext);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // حالة لحفظ بيانات المكتب الإضافية (مثل رقم الهاتف)
  const [userData, setUserData] = useState({ phone: '', officeName: '' });

  // 1. جلب بيانات المستخدم + عقاراته
  useEffect(() => {
    const fetchData = async () => {
      if (!firebaseUser) return;

      try {
        // أ) جلب تفاصيل المستخدم (للحصول على رقم الهاتف)
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }

        // ب) جلب عقارات هذا المستخدم فقط
        const q = query(
          collection(db, "listings"),
          where("userRef", "==", firebaseUser.uid) // 👈 الشرط المهم: عقاراتي فقط
        );
        
        const querySnapshot = await getDocs(q);
        const userListings = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setListings(userListings);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [firebaseUser]);

  // دالة الحذف
  const handleDelete = async (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا العقار؟ لا يمكن التراجع عن هذا الإجراء.")) {
      try {
        await deleteDoc(doc(db, "listings", id));
        // تحديث القائمة بعد الحذف
        setListings(listings.filter(item => item.id !== id));
        alert("تم الحذف بنجاح 🗑️");
      } catch (error) {
        alert("حدث خطأ أثناء الحذف");
      }
    }
  };

  if (!firebaseUser) return <div className="text-center py-20 pt-36">يجب تسجيل الدخول أولاً</div>;
  if (loading) return <div className="text-center py-20 pt-36 font-bold text-sky-600">جاري تحميل لوحة التحكم...</div>;

  return (
    <div className="container mx-auto px-4 py-12 pt-28 md:pt-36 animate-fade-in">
      
      {/* 1. البانر العلوي (تم إصلاح التصميم) */}
      <div className="bg-[#021526] rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden mb-12">
        {/* خلفية جمالية خفيفة */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-sky-900/50 to-transparent pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* معلومات المستخدم (اليمين) */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <span className="text-3xl">📊</span>
              <h1 className="text-3xl font-black">لوحة التحكم</h1>
            </div>
            <p className="text-gray-300 text-lg mb-1">
              أهلاً بك، <span className="text-sky-400 font-bold">{userData.officeName || firebaseUser.displayName}</span>
            </p>
            <p className="text-gray-400 text-sm font-bold dir-ltr">
              {userData.phone || firebaseUser.email} 📞
            </p>
          </div>

          {/* إحصائيات سريعة (الوسط) */}
          <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl text-center border border-white/10">
            <span className="block text-4xl font-black text-yellow-400 mb-1">{listings.length}</span>
            <span className="text-xs text-gray-300 font-bold">عقارات منشورة</span>
          </div>

          {/* زر الإضافة (اليسار) */}
          <Link 
            to="/add-listing" 
            className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-xl font-bold transition shadow-lg flex items-center gap-2"
          >
            <span>➕</span> إضافة عقار جديد
          </Link>
        </div>
      </div>

      {/* 2. عنوان القسم */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">📂</span>
        <h2 className="text-2xl font-black text-[#021526] dark:text-white">عقاراتي المنشورة</h2>
      </div>

      {/* 3. قائمة العقارات */}
      {listings.length === 0 ? (
        // حالة عدم وجود عقارات
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200 dark:border-gray-700">
          <span className="text-6xl mb-4 block">🏠</span>
          <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">لا توجد عقارات منشورة حالياً</h3>
          <p className="text-gray-500 mb-6">ابدأ بإضافة أول عقار لمكتبك الآن</p>
          <Link to="/add-listing" className="text-sky-600 font-bold hover:underline">إضافة عقار جديد ⬅️</Link>
        </div>
      ) : (
        // عرض العقارات (شبكة)
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col">
              
              {/* صورة العقار */}
              <div className="relative h-48">
                <img 
                  src={item.images && item.images.length > 0 ? item.images[0] : "https://placehold.co/600x400"} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-lg text-white ${item.type === 'sale' ? 'bg-yellow-600' : 'bg-sky-600'}`}>
                  {item.type === 'sale' ? 'بيع' : 'إيجار'}
                </div>
              </div>

              {/* التفاصيل */}
              <div className="p-5 flex-1">
                <h3 className="font-bold text-lg text-[#021526] dark:text-white mb-2 line-clamp-1">{item.title}</h3>
                <p className="text-sky-600 font-black text-xl mb-4">${Number(item.price).toLocaleString()}</p>
                
                <div className="flex justify-between text-gray-500 text-sm font-bold mb-4">
                  <span>🛏️ {item.bedrooms} غرف</span>
                  <span>🛁 {item.bathrooms} حمام</span>
                  <span>📏 {item.area} م²</span>
                </div>
              </div>

              {/* أزرار التحكم */}
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 flex gap-3 border-t border-gray-100 dark:border-gray-700">
                <Link to={`/edit-listing/${item.id}`} className="flex-1 bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 py-2 rounded-lg font-bold text-center text-sm shadow-sm hover:bg-gray-100 transition">
                  تعديل ✏️
                </Link>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg font-bold text-center text-sm hover:bg-red-200 transition"
                >
                  حذف 🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;