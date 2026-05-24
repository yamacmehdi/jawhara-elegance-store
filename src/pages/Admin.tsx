import { useAppContext, Product, Order } from '../context/AppContext';
import { translations } from '../lib/translations';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '../components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '../components/ui/select';
import { Edit, Trash, Plus, Package, ClipboardList } from 'lucide-react';
import { toast } from 'sonner';

export const Admin = () => {
  const { language, products, setProducts, orders, setOrders } = useAppContext();
  const t = translations[language];

  const [isEditing, setIsEditing] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: { en: '', fr: '', ar: '' },
    description: { en: '', fr: '', ar: '' },
    price: 0,
    category: 'watch',
    imageUrl: ''
  });

  const resetForm = () => {
    setFormData({
      name: { en: '', fr: '', ar: '' },
      description: { en: '', fr: '', ar: '' },
      price: 0,
      category: 'watch',
      imageUrl: ''
    });
    setIsEditing(null);
    setIsAdding(false);
  };

  const handleSaveProduct = () => {
    if (isEditing) {
      setProducts(products.map(p => p.id === isEditing.id ? { ...p, ...formData } as Product : p));
      toast.success('Product updated');
    } else {
      const newProduct = { ...formData, id: crypto.randomUUID() } as Product;
      setProducts([...products, newProduct]);
      toast.success('Product added');
    }
    resetForm();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure?')) {
      setProducts(products.filter(p => p.id !== id));
      toast.success('Product deleted');
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
    toast.success('Order status updated');
  };

  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <h1 className="text-4xl font-serif font-bold">{t.admin}</h1>
        <div className="flex bg-secondary rounded-lg p-1 w-full md:w-auto">
          <Button 
            variant={activeTab === 'products' ? 'default' : 'ghost'} 
            onClick={() => setActiveTab('products')}
            className="flex-1 md:flex-none gap-2"
          >
            <Package className="h-4 w-4" /> {t.manageProducts}
          </Button>
          <Button 
            variant={activeTab === 'orders' ? 'default' : 'ghost'} 
            onClick={() => setActiveTab('orders')}
            className="flex-1 md:flex-none gap-2"
          >
            <ClipboardList className="h-4 w-4" /> {t.manageOrders}
          </Button>
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <Dialog open={isAdding} onOpenChange={setIsAdding}>
              <DialogTrigger asChild>
                <Button className="bg-primary gap-2" onClick={() => { resetForm(); setIsAdding(true); }}>
                  <Plus className="h-4 w-4" /> {t.addProduct}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{t.addProduct}</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                  <div className="space-y-4">
                    <div>
                      <Label>Name (EN)</Label>
                      <Input value={formData.name?.en} onChange={e => setFormData({...formData, name: {...formData.name!, en: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Name (FR)</Label>
                      <Input value={formData.name?.fr} onChange={e => setFormData({...formData, name: {...formData.name!, fr: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Name (AR)</Label>
                      <Input value={formData.name?.ar} onChange={e => setFormData({...formData, name: {...formData.name!, ar: e.target.value}})} />
                    </div>
                    <div>
                      <Label>{t.category}</Label>
                      <Select value={formData.category} onValueChange={(v: any) => setFormData({...formData, category: v})}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="watch">Watch</SelectItem>
                          <SelectItem value="accessory">Accessory</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-4">
                     <div>
                      <Label>{t.price}</Label>
                      <Input type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                    </div>
                    <div>
                      <Label>{t.imageUrl}</Label>
                      <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                    </div>
                    <div>
                      <Label>Desc (EN)</Label>
                      <Textarea value={formData.description?.en} onChange={e => setFormData({...formData, description: {...formData.description!, en: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Desc (AR)</Label>
                      <Textarea value={formData.description?.ar} onChange={e => setFormData({...formData, description: {...formData.description!, ar: e.target.value}})} />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSaveProduct}>{t.saveChanges}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="bg-card border rounded-xl overflow-hidden overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Img</TableHead>
                  <TableHead>{t.productName}</TableHead>
                  <TableHead>{t.category}</TableHead>
                  <TableHead>{t.price}</TableHead>
                  <TableHead className="text-right">{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map(p => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <img src={p.imageUrl} className="w-12 h-12 object-cover rounded" />
                    </TableCell>
                    <TableCell className="font-medium whitespace-nowrap">{p.name[language]}</TableCell>
                    <TableCell className="capitalize whitespace-nowrap">{p.category}</TableCell>
                    <TableCell className="whitespace-nowrap">{t.priceSymbol}{p.price}</TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowrap">
                      <Button variant="ghost" size="icon" onClick={() => { setFormData(p); setIsEditing(p); }}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteProduct(p.id)}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-card border rounded-xl overflow-hidden overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>{t.fullName}</TableHead>
                <TableHead>{t.total}</TableHead>
                <TableHead>{t.status}</TableHead>
                <TableHead>{t.date}</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">{t.noOrders}</TableCell>
                </TableRow>
              ) : (
                orders.map(o => (
                  <TableRow key={o.id}>
                    <TableCell className="font-mono text-xs whitespace-nowrap">{o.id}</TableCell>
                    <TableCell className="whitespace-nowrap">{o.customerName}</TableCell>
                    <TableCell className="font-bold whitespace-nowrap">{t.priceSymbol}{o.total}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        o.status === 'completed' ? 'bg-green-100 text-green-700' : 
                        o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {o.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{new Date(o.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                       <Select value={o.status} onValueChange={(v: any) => updateOrderStatus(o.id, v)}>
                        <SelectTrigger className="w-32 inline-flex"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!isEditing} onOpenChange={(open) => !open && setIsEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.editProduct}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                  <div className="space-y-4">
                    <div>
                      <Label>Name (EN)</Label>
                      <Input value={formData.name?.en} onChange={e => setFormData({...formData, name: {...formData.name!, en: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Name (FR)</Label>
                      <Input value={formData.name?.fr} onChange={e => setFormData({...formData, name: {...formData.name!, fr: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Name (AR)</Label>
                      <Input value={formData.name?.ar} onChange={e => setFormData({...formData, name: {...formData.name!, ar: e.target.value}})} />
                    </div>
                    <div>
                      <Label>{t.category}</Label>
                      <Select value={formData.category} onValueChange={(v: any) => setFormData({...formData, category: v})}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="watch">Watch</SelectItem>
                          <SelectItem value="accessory">Accessory</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-4">
                     <div>
                      <Label>{t.price}</Label>
                      <Input type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                    </div>
                    <div>
                      <Label>{t.imageUrl}</Label>
                      <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                    </div>
                    <div>
                      <Label>Desc (EN)</Label>
                      <Textarea value={formData.description?.en} onChange={e => setFormData({...formData, description: {...formData.description!, en: e.target.value}})} />
                    </div>
                    <div>
                      <Label>Desc (AR)</Label>
                      <Textarea value={formData.description?.ar} onChange={e => setFormData({...formData, description: {...formData.description!, ar: e.target.value}})} />
                    </div>
                  </div>
                </div>
          <DialogFooter>
            <Button onClick={handleSaveProduct}>{t.saveChanges}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};