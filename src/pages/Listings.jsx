import React, { useState, useEffect, useContext } from 'react';
import { db } from '../firebase';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext'; // 👈 مهم للمفضلة

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); 
  const [filterCity, setFilterCity] = useState('all');
  
  // 1. جلب المفضلة والدالة من الكونتكست
  const { favorites, toggleFavorite } = useContext(AppContext);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setListings(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching listings:", error);
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          listing.officeName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || listing.type === filterType;
    const matchesCity = filterCity === 'all' || listing.city === filterCity;
    
    return matchesSearch && matchesType && matchesCity;
  });

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-600 mb-4"></div>
      <p className="text-xl font-bold text-gray-500">جاري تحميل العقارات... 🏘️</p>
    </div>
  );

  return (
    // 👇 التعديل هنا: أضفنا pt-28 و md:pt-36 لننزّل المحتوى أسفل النافبار
    <div className="container mx-auto px-4 pb-12 pt-28 md:pt-36 animate-fade-in min-h-screen">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-[#021526] dark:text-white mb-4">
          اكتشف منزلك الجديد 🔑
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          تصفح أحدث العقارات المعروضة للبيع أو الإيجار من أفضل المكاتب العقارية الموثوقة في العراق.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 mb-12 transform -translate-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-gray-500 mb-2 block mr-1">ابحث عن عقار أو مكتب...</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="مثال: فيلا في الجادرية..." 
                className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:border-sky-500 rounded-xl px-5 py-3 pr-10 outline-none transition shadow-sm text-[#021526] dark:text-white font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 mb-2 block mr-1">نوع العرض</label>
            <select 
              className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:border-sky-500 rounded-xl px-5 py-3 outline-none transition shadow-sm cursor-pointer text-[#021526] dark:text-white font-bold"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">الكل (بيع وإيجار)</option>
              <option value="sale">بيع فقط 🏷️</option>
              <option value="rent">إيجار فقط 🔑</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 mb-2 block mr-1">المدينة</label>
            <select 
              className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:border-sky-500 rounded-xl px-5 py-3 outline-none transition shadow-sm cursor-pointer text-[#021526] dark:text-white font-bold"
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
            >
              <option value="all">كل المدن</option>
              <option value="بغداد">بغداد</option>
              <option value="البصرة">البصرة</option>
              <option value="أربيل">أربيل</option>
              <option value="النجف">النجف</option>
            </select>
          </div>

        </div>
      </div>

      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100 dark:border-gray-700 group flex flex-col h-full relative">
              
              <div className="relative h-64 overflow-hidden bg-gray-200 dark:bg-gray-900">
                <img 
                  src={item.images && item.images.length > 0 ? item.images[0] : (item.image ? item.image : "https://placehold.co/600x400?text=No+Image")} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                
                {/* زر المفضلة (باستخدام الكونتكست) */}
                <button 
                  onClick={(e) => toggleFavorite(e, item.id)}
                  className="absolute top-4 left-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white shadow-md transition transform hover:scale-110"
                  title="إضافة للمفضلة"
                >
                  {favorites.includes(item.id) ? (
                    <span className="text-xl">❤️</span>
                  ) : (
                    <span className="text-xl opacity-50 hover:opacity-100">🤍</span>
                  )}
                </button>

                <div className={`absolute top-4 right-4 text-white text-xs font-black px-4 py-2 rounded-xl shadow-lg z-10 ${item.type === 'sale' ? 'bg-[#D4AF37]' : 'bg-sky-600'}`}>
                  {item.type === 'sale' ? 'للبيع 🏷️' : 'للإيجار 🔑'}
                </div>

                {item.officeName && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                     <p className="text-white text-xs font-bold flex items-center gap-2">
                       🏢 بواسطة: {item.officeName}
                     </p>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-black text-xl text-[#021526] dark:text-white line-clamp-1" title={item.title}>{item.title}</h3>
                  </div>
                  <p className="text-2xl font-black text-sky-600">
                    ${Number(item.price).toLocaleString()}
                  </p>
                  <p className="text-gray-400 text-xs mt-1 font-bold flex items-center gap-1">
                    📍 {item.city}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-100 dark:border-gray-700 mb-4 text-center">
                  <div className="text-center">
                    <span className="block text-gray-400 text-xs">غرف</span>
                    <span className="font-bold text-[#021526] dark:text-white">🛏️ {item.bedrooms}</span>
                  </div>
                  <div className="text-center border-r border-l border-gray-100 dark:border-gray-700">
                    <span className="block text-gray-400 text-xs">حمامات</span>
                    <span className="font-bold text-[#021526] dark:text-white">🛁 {item.bathrooms}</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-gray-400 text-xs">مساحة</span>
                    <span className="font-bold text-[#021526] dark:text-white">📏 {item.area} م²</span>
                  </div>
                </div>

                <Link 
                  to={`/listings/${item.id}`} 
                  className="mt-auto w-full bg-[#021526] hover:bg-sky-600 text-white text-center py-4 rounded-xl font-bold transition duration-300 shadow-lg flex items-center justify-center gap-2 group-hover:gap-3"
                >
                  عرض التفاصيل <span>←</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
          <div className="text-6xl mb-4 opacity-50">🏠🚫</div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">لا توجد عقارات مطابقة</h3>
          <p className="text-gray-500 mt-2">جرب تغيير كلمات البحث أو إزالة الفلاتر</p>
          <button 
            onClick={() => {setSearchTerm(''); setFilterType('all'); setFilterCity('all');}}
            className="mt-6 text-sky-600 font-bold hover:underline"
          >
            عرض كل العقارات
          </button>
        </div>
      )}
    </div>
  );
};

export default Listings;