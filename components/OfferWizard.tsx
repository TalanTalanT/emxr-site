import React, { useState } from 'react';
import { Check, ArrowRight, RefreshCw, Terminal } from 'lucide-react';

const OfferWizard: React.FC = () => {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<{
    industry?: string;
    goal?: string;
    budget?: string;
  }>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const questions = [
    {
      id: 'industry',
      question: 'Выберите вашу индустрию:',
      options: [
        { id: 'retail', label: 'Ритейл / E-commerce' },
        { id: 'industry', label: 'Промышленность / Логистика' },
        { id: 'dev', label: 'Девелопмент / Архитектура' },
        { id: 'event', label: 'Ивенты / Шоу-бизнес' }
      ]
    },
    {
      id: 'goal',
      question: 'Ключевая задача проекта:',
      options: [
        { id: 'sales', label: 'Повышение продаж (Showroom)' },
        { id: 'training', label: 'Обучение / Мониторинг (Digital Twin)' },
        { id: 'wow', label: 'Wow-эффект / PR (XR & Video)' },
        { id: 'internal', label: 'Внутренние коммуникации (Metaverse)' }
      ]
    },
    {
      id: 'budget',
      question: 'Ориентировочный бюджет:',
      options: [
        { id: 'start', label: 'Pilot (до 1.5 млн ₽)' },
        { id: 'pro', label: 'Production (1.5 - 5 млн ₽)' },
        { id: 'enterprise', label: 'Enterprise (от 5 млн ₽)' }
      ]
    }
  ];

  const handleSelect = (key: string, value: string) => {
    setSelections(prev => ({ ...prev, [key]: value }));
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      finishWizard();
    }
  };

  const finishWizard = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setStep(questions.length);
      setIsGenerating(false);
    }, 1500);
  };

  const reset = () => {
    setStep(0);
    setSelections({});
  };

  const getRecommendation = () => {
    const { budget, goal } = selections;
    if (budget === 'enterprise') return {
      title: "Стратегическое партнерство",
      desc: "Вам подходит разработка комплексной экосистемы на Unreal Engine 5. Рекомендуем начать с предпроектного исследования и технического задания."
    };
    if (goal === 'training') return {
      title: "Индустриальный симулятор",
      desc: "Оптимальное решение — Digital Twin конкретного узла или цеха. Точность, физика, интеграция с LMS."
    };
    if (goal === 'sales') return {
      title: "Интерактивный Web-Showroom",
      desc: "Максимальный охват аудитории. Pixel Streaming для тяжелой графики в браузере клиента."
    };
    return {
      title: "Базовый MVP",
      desc: "Быстрый запуск пилотного проекта для проверки гипотез. Сфокусируемся на ключевой механике."
    };
  };

  return (
    <section className="py-24 bg-brand-black relative overflow-hidden border-y border-white/5">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Side */}
          <div>
            <div className="inline-flex items-center gap-2 text-brand-accent mb-6">
              <Terminal size={20} />
              <span className="font-mono text-sm tracking-widest uppercase">AI Configurator</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Получите <span className="text-brand-purple">персональный оффер</span> за 3 клика.
            </h2>
            <p className="text-gray-400 text-lg max-w-md">
              Наша система проанализирует ваши вводные и предложит оптимальный технологический стек и формат реализации.
            </p>
          </div>

          {/* Interactive Card */}
          <div className="bg-brand-dark border border-white/10 rounded-sm p-1 min-h-[400px] relative shadow-2xl shadow-brand-purple/10">
            <div className="bg-brand-black h-full w-full rounded-sm p-8 flex flex-col relative overflow-hidden">
              
              {/* Progress Bar */}
              <div className="flex gap-2 mb-10">
                {questions.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                      i <= step ? 'bg-brand-accent' : 'bg-white/10'
                    }`}
                  ></div>
                ))}
              </div>

              {/* Questions Steps */}
              {step < questions.length && !isGenerating && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold mb-8">
                    <span className="text-brand-purple mr-2">0{step + 1}.</span>
                    {questions[step].question}
                  </h3>
                  <div className="space-y-3">
                    {questions[step].options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect(questions[step].id, opt.id)}
                        className="w-full text-left p-4 border border-white/10 hover:border-brand-accent hover:bg-brand-accent/5 hover:text-brand-accent transition-all rounded-sm flex items-center justify-between group"
                      >
                        <span className="font-medium">{opt.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading State */}
              {isGenerating && (
                <div className="absolute inset-0 bg-brand-black z-20 flex flex-col items-center justify-center">
                   <div className="w-12 h-12 border-4 border-brand-purple border-t-transparent rounded-full animate-spin mb-4"></div>
                   <div className="text-brand-purple font-mono text-sm animate-pulse">ANALYZING INPUTS...</div>
                </div>
              )}

              {/* Result State */}
              {step === questions.length && !isGenerating && (
                <div className="animate-fade-in flex flex-col h-full">
                  <div className="mb-2 text-green-400 font-mono text-xs flex items-center gap-2">
                    <Check size={14} /> ANALYSIS COMPLETE
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {getRecommendation().title}
                  </h3>
                  <p className="text-gray-400 mb-8 leading-relaxed">
                    {getRecommendation().desc}
                  </p>

                  <div className="bg-white/5 p-4 rounded-sm border border-white/5 mb-8">
                    <div className="text-xs text-gray-500 uppercase mb-2">Ваша конфигурация:</div>
                    <div className="flex flex-wrap gap-2">
                       {Object.values(selections).map((val, i) => (
                         <span key={i} className="text-xs bg-brand-purple/20 text-brand-purple px-2 py-1 rounded-sm border border-brand-purple/20">
                           {questions.flatMap(q => q.options).find(o => o.id === val)?.label}
                         </span>
                       ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <a 
                      href="#contact"
                      className="block w-full text-center bg-brand-accent text-brand-black font-bold py-4 uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      Забронировать консультацию
                    </a>
                    <button 
                      onClick={reset}
                      className="w-full text-center mt-4 text-sm text-gray-500 hover:text-white flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={14} /> Начать заново
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferWizard;