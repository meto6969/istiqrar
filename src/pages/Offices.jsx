import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Offices = () => {
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // جلب بيانات المكاتب
  useEffect(() => {
    const fetchOffices = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const officesData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setOffices(officesData);
      } catch (error) {
        console.error("Error fetching offices:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffices();
  }, []);

  // فلترة البحث
  const filteredOffices = offices.filter(office => 
    office.officeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    office.city?.includes(searchTerm)
  );

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20"> {/* أضفت pt-20 للتحميل أيضاً */}
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-600 mb-4"></div>
      <p className="text-xl font-bold text-gray-500">جاري تحميل قائمة المكاتب... 🏢</p>
    </div>
  );

  return (
    // 👇 التعديل تم هنا: أضفنا pt-28 (للموبايل) و md:pt-36 (للشاشات الكبيرة)
    <div className="container mx-auto px-4 pb-12 pt-28 md:pt-36 animate-fade-in min-h-screen">
      
      {/* رأس الصفحة */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-[#021526] dark:text-white mb-4">
          دليل المكاتب العقارية الموثوقة 🏢
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          تصفح قائمة شركائنا من المكاتب العقارية في جميع أنحاء العراق وتواصل معهم مباشرة.
        </p>
      </div>

      {/* شريط البحث */}
      <div className="max-w-xl mx-auto mb-12">
        <div className="relative">
          <input 
            type="text" 
            placeholder="ابحث باسم المكتب أو المدينة..." 
            className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full px-6 py-4 shadow-lg outline-none focus:ring-2 focus:ring-sky-500 transition text-[#021526] dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-2xl">🔍</span>
        </div>
      </div>

      {/* شبكة المكاتب */}
      {filteredOffices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredOffices.map((office) => {
            
            // تحويل الهاتف لنص ومعالجته (نفس الكود السليم السابق)
            const phoneStr = office.phone ? String(office.phone) : null;
            const cleanPhone = phoneStr ? phoneStr.replace(/^0+/, '') : '';

            return (
              <div key={office.id} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition duration-300 group relative overflow-hidden">
                
                {/* شريط علوي ملون */}
                <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-l from-sky-500 to-[#D4AF37]"></div>

                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-700 text-[#021526] dark:text-white flex items-center justify-center text-3xl font-black shadow-inner">
                    {office.officeName ? office.officeName.charAt(0).toUpperCase() : '🏢'}
                  </div>
                  <span className="bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 px-3 py-1 rounded-lg text-xs font-bold">
                    مكتب معتمد ✅
                  </span>
                </div>

                <h3 className="text-xl font-black text-[#021526] dark:text-white mb-2">
                  {office.officeName || "مكتب عقاري"}
                </h3>
                
                <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
                  <p className="flex items-center gap-2">
                    <span>📍</span> {office.city || 'العراق'} {office.address ? `- ${office.address}` : ''}
                  </p>
                  <p className="flex items-center gap-2">
                    <span>📧</span> {office.email}
                  </p>
                </div>

                {/* أزرار الاتصال */}
                <div className="grid grid-cols-2 gap-3">
                  {phoneStr ? (
                    <>
                      <a 
                        href={`tel:${phoneStr}`} 
                        className="bg-[#021526] hover:bg-gray-700 text-white py-3 rounded-xl text-center font-bold text-sm transition flex items-center justify-center gap-2"
                      >
                        <span>📞</span> اتصال
                      </a>
                      <a 
                        href={`https://wa.me/964${cleanPhone}`} 
                        target="_blank"
                        rel="noreferrer"
                        className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl text-center font-bold text-sm transition flex items-center justify-center gap-2"
                      >
                        <span>💬</span> واتساب
                      </a>
                    </>
                  ) : (
                    <span className="col-span-2 text-center text-gray-400 bg-gray-100 dark:bg-gray-700 py-3 rounded-xl font-bold">
                      لا يوجد رقم هاتف 🔕
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📂</div>
          <h3 className="text-xl font-bold text-gray-500 dark:text-gray-400">لا توجد مكاتب تطابق بحثك حالياً</h3>
        </div>
      )}
    </div>
  );
};

export default Offices;