import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="animate-fade-in">
      
      {/* 1. قسم الهيرو (مقدمة) */}
      <div className="relative h-[400px] flex items-center justify-center bg-[#021526] text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
        ></div>
        <div className="relative z-10 text-center px-4 max-w-3xl pt-20">
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            نحن نبني <span className="text-sky-500">الثقة</span> قبل العقار
          </h1>
          <p className="text-lg text-gray-300 font-bold">
            منصة استقرار هي الجسر الآمن بين الباحثين عن السكن والمكاتب العقارية الموثوقة في العراق.
          </p>
        </div>
      </div>

      {/* 2. قصتنا ورؤيتنا */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team" 
              className="rounded-3xl shadow-2xl border-4 border-white dark:border-gray-700"
            />
          </div>
          <div>
            <h2 className="text-3xl font-black text-[#021526] dark:text-white mb-6">من نحن؟</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              تأسست منصة "استقرار" لتكون الحل الأول لمشاكل البحث عن العقارات في العراق. لاحظنا صعوبة الوصول إلى المعلومات الصحيحة، وكثرة العروض الوهمية، فقررنا بناء منصة تعتمد على **الموثوقية**.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              نحن لا نبيع العقارات بأنفسنا، بل نوفر بيئة تقنية متطورة تمكن المكاتب العقارية المرخصة من عرض عقاراتهم، وتمكن المواطن من البحث والمقارنة بكل سهولة وشفافية.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-sky-50 dark:bg-sky-900/20 p-4 rounded-xl border-r-4 border-sky-600">
                <h3 className="font-bold text-lg text-[#021526] dark:text-white mb-1">رؤيتنا</h3>
                <p className="text-sm text-gray-500">سوق عقاري عراقي رقمي، شفاف، وآمن للجميع.</p>
              </div>
              <div className="bg-[#D4AF37]/10 p-4 rounded-xl border-r-4 border-[#D4AF37]">
                <h3 className="font-bold text-lg text-[#021526] dark:text-white mb-1">رسالتنا</h3>
                <p className="text-sm text-gray-500">تسهيل رحلة البحث عن مسكن العمر بأحدث التقنيات.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. إحصائيات */}
      <div className="bg-[#021526] py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-sky-500 mb-2">+500</div>
              <div className="text-gray-400 font-bold">عقار متاح</div>
            </div>
            <div>
              <div className="text-4xl font-black text-sky-500 mb-2">+50</div>
              <div className="text-gray-400 font-bold">مكتب معتمد</div>
            </div>
            <div>
              <div className="text-4xl font-black text-sky-500 mb-2">+1000</div>
              <div className="text-gray-400 font-bold">عميل سعيد</div>
            </div>
            <div>
              <div className="text-4xl font-black text-sky-500 mb-2">24/7</div>
              <div className="text-gray-400 font-bold">دعم فني</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. دعوة للعمل */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black text-[#021526] dark:text-white mb-4">هل أنت صاحب مكتب عقاري؟</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
          انضم إلى شبكة "استقرار" اليوم وابدأ في عرض عقاراتك لآلاف الباحثين عن السكن في العراق.
        </p>
        <Link to="/register" className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg text-lg">
          انضم إلينا الآن
        </Link>
      </div>

    </div>
  );
};

export default About;