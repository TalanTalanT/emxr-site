import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Стоимость и сроки</h2>
            <p className="text-gray-400 text-lg mb-8">
              Каждый XR-проект уникален. Стоимость зависит от детализации графики, сложности логики и целевой платформы.
            </p>
            <p className="text-gray-400 text-lg mb-8">
              Мы работаем по прозрачной смете с фиксированными этапами оплаты.
            </p>
            <a href="#contact" className="text-brand-accent border-b border-brand-accent pb-1 hover:text-white hover:border-white transition-colors">
              Скачать презентацию с ценами →
            </a>
          </div>

          <div className="bg-white/5 p-8 border border-white/10 rounded-sm">
            <h3 className="text-xl font-bold mb-6 text-white">Ориентировочные сроки:</h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-300">Виртуальный шоурум (Web)</span>
                <span className="font-mono text-brand-accent">от 4 недель</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-300">Видеоролик (UE5 + AI)</span>
                <span className="font-mono text-brand-accent">от 2 недель</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-gray-300">Цифровой двойник (MVP)</span>
                <span className="font-mono text-brand-accent">от 2 месяцев</span>
              </li>
              <li className="flex items-center justify-between pb-4">
                <span className="text-gray-300">Интерактив для стенда</span>
                <span className="font-mono text-brand-accent">от 3 недель</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;