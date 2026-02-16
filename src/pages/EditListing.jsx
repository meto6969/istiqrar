import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase'; // 👈 لا نستخدم storage هنا
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { AppContext } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { firebaseUser } = useContext(AppContext);
  
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newImages, setNewImages] = useState([]); // الصور الجديدة التي سيتم إضافتها
  
  // الموقع
  const [position, setPosition] = useState([33.3128, 44.3615]);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    phone: '', // رقم الهاتف
    type: 'sale',
    category: 'بيت',
    city: 'بغداد',
    address: '',
    area: '',
    bedrooms: '',
    bathrooms: '',
    description: '',
    images: [] // الصور القديمة المحفوظة
  });

  // 1. جلب بيانات العقار عند فتح الصفحة
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const docRef = doc(db, "listings", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          // التحقق من أن المستخدم هو صاحب العقار
          if (firebaseUser && data.userRef !== firebaseUser.uid) {
            alert("لا تملك صلاحية تعديل هذا العقار!");
            navigate('/dashboard');
            return;
          }

          setFormData({
            ...data,
            price: data.price || '',
            area: data.area || '',
            phone: data.phone || '', // جلب الهاتف
            category: data.category || 'بيت'
          });

          if (data.location) {
            setPosition([data.location.lat, data.location.lng]);
          }
        } else {
          alert("العقار غير موجود!");
          navigate('/dashboard');
        }
      } catch (error) {
        console.error("Error fetching listing:", error);
      } finally {
        setLoading(false);
      }
    };

    if (firebaseUser) {
      fetchListing();
    }
  }, [id, firebaseUser, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 👇 دالة التحويل (Base64) للصور الجديدة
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
      const convertedImages = [];
      for (const file of filesArray) {
        const base64 = await convertToBase64(file);
        convertedImages.push(base64);
      }
      setNewImages(convertedImages);
    }
  };

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return <Marker position={position}></Marker>;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      // دمج الصور القديمة + الصور الجديدة
      const finalImages = [...formData.images, ...newImages];

      const docRef = doc(db, "listings", id);
      
      // تحديث البيانات في Firestore مباشرة
      await updateDoc(docRef, {
        ...formData,
        price: Number(formData.price),
        area: Number(formData.area),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        location: { lat: position[0], lng: position[1] },
        images: finalImages // حفظ القائمة المدمجة
      });

      alert("تم تحديث العقار بنجاح! ✅");
      navigate(`/listings/${id}`); // العودة لصفحة التفاصيل

    } catch (error) {
      console.error("Error updating:", error);
      alert("حدث خطأ أثناء التحديث: " + error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="text-center py-20 pt-36 font-bold text-sky-600">جاري تحميل البيانات...</div>;

  return (
    <div className="container mx-auto px-4 py-12 pt-28 md:pt-36 animate-fade-in">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
        
        <h1 className="text-3xl font-black text-[#021526] dark:text-white mb-8 flex items-center gap-2">
          تعديل العقار ✏️
        </h1>

        <form onSubmit={handleUpdate} className="space-y-6">
          
          {/* العنوان */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">عنوان الإعلان</label>
            <input 
              type="text" name="title" required
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 font-bold"
              value={formData.title} onChange={handleChange}
            />
          </div>

          {/* السعر ورقم الهاتف */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">السعر ($)</label>
              <input 
                type="number" name="price" required
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 font-bold ltr"
                value={formData.price} onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">رقم الهاتف للتواصل</label>
              <input 
                type="text" name="phone" required
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 font-bold ltr"
                value={formData.phone} onChange={handleChange}
              />
            </div>
          </div>

          {/* النوع والفئة */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">نوع العرض</label>
              <select name="type" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.type} onChange={handleChange}>
                <option value="sale">بيع 🏷️</option>
                <option value="rent">إيجار 🔑</option>
              </select>
            </div>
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
          </div>

          {/* المدينة والعنوان */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">العنوان بالتفصيل</label>
                <input type="text" name="address" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.address} onChange={handleChange} />
            </div>
          </div>

          {/* التفاصيل الرقمية */}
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

          {/* الوصف */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">تفاصيل إضافية</label>
            <textarea name="description" rows="4" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 rounded-xl px-4 py-3 font-bold" value={formData.description} onChange={handleChange}></textarea>
          </div>

          {/* الصور */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">تحديث الصور 📸</label>
            
            {/* عرض الصور القديمة */}
            {formData.images && formData.images.length > 0 && (
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">الصور الحالية:</p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {formData.images.map((img, i) => (
                    <img key={i} src={img} alt="old" className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                  ))}
                </div>
              </div>
            )}

            {/* رفع صور جديدة */}
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center relative">
                <input type="file" multiple accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <p className="font-bold text-gray-500">اضغط لإضافة صور جديدة</p>
                {newImages.length > 0 && <p className="mt-2 text-sky-600 font-bold">تم اختيار {newImages.length} صور جديدة</p>}
            </div>
          </div>

          {/* الخريطة */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-bold mb-2">تحديث الموقع 📍</label>
            <div className="h-64 rounded-xl overflow-hidden border border-gray-200 shadow-inner">
               <MapContainer center={position} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationMarker />
              </MapContainer>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={updating}
            className={`w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-4 rounded-xl transition shadow-lg text-lg flex items-center justify-center gap-2 ${updating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {updating ? 'جاري التحديث...' : 'حفظ التغييرات 💾'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditListing;