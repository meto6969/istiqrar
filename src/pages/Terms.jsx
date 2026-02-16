import React from 'react';

const Terms = () => {
  return (
    <div className="container mx-auto px-4 py-20 pt-28 md:pt-36 animate-fade-in min-h-screen">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
        
        <h1 className="text-3xl md:text-4xl font-black text-[#021526] dark:text-white mb-8 border-b pb-4">
          شروط الاستخدام 📜
        </h1>

        <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>
            أهلاً بك في منصة <strong>"استقرار"</strong>. باستخدامك لهذا الموقع، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">1. طبيعة المنصة</h3>
          <p>
            منصة "استقرار" هي وسيط تقني للإعلانات العقارية فقط. نحن <strong>لسنا مكتباً عقارياً</strong> ولا نمتلك العقارات المعروضة، وبالتالي لا نتحمل أي مسؤولية قانونية تجاه صحة المعلومات الواردة في الإعلانات أو التعاملات المالية بين الأطراف.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">2. مسؤولية المستخدم</h3>
          <ul className="list-disc list-inside space-y-2 mr-4">
            <li>أنت تتعهد بأن جميع المعلومات والصور التي تنشرها صحيحة وحقيقية.</li>
            <li>يمنع استخدام المنصة لأغراض غير قانونية أو لنشر محتوى مسيء.</li>
            <li>أنت المسؤول الوحيد عن الحفاظ على سرية بيانات حسابك وكلمة المرور.</li>
          </ul>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">3. حقوق الملكية الفكرية</h3>
          <p>
            جميع المحتويات الموجودة على الموقع (النصوص، التصاميم، الشعارات، الأكواد البرمجية) هي ملك لمنصة استقرار ومحمية بموجب قوانين حقوق النشر.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">4. التعديلات</h3>
          <p>
            نحتفظ بالحق في تعديل هذه الشروط في أي وقت دون إشعار مسبق. استمرارك في استخدام الموقع يعني قبولك للشروط المعدلة.
          </p>

          <h3 className="text-xl font-bold text-[#021526] dark:text-white mt-6">5. إخلاء المسؤولية</h3>
          <p>
            يجب على المستخدم (المشتري أو المستأجر) التحقق بنفسه من صحة أوراق العقار ومعاينته على أرض الواقع قبل دفع أي مبالغ مالية. المنصة لا تضمن أي عملية بيع أو إيجار.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Terms;