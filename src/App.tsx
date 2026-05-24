import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ProductList } from './pages/ProductList';
import { Checkout } from './pages/Checkout';
import { Admin } from './pages/Admin';
import { Toaster } from './components/ui/sonner';
import { translations } from './lib/translations';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { language } = useAppContext();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />
      <main className="min-h-[calc(100vh-200px)]">
        {children}
      </main>
      <footer className="border-t py-12 mt-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-2xl font-serif font-bold text-primary mb-4">{t.title}</p>
          <p className="text-muted-foreground">{t.footer}</p>
        </div>
      </footer>
      <Toaster position="top-center" />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;