import React from 'react';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-brand-black relative overflow-hidden flex items-center justify-center min-h-[60vh]">
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-bold mb-16 tracking-tighter leading-none">
              Готовы к <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-purple">будущему?</span>
            </h2>
            
            <div className="flex flex-col items-center gap-6">
              <a 
                href="https://t.me/electronic_mushroom" 
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-12 py-6 bg-[#229ED9] text-white font-bold text-xl md:text-2xl uppercase tracking-wider overflow-hidden rounded-full shadow-[0_0_30px_rgba(34,158,217,0.3)] hover:shadow-[0_0_50px_rgba(34,158,217,0.5)] transition-all flex items-center gap-4"
              >
                <Send className="w-6 h-6 md:w-8 md:h-8" />
                <span className="relative z-10">Написать в Telegram</span>
              </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;