import React from 'react';
import { ShieldCheck, Zap, Users, Trophy } from 'lucide-react';

const Advantages: React.FC = () => {
  const stats = [
    { icon: <ShieldCheck />, label: "Надежность", text: "Часть холдинга Electronic Mushroom. 15+ лет на рынке." },
    { icon: <Zap />, label: "Скорость", text: "Собственные рендер-фермы и библиотека ассетов." },
    { icon: <Users />, label: "Команда", text: "50+ in-house специалистов: 3D-art, Dev, Creative." },
    { icon: <Trophy />, label: "Экспертиза", text: "Работаем с крупнейшими брендами и госструктурами." },
  ];

  return (
    <section className="py-20 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-start p-6 bg-white/5 rounded-sm border border-white/5">
              <div className="mb-4 p-3 bg-brand-accent/10 text-brand-accent rounded-full">
                {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
              </div>
              <h4 className="text-xl font-bold mb-2">{stat.label}</h4>
              <p className="text-gray-400 text-sm">
                {stat.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;