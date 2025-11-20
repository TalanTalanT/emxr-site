import React from 'react';

const Cases: React.FC = () => {
  const cases = [
    {
      client: "Standoff 16",
      title: "Киберпанк-город для хакерской битвы",
      desc: "Создание цифрового двойника мегаполиса для визуализации кибератак в реальном времени на крупнейшем форуме по ИБ.",
      image: "https://picsum.photos/800/600?random=1",
      tags: ["Digital Twin", "Event", "Data Viz"]
    },
    {
      client: "Ozon WMS",
      title: "Симулятор логистического хаба",
      desc: "Визуализация работы системы управления складом. Демонстрация процессов сортировки и отгрузки в 3D.",
      image: "https://picsum.photos/800/600?random=2",
      tags: ["Logistics", "B2B Demo", "UE5"]
    },
    {
      client: "Игры Будущего / ACL",
      title: "AR для фиджитал-турнира",
      desc: "Интеграция дополненной реальности в прямой эфир. 3D-персонажи и игровая статистика поверх реальной сцены.",
      image: "https://picsum.photos/800/600?random=3",
      tags: ["Broadcast", "AR", "Sport"]
    }
  ];

  return (
    <section id="cases" className="py-24 bg-brand-dark border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-brand-accent uppercase tracking-widest text-sm font-bold">Портфолио</span>
          <h2 className="text-4xl font-bold mt-4">Реализованные проекты</h2>
        </div>

        <div className="space-y-24">
          {cases.map((item, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              {/* Image Side */}
              <div className="w-full lg:w-3/5 relative group cursor-pointer overflow-hidden rounded-sm">
                <div className="absolute inset-0 bg-brand-accent/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-2/5">
                <div className="text-brand-purple font-mono mb-4">/ {item.client}</div>
                <h3 className="text-3xl font-bold mb-6">{item.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-3">
                   {item.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 border border-white/20 rounded-full text-xs uppercase tracking-wide text-gray-300">
                      {tag}
                    </span>
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="inline-block px-10 py-4 border border-white hover:bg-white hover:text-black transition-colors uppercase font-bold tracking-widest text-sm">
            Смотреть все кейсы
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cases;