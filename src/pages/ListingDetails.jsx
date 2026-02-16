import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { db, storage } from '../firebase';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { AppContext } from '../context/AppContext';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { firebaseUser } = useContext(AppContext);

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0); // للتحكم في الصورة المعروضة

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const docRef = doc(db, "listings", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setListing({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such listing!");
        }
      } catch (error) {
        console.error("Error fetching listing:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  // دالة حذف العقار (تظهر فقط للمالك)
  const handleDelete = async () => {
    if (window.confirm("هل أنت متأكد من حذف هذا العقار نهائياً؟")) {
      try {
        await deleteDoc(doc(db, "listings", id));
        alert("تم الحذف بنجاح");
        navigate('/listings');
      } catch (error) {
        alert("حدث خطأ أثناء الحذف");
      }
    }
  };

  if (loading) return <div className="text-center py-20 font-bold text-sky-600 pt-32">جاري تحميل التفاصيل...</div>;
  if (!listing) return <div className="text-center py-20 pt-32 font-bold">العقار غير موجود 🤷‍♂️</div>;

  // معالجة رقم الهاتف للواتساب
  const phoneStr = listing.phone ? String(listing.phone) : ''; 
  // إذا لم يكن هناك رقم هاتف في العقار، نستخدم رقم افتراضي أو نتركها فارغة
  const cleanPhone = phoneStr.replace(/^0+/, ''); 

  return (
    <div className="container mx-auto px-4 py-12 pt-28 md:pt-36 animate-fade-in">
      
      {/* 1. قسم الصور (معرض الصور) */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden mb-8 border border-gray-100 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 h-[500px] md:h-[600px]">
          
          {/* الصورة الرئيسية الكبيرة */}
          <div className="md:col-span-2 relative h-full bg-gray-200 dark:bg-gray-900">
            <img 
              src={listing.images && listing.images[activeImage] ? listing.images[activeImage] : "https://placehold.co/800x600?text=No+Image"} 
              alt={listing.title} 
              className="w-full h-full object-cover"
            />
            <div className={`absolute top-6 right-6 text-white px-6 py-2 rounded-xl text-lg font-black shadow-lg ${listing.type === 'sale' ? 'bg-[#D4AF37]' : 'bg-sky-600'}`}>
              {listing.type === 'sale' ? 'للبيع' : 'للإيجار'}
            </div>
          </div>

          {/* قائمة الصور الجانبية */}
          <div className="hidden md:flex flex-col bg-gray-50 dark:bg-gray-800 h-full overflow-y-auto p-4 gap-4">
            <h3 className="font-bold text-gray-500 mb-2">معرض الصور ({listing.images?.length || 0})</h3>
            {listing.images && listing.images.map((img, index) => (
              <img 
                key={index}
                src={img}
                alt={`preview-${index}`}
                onClick={() => setActiveImage(index)}
                className={`w-full h-32 object-cover rounded-xl cursor-pointer transition border-4 ${activeImage === index ? 'border-sky-500 shadow-md transform scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. التفاصيل الرئيسية (اليمين) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* العنوان والسعر */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div>
                <span className="bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 px-3 py-1 rounded-lg text-sm font-bold mb-3 inline-block">
                  {listing.category || 'عقار'} 🏠
                </span>
                <h1 className="text-3xl md:text-4xl font-black text-[#021526] dark:text-white leading-tight">
                  {listing.title}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg flex items-center gap-2 font-bold">
                  📍 {listing.city} {listing.address ? ` - ${listing.address}` : ''}
                </p>
              </div>
              <div className="text-left">
                <p className="text-3xl md:text-4xl font-black text-sky-600">
                  ${Number(listing.price).toLocaleString()}
                </p>
                {listing.type === 'rent' && <span className="text-gray-400 text-sm font-bold">/ شهرياً</span>}
              </div>
            </div>

            {/* شريط المواصفات */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 dark:border-gray-700 pt-6 mt-6">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                <span className="block text-2xl mb-1">🛏️</span>
                <span className="font-black text-lg text-[#021526] dark:text-white">{listing.bedrooms}</span>
                <span className="block text-gray-500 text-xs font-bold">غرف نوم</span>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                <span className="block text-2xl mb-1">🛁</span>
                <span className="font-black text-lg text-[#021526] dark:text-white">{listing.bathrooms}</span>
                <span className="block text-gray-500 text-xs font-bold">حمامات</span>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                <span className="block text-2xl mb-1">📏</span>
                <span className="font-black text-lg text-[#021526] dark:text-white">{listing.area} م²</span>
                <span className="block text-gray-500 text-xs font-bold">المساحة</span>
              </div>
            </div>
          </div>

          {/* الوصف */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-black text-[#021526] dark:text-white mb-4 border-b border-gray-100 dark:border-gray-700 pb-4">
              تفاصيل العقار 📝
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-loose text-lg whitespace-pre-line">
              {listing.description || "لا يوجد وصف إضافي."}
            </p>
          </div>

          {/* الخريطة */}
          {listing.location && (
            <div className="bg-white dark:bg-gray-800 p-2 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="h-80 w-full rounded-2xl overflow-hidden z-0 relative">
                <MapContainer 
                  center={[listing.location.lat, listing.location.lng]} 
                  zoom={14} 
                  scrollWheelZoom={false} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[listing.location.lat, listing.location.lng]}>
                    <Popup>{listing.title}</Popup>
                  </Marker>
                </MapContainer>
              </div>
              <p className="text-center text-gray-500 text-sm font-bold py-2">موقع العقار على الخريطة 🗺️</p>
            </div>
          )}
        </div>

        {/* 3. الشريط الجانبي (معلومات المكتب + تواصل) */}
        <div className="lg:col-span-1 space-y-6">
          
          <div className="bg-[#021526] text-white p-8 rounded-3xl shadow-xl sticky top-32">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-3xl">
                🏢
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold mb-1">المكتب المعلن</p>
                <h3 className="text-xl font-black">{listing.officeName || "مكتب عقاري"}</h3>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {phoneStr ? (
                <>
                  <a href={`tel:${phoneStr}`} className="block w-full bg-white text-[#021526] hover:bg-sky-50 py-4 rounded-xl font-bold text-center transition shadow-lg">
                    📞 اتصال مباشر
                  </a>
                  <a href={`https://wa.me/964${cleanPhone}`} target="_blank" rel="noreferrer" className="block w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-center transition shadow-lg">
                    💬 مراسلة واتساب
                  </a>
                </>
              ) : (
                <div className="text-center p-4 bg-white/10 rounded-xl font-bold text-gray-300">
                  رقم الهاتف غير متوفر 🔕
                </div>
              )}
            </div>

            <div className="text-center text-gray-400 text-xs border-t border-white/10 pt-4">
              <p>يرجى ذكر أنك وجدت الإعلان على منصة "استقرار" عند الاتصال.</p>
            </div>
          </div>

          {/* لوحة تحكم المالك (تظهر فقط لصاحب العقار) */}
          {firebaseUser && listing.userRef === firebaseUser.uid && (
            <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-3xl border border-red-100 dark:border-red-900/30">
              <h3 className="font-bold text-red-600 dark:text-red-400 mb-4 text-center">⚙️ إدارة العقار</h3>
              <div className="flex gap-3">
                <Link to={`/edit-listing/${listing.id}`} className="flex-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-bold text-center shadow-sm hover:shadow-md transition">
                  تعديل ✏️
                </Link>
                <button onClick={handleDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold text-center shadow-sm transition">
                  حذف 🗑️
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default ListingDetails;