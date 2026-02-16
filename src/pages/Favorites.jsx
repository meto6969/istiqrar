import React, { useState, useEffect, useContext } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext'; // نحتاج الكونتكست لتحديث العداد

const Favorites = () => {
  const [favListings, setFavListings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // نستخدم دالة toggleFavorite من الكونتكست لإزالة العناصر المحذوفة
  const { toggleFavorite } = useContext(AppContext);

  useEffect(() => {
    const fetchFavorites = async () => {
      const savedFavIds = JSON.parse(localStorage.getItem('favorites')) || [];

      if (savedFavIds.length === 0) {
        setFavListings([]);
        setLoading(false);
        return;
      }

      try {
        const tempList = [];
        const validIds = [];

        for (const id of savedFavIds) {
          const docRef = doc(db, "listings", id);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            // العقار موجود فعلياً في قاعدة البيانات
            tempList.push({ id: docSnap.id, ...docSnap.data() });
            validIds.push(id);
          } else {
            // ⚠️ العقار محذوف من الداتابيس ولكنه موجود في المفضلة
            // سنقوم بتجاهله هنا، وسيتم تحديث الذاكرة
            console.log(`Listing ${id} no longer exists. Cleaning up...`);
          }
        }

        setFavListings(tempList);

        // إذا كان هناك اختلاف بين المحفوظ والموجود، نحدث الذاكرة فوراً
        if (validIds.length !== savedFavIds.length) {
          localStorage.setItem('favorites', JSON.stringify(validIds));
          // نقوم بعمل تحديث للصفحة لكي يتعدل الرقم في النافبار
          window.dispatchEvent(new Event("storage"));
          window.location.reload(); // تحديث سريع لتصحيح الرقم (1)
        }

      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // دالة الحذف اليدوي
  const handleRemove = (id) => {
    const newList = favListings.filter(item => item.id !== id);
    setFavListings(newList);
    // نستخدم دالة الكونتكست لتحديث الرقم فوراً
    toggleFavorite(null, id); 
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-500 mb-4"></div>
      <p className="text-xl font-bold text-gray-500">جاري تحميل مفضلتك... ❤️</p>
    </div>
  );

  return (
    // 👇 تم إصلاح مشكلة الاختفاء بإضافة pt-28 md:pt-36
    <div className="container mx-auto px-4 pb-12 pt-28 md:pt-36 animate-fade-in min-h-screen">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-[#021526] dark:text-white mb-2">
          العقارات المفضلة ❤️
        </h1>
        <p className="text-gray-500">قائمة العقارات التي قمت بحفظها للرجوع إليها لاحقاً</p>
      </div>

      {favListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favListings.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100 dark:border-gray-700 relative flex flex-col h-full group">
              
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img 
                  src={item.images && item.images.length > 0 ? item.images[0] : (item.image ? item.image : "https://placehold.co/600x400?text=No+Image")} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                
                <button 
                  onClick={() => handleRemove(item.id)}
                  className="absolute top-4 left-4 bg-white text-red-500 p-2 rounded-full shadow-md hover:bg-red-50 transition z-20"
                  title="إزالة من المفضلة"
                >
                  ❌
                </button>

                <div className={`absolute top-4 right-4 text-white text-xs font-black px-4 py-2 rounded-xl shadow-lg z-10 ${item.type === 'sale' ? 'bg-[#D4AF37]' : 'bg-sky-600'}`}>
                  {item.type === 'sale' ? 'للبيع' : 'للإيجار'}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-black text-xl text-[#021526] dark:text-white mb-2 line-clamp-1">{item.title}</h3>
                <p className="text-2xl font-black text-sky-600 mb-2">${Number(item.price).toLocaleString()}</p>
                <p className="text-gray-500 text-sm mb-4">📍 {item.city}</p>

                <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-100 dark:border-gray-700 mb-4 text-center">
                   <span className="text-xs font-bold text-gray-600 dark:text-gray-300">🛏️ {item.bedrooms}</span>
                   <span className="text-xs font-bold text-gray-600 dark:text-gray-300">🛁 {item.bathrooms}</span>
                   <span className="text-xs font-bold text-gray-600 dark:text-gray-300">📏 {item.area} م²</span>
                </div>

                <Link 
                  to={`/listings/${item.id}`} 
                  className="mt-auto w-full bg-[#021526] hover:bg-sky-600 text-white text-center py-3 rounded-xl font-bold transition shadow-lg"
                >
                  التفاصيل
                </Link>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
          <div className="text-6xl mb-4 grayscale opacity-50">💔</div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">قائمة المفضلة فارغة</h3>
          <p className="text-gray-500 mt-2">لم تقم بإضافة أي عقار للمفضلة بعد.</p>
          <Link to="/listings" className="mt-6 bg-sky-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-sky-700 transition">
            تصفح العقارات الآن
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;