import React from 'react';
import { Monitor, Box, Cpu, Layers, Camera, Video, Gamepad2, Code2, Globe, Server, Sparkles, Bot, MonitorPlay, Tv, Component, Grid, Database, Activity, Brain, Wand2 } from 'lucide-react';

const Services: React.FC = () => {
  const directions = [
    {
      icons: [
        <Box className="w-8 h-8" />,
        <Camera className="w-8 h-8" />,
        <Video className="w-8 h-8" />,
        <MonitorPlay className="w-8 h-8" />,
        <Tv className="w-8 h-8" />
      ],
      title: "XR Production",
      desc: "Студии расширенной реальности для трансляций, ивентов и презентаций. Смешиваем физическое и цифровое в прямом эфире."
    },
    {
      icons: [
        <Cpu className="w-8 h-8" />,
        <Gamepad2 className="w-8 h-8" />,
        <Code2 className="w-8 h-8" />,
        <Component className="w-8 h-8" />,
        <Grid className="w-8 h-8" />
      ],
      title: "Unreal Engine 5",
      desc: "Разработка фотореалистичных миров, ассетов и окружения. Кинематографическое качество в реальном времени."
    },
    {
      icons: [
        <Monitor className="w-8 h-8" />,
        <Globe className="w-8 h-8" />,
        <Server className="w-8 h-8" />,
        <Database className="w-8 h-8" />,
        <Activity className="w-8 h-8" />
      ],
      title: "Digital Twins",
      desc: "Интерактивные копии производств, складов и городов для мониторинга, обучения персонала и демонстраций."
    },
    {
      icons: [
        <Layers className="w-8 h-8" />,
        <Sparkles className="w-8 h-8" />,
        <Bot className="w-8 h-8" />,
        <Brain className="w-8 h-8" />,
        <Wand2 className="w-8 h-8" />
      ],
      title: "AI & Generative",
      desc: "Интеграция нейросетей в пайплайн производства контента. AI-аватары, генерация текстур и видео."
    }
  ];

  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-brand-accent uppercase tracking-widest text-sm font-bold">Компетенции</span>
          <h2 className="text-4xl font-bold mt-4">Технологический стек</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {directions.map((item, idx) => (
            <div key={idx} className="p-6 pl-0 group transition-colors">
              <div className="flex gap-4 mb-8 text-brand-accent/50 group-hover:text-brand-accent transition-colors flex-wrap">
                {item.icons.map((icon, i) => (
                   <div key={i} className="transform transition-transform hover:scale-110">
                     {icon}
                   </div>
                ))}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-brand-accent transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;