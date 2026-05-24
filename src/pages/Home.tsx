import { useAppContext } from '../context/AppContext';
import { translations } from '../lib/translations';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export const Home = () => {
  const { language, products } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();

  const featured = products.slice(0, 3);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/hero-banner-d055019d-1779648492827.webp" 
            className="w-full h-full object-cover brightness-50"
            alt="Jawhara Hero"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
          >
            {t.heroTitle}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light"
          >
            {t.heroSubtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
              onClick={() => navigate('/products')}
            >
              {t.shopNow}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer"
            onClick={() => navigate('/products?cat=watch')}
          >
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/watch-1-99fac04e-1779648491025.webp" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Watches"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h2 className="text-white text-4xl font-serif">{t.watches}</h2>
            </div>
          </div>
          <div 
            className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer"
            onClick={() => navigate('/products?cat=accessory')}
          >
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/accessory-1-15a59998-1779648491137.webp" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Accessories"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h2 className="text-white text-4xl font-serif">{t.accessories}</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-2">{t.browse}</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>
          <Button variant="ghost" className="gap-2" onClick={() => navigate('/products')}>
            {t.all} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border/40 group"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.name[language]} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Button 
                  className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                  onClick={() => navigate(`/products`)}
                >
                  {t.shopNow}
                </Button>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-bold">{product.name[language]}</h3>
                  <span className="font-bold text-primary">{t.priceSymbol}{product.price}</span>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-2">{product.description[language]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};