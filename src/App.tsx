import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Globe, 
  MessageSquare, 
  X, 
  Send, 
  ChevronRight,
  Menu,
  Search,
  User
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { PRODUCTS, TRANSLATIONS } from './constants';
import { Language, Product } from './types';
import { getChatResponse } from './services/gemini';

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[lang];

  const toggleLang = () => setLang(prev => prev === 'ru' ? 'en' : 'ru');

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await getChatResponse(userMessage, lang);
      setMessages(prev => [...prev, { role: 'ai', text: response || '' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'ai', text: lang === 'ru' ? 'Извините, произошла ошибка.' : 'Sorry, an error occurred.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category.en.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-bg-soft/80 backdrop-blur-md border-b border-gray-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button className="p-2 lg:hidden hover:text-accent-sage transition-colors">
                <Menu size={20} />
              </button>
              <h1 className="text-2xl font-serif font-semibold tracking-widest uppercase text-accent-sage">Lumière</h1>
            </div>
            
            <div className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
              <a href="#shop" className="hover:text-accent-sage transition-colors">{t.nav.shop}</a>
              <a href="#about" className="hover:text-accent-sage transition-colors">{t.nav.about}</a>
              <a href="#contact" className="hover:text-accent-sage transition-colors">{t.nav.contact}</a>
            </div>

            <div className="flex items-center gap-4">
              <button onClick={toggleLang} className="flex items-center gap-1 text-xs font-bold uppercase tracking-tighter text-accent-sage hover:opacity-50 transition-opacity">
                <Globe size={14} />
                {lang === 'ru' ? 'RU' : 'EN'}
              </button>
              <button className="p-2 hover:text-accent-sage transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 hover:text-accent-sage transition-colors">
                <User size={20} />
              </button>
              <button className="p-2 hover:text-accent-sage transition-colors relative">
                <ShoppingBag size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-rose rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-accent-cream/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-soft/90 via-bg-soft/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="max-w-xl"
          >
            <h2 className="text-6xl md:text-8xl font-serif leading-tight mb-6">
              {t.hero.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-dark mb-8 max-w-md">
              {t.hero.subtitle}
            </p>
            <a href="#shop" className="inline-flex px-8 py-4 bg-accent-sage text-white rounded-full text-sm uppercase tracking-widest font-medium hover:bg-accent-sage/90 transition-colors shadow-lg shadow-accent-sage/20 items-center gap-2 group">
              {t.hero.cta}
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-8 text-accent-sage">{t.about.title}</h2>
              <p className="text-lg text-gray-dark mb-12 leading-relaxed">
                {t.about.description}
              </p>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-3">{t.about.mission}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{t.about.missionText}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-3">{t.about.values}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{t.about.valuesText}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80" 
                alt="About Lumière" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-4 justify-center">
          {['all', 'dresses', 'blouses', 'skirts', 'trousers', 'outerwear', 'knitwear', 'accessories'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${
                selectedCategory === cat 
                ? 'bg-accent-sage text-white shadow-md' 
                : 'bg-white border border-gray-soft hover:border-accent-sage/50'
              }`}
            >
              {cat === 'all' ? t.categories.all : t.categories[cat as keyof typeof t.categories]}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-soft mb-6 relative rounded-lg shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name[lang]} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
                <button className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm py-3 text-xs uppercase tracking-widest font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent-rose hover:text-white">
                  Quick Add
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] uppercase tracking-widest text-accent-sage font-bold">{product.category[lang]}</p>
                    <span className="text-[8px] text-gray-400 font-mono">#{product.sku}</span>
                  </div>
                  <h3 className="text-lg font-serif group-hover:text-accent-sage transition-colors">{product.name[lang]}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.description[lang]}</p>
                </div>
                <p className="text-sm font-medium text-accent-rose">₽{product.price.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-serif mb-8 text-accent-sage">{t.contact.title}</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-2">Address</h4>
                  <p className="text-gray-dark">{t.contact.address}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-2">Phone</h4>
                  <p className="text-gray-dark">{t.contact.phone}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-2">Email</h4>
                  <p className="text-gray-dark">{t.contact.email}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-accent-rose mb-2">{t.contact.hours}</h4>
                  <p className="text-gray-dark">{t.contact.hoursText}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[400px] rounded-2xl overflow-hidden shadow-xl border border-gray-soft"
            >
              <iframe 
                src="https://widgets.2gis.com/widget?type=firms&options=%7B%22pos%22%3A%7B%22lat%22%3A55.7602%2C%22lon%22%3A37.6186%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22moscow%22%7D%2C%22org%22%3A%224504235282433243%22%7D" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <h2 className="text-2xl font-serif font-semibold tracking-widest uppercase mb-6 text-accent-sage">Lumière</h2>
              <p className="text-gray-dark max-w-xs text-sm leading-relaxed">
                {lang === 'ru' 
                  ? 'Мы создаем одежду, которая подчеркивает вашу индивидуальность через призму минимализма и качества.' 
                  : 'We create clothing that highlights your individuality through the lens of minimalism and quality.'}
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-accent-rose">Explore</h4>
              <ul className="space-y-4 text-sm text-gray-dark">
                <li><a href="#" className="hover:text-accent-sage transition-colors">Collections</a></li>
                <li><a href="#" className="hover:text-accent-sage transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-accent-sage transition-colors">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-accent-rose">Support</h4>
              <ul className="space-y-4 text-sm text-gray-dark">
                <li><a href="#" className="hover:text-accent-sage transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-accent-sage transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-accent-sage transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-soft flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-dark">
            <p>© 2026 Lumière Fashion. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-accent-sage transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent-sage transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant Button */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-accent-sage text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <MessageSquare size={24} />
      </button>

      {/* AI Assistant Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-8 w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-soft"
          >
            <div className="p-4 bg-accent-sage text-white border-b border-gray-soft flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageSquare size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white">{t.ai.title}</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full"></span>
                    <span className="text-[10px] text-white/80 uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-xs text-gray-dark uppercase tracking-widest mb-2">{t.ai.welcome}</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                    ? 'bg-accent-sage text-white rounded-tr-none' 
                    : 'bg-bg-soft text-ink rounded-tl-none'
                  }`}>
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown>
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-bg-soft p-3 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-dark rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-dark rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-dark rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-gray-soft">
              <div className="relative">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t.ai.placeholder}
                  className="w-full pl-4 pr-12 py-3 bg-bg-soft rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-gray-dark"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent-sage hover:text-accent-sage/80 disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
