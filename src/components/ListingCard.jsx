import React, { useContext } from 'react'; // استيراد useContext
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext'; // استيراد الـ Context

const ListingCard = ({ item }) => {
  const { favorites, toggleFavorite } = useContext(AppContext); // جلب الدوال
  const isFav = favorites.includes(item.id); // هل هذا العقار مفضل؟

  const formatPrice = (price) => {
    return Number(price).toLocaleString('ar-IQ') + ' د.ع';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 group hover:-translate-y-2 transition duration-300 relative">
      
      {/* --- زر المفضلة الجديد --- */}
      <button 
        onClick={(e) => {
          e.preventDefault(); // لمنع فتح صفحة التفاصيل عند الضغط على القلب
          toggleFavorite(item.id);
        }}
        className="absolute top-4 left-4 z-10 p-2.5 rounded-xl bg-white/90 dark:bg-black/60 backdrop-blur-sm shadow-md hover:scale-110 transition group/heart"
      >
        <span className={`text-xl leading-none block ${isFav ? 'scale-110' : 'grayscale opacity-70 group-hover/heart:grayscale-0 group-hover/heart:opacity-100'}`}>
          {isFav ? '❤️' : '🤍'}
        </span>
      </button>
      {/* ------------------------- */}

      {/* باقي الكود كما هو تماماً ... صورة وتفاصيل العقار */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={item.coverImage || 'https://via.placeholder.com/400x300'} 
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          onError={(e) => e.target.src = 'https://via.placeholder.com/400x300'} 
        />
        <span className={`absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-black shadow-md ${
          item.status === 'Sale' ? 'bg-green-500 text-white' : 'bg-sky-500 text-white'
        }`}>
          {item.status === 'Sale' ? 'للبيع' : 'للإيجار'}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-black text-lg mb-2 truncate text-[#021526] dark:text-white">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1">
          📍 {item.city}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
          <span className="font-black text-sky-600 text-lg">
            {formatPrice(item.price)}
          </span>
          <Link 
            to={`/listings/${item.id}`} 
            className="text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-4 py-2 rounded-xl hover:bg-sky-600 hover:text-white transition"
          >
            التفاصيل
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;