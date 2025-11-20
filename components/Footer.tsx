import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold flex items-center gap-2 mb-6">
               <div className="w-6 h-6 bg-brand-accent rounded-sm flex items-center justify-center text-brand-black font-black text-xs">
                EM
              </div>
              XR Division
            </div>
            <p className="text-gray-500 max-w-sm">
              Подразделение Electronic Mushroom. <br />
              Комплексный продакшн цифрового контента и иммерсивных технологий.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Навигация</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#products" className="hover:text-brand-accent transition-colors">Решения</a></li>
              <li><a href="#cases" className="hover:text-brand-accent transition-colors">Кейсы</a></li>
              <li><a href="#process" className="hover:text-brand-accent transition-colors">Процесс</a></li>
              <li><a href="#faq" className="hover:text-brand-accent transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Контакты</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Москва, ул. Примерная, 12</li>
              <li><a href="mailto:hello@emxr.com" className="hover:text-brand-accent">hello@emxr.com</a></li>
              <li>+7 (999) 000-00-00</li>
              <li className="flex gap-4 mt-4">
                <a href="#" className="hover:text-brand-accent"><Linkedin size={20} /></a>
                <a href="#" className="hover:text-brand-accent"><Twitter size={20} /></a>
                <a href="#" className="hover:text-brand-accent"><Github size={20} /></a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between text-xs text-gray-600">
          <p>&copy; 2025 Electronic Mushroom. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;