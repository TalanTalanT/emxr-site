import React, { useEffect, useRef, useState } from 'react';

const Insight: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setOffset((window.innerHeight - rect.top) * 0.1);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-brand-black border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 relative">
        
        {/* Decorative bg text */}
        <div 
          className="absolute -top-20 right-0 text-[200px] font-bold text-white/[0.02] pointer-events-none select-none leading-none transition-transform duration-100 ease-out"
          style={{ transform: `translateY(${offset * 0.5}px)` }}
        >
          XR
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-snug">
              Плоский контент больше <br />
              <span className="text-red-500 line-through decoration-2">не продает</span>.
            </h2>
            <p className="text-gray-400 text-lg mb-6">
              В эпоху информационного шума стандартные видео и презентации игнорируются. 
              Клиентам нужен опыт, в который можно погрузиться.
            </p>
            <p className="text-gray-400 text-lg">
              Мы трансформируем пассивных зрителей в активных участников, используя технологии игровых движков 
              для решения реальных бизнес-задач.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div 
              className="p-6 transition-transform duration-300 hover:-translate-y-2"
              style={{ transform: `translateY(${offset * -0.2}px)` }}
            >
              <div className="text-7xl lg:text-8xl font-bold text-brand-accent mb-4 leading-none">+40%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Вовлеченность аудитории в XR-форматах</div>
            </div>
            <div 
              className="p-6 transition-transform duration-300 hover:-translate-y-2"
              style={{ transform: `translateY(${offset * -0.5}px)` }}
            >
              <div className="text-7xl lg:text-8xl font-bold text-brand-purple mb-4 leading-none">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Работа виртуальных шоурумов</div>
            </div>
            <div className="p-6 col-span-2 transition-transform duration-300 hover:-translate-y-1">
              <div className="text-5xl lg:text-6xl font-bold text-white mb-4">Unreal Engine 5</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Стандарт качества графики</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insight;