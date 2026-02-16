import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-20 pt-28 md:pt-36 animate-fade-in min-h-screen">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
        
        <h1 className="text-3xl md:text-4xl font-black text-[#021526] dark:text-white mb-8 border-b pb-4">
          سياسة الخصوصية 🔒
        </h1>

        <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>
            نحن في منصة <strong>"استقرار"</strong> ندرك أهمية الخصوصية وحماية البيانات الشخصية لعملائنا وزوارنا. توضح هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا للمعلومات التي تقدمها لنا عند استخدام الموقع.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">1. المعلومات التي نجمعها</h3>
          <ul className="list-disc list-inside space-y-2 mr-4">
            <li>المعلومات الشخصية التي تقدمها طواعية عند إنشاء حساب (مثل الاسم، البريد الإلكتروني، رقم الهاتف).</li>
            <li>معلومات العقارات التي تقوم بإضافتها (الصور، الوصف، السعر، الموقع).</li>
            <li>بيانات التصفح التقنية (مثل نوع الجهاز والمتصفح) لتحسين تجربة المستخدم.</li>
          </ul>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">2. كيف نستخدم معلوماتك</h3>
          <p>
            نستخدم المعلومات لغرض وحيد وهو <strong>تسهيل التواصل</strong> بين الباحثين عن العقارات وأصحاب المكاتب. نحن لا نبيع بياناتك لأي طرف ثالث ولا نستخدمها في إرسال رسائل مزعجة (Spam).
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">3. أمان البيانات</h3>
          <p>
            نحن نتخذ كافة التدابير الأمنية التقنية المعقولة لحماية معلوماتك من الوصول غير المصرح به أو التغيير أو الإفصاح أو الإتلاف.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">4. ملفات تعريف الارتباط (Cookies)</h3>
          <p>
            قد يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربتك، مثل تذكر تفضيلاتك في البحث أو حفظ تسجيل دخولك.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">5. اتصل بنا</h3>
          <p>
            إذا كان لديك أي استفسار حول سياسة الخصوصية، يمكنك التواصل معنا عبر البريد الإلكتروني: <span className="text-sky-600 font-bold">info@istiqrar.iq</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;