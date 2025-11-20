import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: "1", title: "Бриф & Концепция", desc: "Анализируем задачи бизнеса, предлагаем креативную механику и тех. стек." },
    { num: "2", title: "Продакшн", desc: "Моделирование, текстурирование, сборка сцены в Unreal Engine 5, программирование логики." },
    { num: "3", title: "Интеграция", desc: "Внедрение на платформу (Web, Desktop, Mobile) или настройка оборудования на площадке." },
    { num: "4", title: "Запуск & Поддержка", desc: "Релиз проекта, онбординг пользователей, техническое сопровождение." },
  ];

  return (
    <section id="process" className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-24">
           <span className="text-brand-purple uppercase tracking-widest text-sm font-bold">Workflow</span>
           <h2 className="text-4xl font-bold mt-4">Как мы работаем</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 group">
              {/* Big number, no border */}
              <div className="text-8xl md:text-[10rem] font-black text-brand-gray/20 group-hover:text-brand-accent/20 transition-colors mb-4 leading-none select-none">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold mb-4 mt-[-2rem] md:mt-[-3rem] relative z-20 pl-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs pl-2">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;