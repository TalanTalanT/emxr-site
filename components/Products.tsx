import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Products: React.FC = () => {
  const products = [
    {
      title: "Виртуальные шоурумы",
      desc: "Интерактивное пространство бренда в браузере. Доступно с любого устройства без скачивания.",
      tags: ["WebGl", "Pixel Streaming", "Sales"]
    },
    {
      title: "Корпоративные метавселенные",
      desc: "Закрытые цифровые пространства для онбординга, конференций и совместной работы сотрудников.",
      tags: ["Multiplayer", "HR", "Internal"]
    },
    {
      title: "3D-конфигураторы",
      desc: "Инструменты кастомизации сложных продуктов в реальном времени. От автомобилей до промышленного оборудования.",
      tags: ["E-commerce", "Logic", "UI/UX"]
    },
    {
      title: "Фиджитал-стенды",
      desc: "Интерактивные инсталляции для выставок. Управление жестами, тач-панели, проекционный мэппинг.",
      tags: ["Offline", "Event", "Touch"]
    },
    {
      title: "AI-Видеопродакшн",
      desc: "Генерация контента для соцсетей и маркетинга с использованием Stable Diffusion, Midjourney и Runway.",
      tags: ["SMM", "Fast", "GenAI"]
    },
    {
      title: "Виртуальный продакшн",
      desc: "Съемка видео на LED-экранах с трекингом камеры. Замена хромакея на реальное окружение.",
      tags: ["Cinema", "Broadcast", "VP"]
    }
  ];

  return (
    <section id="products" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-brand-purple uppercase tracking-widest text-sm font-bold">Продуктовые решения</span>
            <h2 className="text-4xl font-bold mt-4 max-w-xl">Инструменты для маркетинга и промышленности</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <div key={idx} className="group relative p-8 bg-brand-gray border border-white/5 hover:border-brand-accent/50 transition-all duration-300 flex flex-col h-full">
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="text-brand-accent" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-accent transition-colors">
                {product.title}
              </h3>
              <p className="text-gray-400 mb-8 flex-grow">
                {product.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {product.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-mono uppercase px-2 py-1 bg-white/5 text-gray-400 border border-white/5 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;