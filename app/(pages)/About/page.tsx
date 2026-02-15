
import React from 'react';

const About = () => {
  const stats = [
    { label: 'Specialists', value: '50+' },
    { label: 'Happy Patients', value: '10k+' },
    { label: 'Experience', value: '12+ Yrs' },
  ];

  return (
    <div className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3">About Us</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          We Provide High Quality <br /> <span className="text-indigo-600">Medical Services</span>
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Image Placeholder */}
        <div className="relative group">
          <div className="w-full h-[400px] bg-indigo-100 rounded-3xl overflow-hidden shadow-2xl relative">
             {/* Yahan aap apni image laga sakte hain */}
             <div className="absolute inset-0 flex items-center justify-center text-indigo-300 font-bold">
                [Doctor Image Placeholder]
             </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-indigo-600 rounded-full -z-10 opacity-20 group-hover:scale-110 transition-transform"></div>
        </div>

        {/* Right Side: Content */}
        <div className="space-y-6">
          <p className="text-lg text-gray-600 leading-relaxed">
            MediCare is committed to excellence in healthcare. We believe in providing personalized medical attention to every patient, ensuring that you receive the best possible treatment in a comfortable environment.
          </p>
          
          <div className="space-y-4">
            {['Expert Doctors', '24/7 Support', 'Modern Technology'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-2 w-2 bg-indigo-600 rounded-full" />
                <span className="font-semibold text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-2xl">
                <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
                <div className="text-xs text-gray-500 font-medium uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;