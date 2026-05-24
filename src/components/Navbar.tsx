import { useAppContext } from '../context/AppContext';
import { translations } from '../lib/translations';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ShoppingBag, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from './ui/sheet';
import { useNavigate, Link } from 'react-router-dom';

export const Navbar = () => {
  const { language, cart, direction } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-primary">
            {t.title}
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link to="/products" className="text-sm font-medium hover:text-primary transition-colors">
              {t.browse}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <LanguageSwitcher />
          
          <Link to="/admin">
            <Button variant="ghost" size="icon" title={t.admin}>
              <Settings className="h-5 w-5" />
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]" variant="destructive">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side={direction === 'rtl' ? 'left' : 'right'}>
              <SheetHeader>
                <SheetTitle className="font-serif text-xl">{t.cart}</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col h-full">
                <div className="flex-1 overflow-y-auto">
                  {cart.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      {t.emptyCart}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex gap-4 items-center">
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.name[language]} 
                            className="w-16 h-16 object-cover rounded-md"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{item.product.name[language]}</h4>
                            <p className="text-xs text-muted-foreground">
                              {item.quantity} x {t.priceSymbol}{item.product.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {cart.length > 0 && (
                  <div className="border-t pt-4 pb-8 space-y-4">
                    <div className="flex justify-between font-bold">
                      <span>{t.total}</span>
                      <span>{t.priceSymbol}{cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}</span>
                    </div>
                    <Button className="w-full bg-primary" onClick={() => navigate('/checkout')}>
                      {t.checkout}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};