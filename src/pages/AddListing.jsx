import React, { useState, useEffect, useContext } from 'react';
import { db } from '../firebase'; 
import { collection, addDoc, serverTimestamp, doc, getDoc } from 'firebase/firestore';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';

const AddListing = () => {
  const { firebaseUser } = useContext(AppContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]); 
  
  // حالة لحفظ بيانات المكتب التي جلبناها (للعرض فقط)
  const [officeData, setOfficeData] = useState({ name: '', phone: '' });

  const [position, setPosition] = useState([33.3128, 44.3615]);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    type: 'sale',
    category: 'بيت',
    city: 'بغداد',
    address: '',
    area: '',
    bedrooms: '',
    bathrooms: '',
    description: '',
  });

  // 👇 1. جلب بيانات المكتب (الاسم ورقم الهاتف) تلقائياً عند فتح الصفحة
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userSnap = await getDoc(userDocRef);
          
          if (userSnap.exists()) {
            const data = userSnap.data();
            setOfficeData({
              name: data.officeName || firebaseUser.displayName,
              phone: data.phone || '' // جلب رقم الهاتف
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      }
    };
    fetchUserProfile();
  }, [firebaseUser]);

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return position === null ? null : <Marker position={position}></Marker>;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => {
        resolve(fileReader.result);
      };
      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleImageChange = async (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const newImages = [];
      for (const file of filesArray) {
        const base64 = await convertToBase64(file);
        newImages.push(base64);
      }
      setImages([...images, ...newImages]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!firebaseUser) throw new Error("يجب تسجيل الدخول لإضافة عقار");

      // التحقق من وجود رقم هاتف في الملف الشخصي
      if (!officeData.phone) {
        alert("تنبيه: لا يوجد رقم هاتف في ملفك الشخصي! يرجى تحديث بيانات الحساب أولاً.");
        navigate('/profile'); // توجيه لصفحة الملف الشخصي
        return;
      }

      await addDoc(collection(db, "listings"), {
        ...formData,
        price: Number(formData.price),
        area: Number(formData.area),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        // 👇 هنا نستخدم البيانات التلقائية
        phone: officeData.phone, 
        officeName: officeData.name,
        userRef: firebaseUser.uid,
        location: { lat: position[0], lng: position[1] },
        images: images, 
        createdAt: serverTimestamp(),
      });

      alert("تمت الإضافة بنجاح! 🥳");
      navigate('/listings');

    } catch (error) {
      console.error("Error adding listing:", error);
      alert("حدث خطأ: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 pt-28 md:pt-36 animate-fade-in">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
        
        <h1 className="text-3xl font-black text-[#021526] dark:text-white mb-2 flex items-center gap-2">
          إضافة عقار جديد ➕
        </h1>
        <div className="h-1 w-20 bg-sky-600 rounded-full mb-8"></div>

        {/* عرض معلومات النشر التلقائية */}
        {firebaseUser && (
          <div className="mb-8 bg-sky-50 dark:bg-sky-900/20 p-4 rounded-2xl border border-sky-100 dark:border-sky-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-sky-600 text-white rounded-full flex items-center justify-center text-xl">🏢</div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">سيتم النشر باسم المكتب:</p>
                <p className="text-lg font-black text-[#021526] dark:text-white">{officeData.name || 'جاري التحميل...'}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-sm">
              <span className="text-lg">📞</span>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">رقم التواصل المعتمد:</p>
                <p className="text-md font-black text-sky-600 dir-ltr">{officeData.phone || 'يرجى تحديث الملف الشخصي'}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">عنوان الإعلان</label>
            <input type="text" name="title" required className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" placeholder="مثال: فيلا فاخرة..." value={formData.title} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">السعر ($)</label>
              <input type="number" name="price" required className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold ltr" placeholder="250000" value={formData.price} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">نوع العرض</label>
              <select name="type" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.type} onChange={handleChange}>
                <option value="sale">بيع 🏷️</option>
                <option value="rent">إيجار 🔑</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">نوع العقار</label>
              <select name="category" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.category} onChange={handleChange}>
                <option value="بيت">بيت 🏠</option>
                <option value="شقة">شقة 🏢</option>
                <option value="فيلا">فيلا 🏡</option>
                <option value="محل">محل تجاري 🏪</option>
                <option value="قطعة أرض">قطعة أرض 🌍</option>
                <option value="عمارة">عمارة كاملة 🏙️</option>
                <option value="مزرعة">مزرعة 🌴</option>
                <option value="مخزن">مخزن / مستودع 📦</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">المدينة</label>
              <select name="city" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.city} onChange={handleChange}>
                <option value="بغداد">بغداد</option>
                <option value="البصرة">البصرة</option>
                <option value="أربيل">أربيل</option>
                <option value="النجف">النجف</option>
                <option value="نينوى">نينوى</option>
                <option value="كربلاء">كربلاء</option>
                <option value="بابل">بابل</option>
                <option value="الأنبار">الأنبار</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">العنوان بالتفصيل</label>
                <input type="text" name="address" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" placeholder="المنصور، شارع 14 رمضان..." value={formData.address} onChange={handleChange} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
                 <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2 text-sm">المساحة (م²)</label>
                 <input type="number" name="area" required className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.area} onChange={handleChange} />
            </div>
            <div>
                 <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2 text-sm">غرف نوم</label>
                 <input type="number" name="bedrooms" required className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.bedrooms} onChange={handleChange} />
            </div>
            <div>
                 <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2 text-sm">حمامات</label>
                 <input type="number" name="bathrooms" required className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.bathrooms} onChange={handleChange} />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">تفاصيل إضافية</label>
            <textarea name="description" rows="4" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.description} onChange={handleChange}></textarea>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">صور العقار 📸</label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center relative">
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="flex flex-col items-center">
                <span className="text-4xl mb-2">📤</span>
                <p className="font-bold text-gray-500">اضغط لرفع الصور</p>
                {images.length > 0 && <p className="mt-2 text-sky-600 font-bold">تم اختيار {images.length} صور</p>}
              </div>
            </div>
          </div>

          <div className="h-64 rounded-xl overflow-hidden border border-gray-200">
             <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker />
            </MapContainer>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-[#021526] hover:bg-sky-600 text-white font-bold py-4 rounded-xl transition shadow-lg">
            {loading ? 'جاري النشر...' : 'نشر الإعلان الآن 🚀'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddListing;