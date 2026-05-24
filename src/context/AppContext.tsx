import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "fr" | "ar";

export interface Product {
  id: string;
  name: { en: string; fr: string; ar: string };
  description: { en: string; fr: string; ar: string };
  price: number;
  category: "watch" | "accessory";
  imageUrl: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  orders: Order[];
  setOrders: (orders: Order[]) => void;
  cart: { product: Product; quantity: number }[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  direction: "ltr" | "rtl";
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: { en: "Golden Diamond Watch", fr: "Montre Diamant Dorée", ar: "ساعة ألماس ذهبية" },
    description: { en: "A luxurious gold watch with diamond accents.", fr: "Une montre en or luxueuse avec des accents de diamant.", ar: "ساعة ذهبية فاخرة مرصعة بالألماس." },
    price: 1200,
    category: "watch",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/watch-1-99fac04e-1779648491025.webp"
  },
  {
    id: "2",
    name: { en: "Rose Gold Minimalist", fr: "Minimaliste Or Rose", ar: "ساعة ذهبية وردية بسيطة" },
    description: { en: "Elegant rose gold watch with a minimalist face.", fr: "Montre élégante en or rose avec un cadran minimaliste.", ar: "ساعة أنيقة من الذهب الوردي بتصميم بسيط." },
    price: 850,
    category: "watch",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/watch-2-bbbfd8cd-1779648491275.webp"
  },
  {
    id: "3",
    name: { en: "Silver Chain Watch", fr: "Montre Chaîne en Argent", ar: "ساعة فضية بسلسلة" },
    description: { en: "Silver women's watch with a delicate chain strap.", fr: "Montre femme en argent avec un bracelet chaîne délicat.", ar: "ساعة نسائية فضية بحزام سلسلة رقيق." },
    price: 600,
    category: "watch",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/watch-3-db79d104-1779648491533.webp"
  },
  {
    id: "4",
    name: { en: "Pearl Pendant Necklace", fr: "Collier Pendentif Perle", ar: "قلادة من اللؤلؤ" },
    description: { en: "Luxury gold necklace with a pearl pendant.", fr: "Collier de luxe en or avec un pendentif en perle.", ar: "عقد ذهبي فاخر مع قلادة من اللؤلؤ." },
    price: 450,
    category: "accessory",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/accessory-1-15a59998-1779648491137.webp"
  },
  {
    id: "5",
    name: { en: "Diamond Stud Earrings", fr: "Boucles d'Oreilles Diamant", ar: "أقراط ألماس" },
    description: { en: "Pair of shimmering diamond stud earrings.", fr: "Paire de boucles d'oreilles étincelantes en diamant.", ar: "زوج من أقراط الألماس المتلألئة." },
    price: 300,
    category: "accessory",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/accessory-2-c698396c-1779648493903.webp"
  },
  {
    id: "6",
    name: { en: "Intricate Gold Bracelet", fr: "Bracelet en Or Intriguant", ar: "سوار ذهبي مزخرف" },
    description: { en: "Gold bracelet with intricate patterns.", fr: "Bracelet en or avec des motifs complexes.", ar: "سوار ذهبي بأنماط معقدة." },
    price: 550,
    category: "accessory",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8f1de8a2-cb67-4acc-a3f0-11fc4aeb2c9e/accessory-3-f52d4f30-1779648492946.webp"
  }
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("jawhara_lang");
    return (saved as Language) || "en";
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("jawhara_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("jawhara_orders");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);

  useEffect(() => {
    localStorage.setItem("jawhara_lang", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  useEffect(() => {
    localStorage.setItem("jawhara_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("jawhara_orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const direction = language === "ar" ? "rtl" : "ltr";

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, 
      products, setProducts, 
      orders, setOrders, 
      cart, addToCart, removeFromCart, clearCart,
      direction 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};