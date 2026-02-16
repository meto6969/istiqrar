import React from 'react';

const Features = () => {
  const features = [
    {
      title: "مكاتب موثوقة",
      desc: "نتعامل فقط مع المكاتب العقارية المرخصة لضمان تجربة آمنة وخالية من الاحتيال.",
      icon: "🛡️",
      color: "hover:border-sky-200",
      bgIcon: "bg-sky-50 dark:bg-sky-900/20 text-sky-600"
    },
    {
      title: "بحث ذكي وسريع",
      desc: "أدوات بحث متطورة تمكنك من تصفية العقارات حسب السعر، الموقع، والنوع بدقة عالية.",
      icon: "⚡",
      color: "hover:border-yellow-200",
      bgIcon: "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600"
    },
    {
      title: "تواصل مباشر",
      desc: "تواصل مع أصحاب العقارات مباشرة عبر الهاتف أو الواتساب بنقرة زر واحدة.",
      icon: "📱",
      color: "hover:border-green-200",
      bgIcon: "bg-green-50 dark:bg-green-900/20 text-green-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0b1d30] border-y border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-black text-[#021526] dark:text-white mb-12">لماذا تختار منصة استقرار؟</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className={`p-8 rounded-3xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition duration-300 border border-transparent ${f.color} group`}>
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto group-hover:scale-110 transition ${f.bgIcon}`}>
                {f.icon}
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-800 dark:text-white">{f.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;