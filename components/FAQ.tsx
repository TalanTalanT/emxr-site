import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Нужны ли мощные компьютеры пользователям для просмотра шоурумов?",
      a: "Для веб-проектов мы используем технологию Pixel Streaming или оптимизированный WebGL. Это позволяет запускать тяжелую графику даже на средних ноутбуках и смартфонах через браузер."
    },
    {
      q: "Как происходит передача прав на ассеты?",
      a: "После полной оплаты вы получаете исключительные права на все созданные 3D-модели, код и итоговый продукт."
    },
    {
      q: "Можно ли интегрировать XR-проект с нашей CRM/ERP?",
      a: "Да, мы разрабатываем API-коннекторы для двусторонней передачи данных между виртуальной средой и вашими корпоративными системами (SAP, 1C, Salesforce)."
    },
    {
      q: "Вы работаете только с Unreal Engine?",
      a: "UE5 — наш основной инструмент для High-End графики. Для легких веб-решений мы также используем Three.js и PlayCanvas."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center">Частые вопросы</h2>
        
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={idx} className="border border-white/10 bg-brand-black rounded-sm overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="font-medium text-lg pr-8">{item.q}</span>
                {openIndex === idx ? <Minus className="text-brand-accent shrink-0" /> : <Plus className="text-gray-500 shrink-0" />}
              </button>
              
              {openIndex === idx && (
                <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 bg-white/[0.02]">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;