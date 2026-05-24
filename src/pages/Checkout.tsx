import { useAppContext } from '../context/AppContext';
import { translations } from '../lib/translations';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';

export const Checkout = () => {
  const { language, cart, clearCart, setOrders, orders } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) return;

    const newOrder = {
      id: crypto.randomUUID().slice(0, 8),
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      items: cart.map(item => ({
        productId: item.product.id,
        name: item.product.name[language],
        quantity: item.quantity,
        price: item.product.price
      })),
      total: total,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    setOrders([newOrder, ...orders]);
    clearCart();
    toast.success(t.orderSuccess);
    setTimeout(() => navigate('/'), 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-serif mb-4">{t.emptyCart}</h1>
        <Button onClick={() => navigate('/products')}>{t.browse}</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-12 text-center">{t.checkout}</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">{t.cart}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center pb-4 border-b">
                  <div className="flex gap-4 items-center">
                    <img 
                      src={item.product.imageUrl} 
                      className="w-16 h-16 object-cover rounded" 
                      alt=""
                    />
                    <div>
                      <h4 className="font-medium">{item.product.name[language]}</h4>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold">{t.priceSymbol}{item.product.price * item.quantity}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-4 text-xl font-bold">
                <span>{t.total}</span>
                <span className="text-primary">{t.priceSymbol}{total}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-serif font-bold mb-4">{t.customerInfo}</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t.fullName}</Label>
                <Input 
                  id="name" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t.email}</Label>
                <Input 
                  id="email" 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t.phone}</Label>
                <Input 
                  id="phone" 
                  required 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">{t.address}</Label>
                <Textarea 
                  id="address" 
                  required 
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-primary py-6 text-lg">
              {t.orderNow}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};