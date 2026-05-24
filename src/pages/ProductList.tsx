import { useAppContext, Product } from '../context/AppContext';
import { translations } from '../lib/translations';
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Filter, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

export const ProductList = () => {
  const { language, products, addToCart } = useAppContext();
  const t = translations[language];
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') as 'watch' | 'accessory' | null;
  
  const [activeCategory, setActiveCategory] = useState<'all' | 'watch' | 'accessory'>(initialCat || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name[language].toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [products, activeCategory, searchQuery, language]);

  const handleAddToCart = (p: Product) => {
    addToCart(p);
    toast.success(t.addToCart);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold mb-2">{t.browse}</h1>
          <p className="text-muted-foreground">{filteredProducts.length} {t.all}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder={t.productName} 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button 
              variant={activeCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('all')}
            >
              {t.all}
            </Button>
            <Button 
              variant={activeCategory === 'watch' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('watch')}
            >
              {t.watches}
            </Button>
            <Button 
              variant={activeCategory === 'accessory' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('accessory')}
            >
              {t.accessories}
            </Button>
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group bg-card rounded-xl border border-border overflow-hidden flex flex-col"
            >
              <div className="aspect-square relative overflow-hidden bg-muted">
                <img 
                  src={product.imageUrl} 
                  alt={product.name[language]} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Button 
                    className="bg-white text-black hover:bg-white/90"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {t.addToCart}
                  </Button>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-medium text-lg mb-1">{product.name[language]}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {product.description[language]}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-lg font-bold text-primary">
                    {t.priceSymbol}{product.price}
                  </span>
                  <span className="text-xs px-2 py-1 bg-secondary rounded-full uppercase tracking-wider font-semibold">
                    {product.category === 'watch' ? t.watches : t.accessories}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24">
          <p className="text-xl text-muted-foreground">No products found matching your search.</p>
        </div>
      )}
    </div>
  );
};