import { useState, useEffect } from 'react';
import { products as initialProducts } from './data';
import { Product, CartItem, Order, OrderItem } from './types';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ProductsView from './components/ProductsView';
import ProductDetailView from './components/ProductDetailView';
import CheckoutView from './components/CheckoutView';
import AuthView from './components/AuthView';
import AdminPanel from './components/AdminPanel';
import AIChatBot from './components/AIChatBot';
import OrderHistoryView from './components/OrderHistoryView';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, query, where, getDocs, setDoc, doc } from 'firebase/firestore';
import { motion } from 'motion/react';
import ProductCardSkeleton from './components/ProductCardSkeleton';

const getMockOrders = (email: string, availableProducts: Product[]): Order[] => {
  const p1 = availableProducts[0] || { id: 'p1', name: 'Premium Trench Coat', price: 299, brand: 'LUXE Couture', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400' };
  const p2 = availableProducts[1] || { id: 'p2', name: 'Minimalist Chrono Watch', price: 450, brand: 'LUXE Horology', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400' };
  const p3 = availableProducts[2] || { id: 'p3', name: 'AeroKnit Runner Pro', price: 180, brand: 'LUXE Athleisure', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400' };

  return [
    {
      id: "LX-938210",
      userEmail: email,
      date: "May 24, 2026",
      status: "Delivered",
      estimatedDelivery: "Delivered on May 28, 2026",
      shippingAddress: {
        type: "Home",
        street: "123 Luxury Lane, Suite 400",
        city: "Beverly Hills",
        state: "CA",
        zip: "90210",
        country: "United States"
      },
      items: [
        {
          productId: p1.id,
          name: p1.name,
          image: p1.image,
          brand: p1.brand,
          price: p1.price,
          quantity: 1,
          selectedColor: "Charcoal Black",
          selectedSize: "L"
        }
      ],
      subtotal: p1.price,
      tax: Math.round(p1.price * 0.08 * 100) / 100,
      total: Math.round(p1.price * 1.08 * 100) / 100
    },
    {
      id: "LX-483920",
      userEmail: email,
      date: "June 07, 2026",
      status: "Shipped",
      estimatedDelivery: "Monday, June 15, 2026",
      shippingAddress: {
        type: "Office",
        street: "456 Corporate Blvd, Floor 12",
        city: "New York",
        state: "NY",
        zip: "10001",
        country: "United States"
      },
      items: [
        {
          productId: p2.id,
          name: p2.name,
          image: p2.image,
          brand: p2.brand,
          price: p2.price,
          quantity: 1,
          selectedColor: "Rose Gold",
          selectedSize: "Standard"
        },
        {
          productId: p3.id,
          name: p3.name,
          image: p3.image,
          brand: p3.brand,
          price: p3.price,
          quantity: 2,
          selectedColor: "Arctic White",
          selectedSize: "10"
        }
      ],
      subtotal: p2.price + (p3.price * 2),
      tax: Math.round((p2.price + (p3.price * 2)) * 0.08 * 100) / 100,
      total: Math.round((p2.price + (p3.price * 2)) * 1.08 * 100) / 100
    }
  ];
};

export default function App() {
  const [currentView, setView] = useState<string>('home');
  const [isLoadingSplash, setIsLoadingSplash] = useState(true);
  const [isLoadingSkeleton, setIsLoadingSkeleton] = useState(false);

  useEffect(() => {
    // Stage 1: Immersive Circular AR Tracker Splash Screen (2800ms)
    const splashTimer = setTimeout(() => {
      setIsLoadingSplash(false);
      setIsLoadingSkeleton(true);

      // Stage 2: Amazon-Style Core Shimmering Skeleton (1400ms)
      const skeletonTimer = setTimeout(() => {
        setIsLoadingSkeleton(false);
      }, 1400);

      return () => clearTimeout(skeletonTimer);
    }, 2800);

    return () => clearTimeout(splashTimer);
  }, []);
  
  // Enterprise Products state synced with memory cache
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('luxe_products');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        return initialProducts;
      }
    }
    return initialProducts;
  });

  const [selectedProduct, setSelectedProduct] = useState<Product>(() => {
    return products[0]; // Fallback to safe first product
  });

  const [cart, setCart] = useState<CartItem[]>([]);

  // Authenticated state
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('luxe_user_email') || null;
  });
  
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const cachedEmail = localStorage.getItem('luxe_user_email');
    if (cachedEmail) {
      const lowercase = cachedEmail.toLowerCase();
      if (lowercase === 'punithaft85@gmail.com' || lowercase === 'admin@luxe.com') {
        return true;
      }
    }
    return localStorage.getItem('luxe_user_is_admin') === 'true';
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [authInitialized, setAuthInitialized] = useState<boolean>(false);

  // Listen for real Firebase auth state changes on initialization
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email) {
        const lowercaseEmail = user.email.toLowerCase();
        const isAdministrator = lowercaseEmail === 'admin@luxe.com' || lowercaseEmail === 'punithaft85@gmail.com';
        setUserEmail(lowercaseEmail);
        setIsAdmin(isAdministrator);
        localStorage.setItem('luxe_user_email', lowercaseEmail);
        localStorage.setItem('luxe_user_is_admin', String(isAdministrator));
      } else {
        setUserEmail(null);
        setIsAdmin(false);
        localStorage.removeItem('luxe_user_email');
        localStorage.removeItem('luxe_user_is_admin');
      }
      setAuthInitialized(true);
    });
    return () => unsubscribe();
  }, []);

  // Keep orders loaded & synchronized with active signed in profile
  useEffect(() => {
    const activeEmail = userEmail || 'guest@luxe.com';
    const stored = localStorage.getItem(`luxe_orders_${activeEmail}`);
    if (stored) {
      try {
        setOrders(JSON.parse(stored));
      } catch (err) {
        setOrders([]);
      }
    } else if (activeEmail === 'guest@luxe.com') {
      const initialMock = getMockOrders(activeEmail, products);
      setOrders(initialMock);
      localStorage.setItem(`luxe_orders_${activeEmail}`, JSON.stringify(initialMock));
    }

    // Connect and synchronize with Cloud Firestore if signed in & auth state resolved
    if (authInitialized && userEmail && userEmail !== 'guest@luxe.com') {
      const fetchCloudOrders = async () => {
        try {
          const q = query(collection(db, 'orders'), where('userEmail', '==', userEmail));
          const querySnapshot = await getDocs(q);
          const cloudOrders: Order[] = [];
          querySnapshot.forEach((docSnap) => {
            cloudOrders.push(docSnap.data() as Order);
          });
          
          cloudOrders.sort((a, b) => b.id.localeCompare(a.id));
          
          if (cloudOrders.length > 0) {
            setOrders(cloudOrders);
            localStorage.setItem(`luxe_orders_${userEmail}`, JSON.stringify(cloudOrders));
          } else {
            // Seed cloud collection with mock listing so fresh dashboards operate instantly
            const mock = getMockOrders(userEmail, products);
            for (const order of mock) {
              await setDoc(doc(db, 'orders', order.id), order);
            }
            setOrders(mock);
            localStorage.setItem(`luxe_orders_${userEmail}`, JSON.stringify(mock));
          }
        } catch (err) {
          console.warn("Could not load transaction stats from Cloud Firestore. Falling back to offline local storage:", err);
          try {
            handleFirestoreError(err, OperationType.GET, 'orders');
          } catch (formatErr) {
            // Logged as JSON error
          }
        }
      };
      fetchCloudOrders();
    }
  }, [userEmail, authInitialized, products]);

  // Handle successful user checkout events
  const handlePlaceOrderSuccess = async (
    orderId: string,
    items: CartItem[],
    address: {
      type: 'Home' | 'Office';
      street: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    },
    estimatedDelivery: string
  ) => {
    const activeEmail = userEmail || 'guest@luxe.com';
    const subtotal = items.reduce((acc, x) => acc + x.product.price * x.quantity, 0);
    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const total = Math.round((subtotal + tax) * 100) / 100;

    const newOrder: Order = {
      id: orderId,
      userEmail: activeEmail,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Processing',
      estimatedDelivery,
      shippingAddress: address,
      items: items.map(x => ({
        productId: x.product.id,
        name: x.product.name,
        image: x.product.image,
        brand: x.product.brand,
        price: x.product.price,
        quantity: x.quantity,
        selectedColor: x.selectedColor,
        selectedSize: x.selectedSize
      })),
      subtotal,
      tax,
      total
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem(`luxe_orders_${activeEmail}`, JSON.stringify(updatedOrders));

    // Persist synchronously to Cloud Firestore
    if (userEmail && userEmail !== 'guest@luxe.com') {
      try {
        await setDoc(doc(db, 'orders', orderId), newOrder);
        console.log('Successfully saved order to Cloud Firestore. Reference:', orderId);
      } catch (err) {
        console.error('Error writing order to Firestore:', err);
        try {
          handleFirestoreError(err, OperationType.WRITE, `orders/${orderId}`);
        } catch (formatErr) {
          // Logged as JSON error
        }
      }
    }
  };

  // Bulk buy and reorder past transaction items again
  const handleReorder = (reorderItems: OrderItem[]) => {
    setCart((prev) => {
      const updated = [...prev];
      reorderItems.forEach((item) => {
        const foundProduct = products.find((p) => p.id === item.productId);
        if (foundProduct) {
          const activeColor = item.selectedColor || foundProduct.colors[0]?.name || 'Default';
          const activeSize = item.selectedSize || foundProduct.sizes[1] || 'M';

          const matchIdx = updated.findIndex(
            (u) =>
              u.product.id === foundProduct.id &&
              u.selectedColor === activeColor &&
              u.selectedSize === activeSize
          );

          if (matchIdx > -1) {
            updated[matchIdx].quantity += item.quantity;
          } else {
            updated.push({
              product: foundProduct,
              quantity: item.quantity,
              selectedColor: activeColor,
              selectedSize: activeSize
            });
          }
        }
      });
      return updated;
    });
    setViewWithScroll('checkout');
  };

  const handleSelectProductById = (productId: string) => {
    const foundProduct = products.find((p) => p.id === productId);
    if (foundProduct) {
      setSelectedProduct(foundProduct);
      setViewWithScroll('product-detail');
    }
  };

  // Backup catalog adjustments
  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('luxe_products', JSON.stringify(updatedProducts));
  };

  const handleAddProduct = (newProd: Product) => {
    const updated = [newProd, ...products];
    saveProducts(updated);
  };

  const handleEditProduct = (updatedProd: Product) => {
    const updated = products.map((p) => (p.id === updatedProd.id ? updatedProd : p));
    saveProducts(updated);
    
    // update details page binding safely if selected
    if (selectedProduct.id === updatedProd.id) {
      setSelectedProduct(updatedProd);
    }
  };

  const handleDeleteProduct = (productId: string) => {
    const updated = products.filter((p) => p.id !== productId);
    saveProducts(updated);
  };

  const handleAuthSuccess = (email: string, isAdministrator: boolean) => {
    setUserEmail(email);
    setIsAdmin(isAdministrator);
    localStorage.setItem('luxe_user_email', email);
    localStorage.setItem('luxe_user_is_admin', String(isAdministrator));
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Firebase SignOut error:", e);
    }
    setUserEmail(null);
    setIsAdmin(false);
    localStorage.removeItem('luxe_user_email');
    localStorage.removeItem('luxe_user_is_admin');
    setViewWithScroll('home');
  };

  const setViewWithScroll = (view: string) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (p: Product) => {
    setSelectedProduct(p);
    setViewWithScroll('product-detail');
  };

  // Add standard product straight to the cart
  const handleAddToCart = (p: Product, quantity = 1, color?: string, size?: string) => {
    setCart((prevCart) => {
      const activeColor = color || p.colors[0]?.name || 'Default';
      const activeSize = size || p.sizes[1] || 'M';

      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === p.id &&
          item.selectedColor === activeColor &&
          item.selectedSize === activeSize
      );

      if (existingItemIndex > -1) {
        const updated = [...prevCart];
        updated[existingItemIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prevCart,
        {
          product: p,
          quantity,
          selectedColor: activeColor,
          selectedSize: activeSize
        }
      ];
    });
  };

  // Buy Now immediate workflow checkout straight path
  const handleBuyNow = (p: Product, quantity = 1, color?: string, size?: string) => {
    handleAddToCart(p, quantity, color, size);
    setViewWithScroll('checkout');
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  if (isLoadingSplash) {
    return (
      <div className="fixed inset-0 z-[9999] bg-[#0b0805] flex flex-col items-center justify-center text-center selection:bg-amber-950/40 overflow-hidden">
        {/* Deep Ambient Background Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#16120e_1px,transparent_1px),linear-gradient(to_bottom,#16120e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        
        {/* Soft elegant warm background aura glow */}
        <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#8a5100]/20 to-[#caa980]/5 blur-3xl opacity-40 animate-pulse-soft" />

        <div className="relative flex flex-col items-center z-10">
          {/* Main Interactive AR Tracking Canvas Container */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            
            {/* Elegant outer target bounding reticle border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 border border-[#caa980]/10 rounded-[2rem]"
            />
            
            {/* Technical AR Corner Reticles (Aesthetic details) */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#caa980]/70 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#caa980]/70 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#caa980]/70 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#caa980]/70 rounded-br-lg" />

            {/* Rotating tracker outer dashed ring */}
            <motion.svg
              className="absolute w-[10.5rem] h-[10.5rem]"
              viewBox="0 0 100 100"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="url(#goldGradient1)"
                strokeWidth="1.2"
                fill="transparent"
                strokeDasharray="4 6"
                opacity="0.35"
              />
              <defs>
                <linearGradient id="goldGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#caa980" />
                  <stop offset="100%" stopColor="#8a5100" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Middle counter-rotating customized segmented sweeps */}
            <motion.svg
              className="absolute w-36 h-32"
              viewBox="0 0 100 100"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            >
              {/* Core sweeping arc */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#8a5100"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray="45 150"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Secondary secondary thin trail arc */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#caa980"
                strokeWidth="1.2"
                fill="transparent"
                strokeDasharray="18 100"
                strokeLinecap="round"
                opacity="0.4"
              />
            </motion.svg>

            {/* Double ring: Fast internal rotating ring with high frequency radar gaps */}
            <motion.svg
              className="absolute w-28 h-28"
              viewBox="0 0 100 100"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
            >
              <circle
                cx="50"
                cy="50"
                r="30"
                stroke="#caa980"
                strokeWidth="1"
                fill="transparent"
                strokeDasharray="80 10 10 10"
                opacity="0.6"
              />
            </motion.svg>

            {/* Central locking coordinate anchor representing luxury initial L */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
              className="relative z-10 w-16 h-16 rounded-full bg-[#110c08] border border-[#8a5100]/40 flex items-center justify-center shadow-[0_0_20px_rgba(138,81,0,0.15)]"
            >
              {/* Outer micro-radar wave */}
              <motion.div
                animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-[#caa980]/50"
              />
              
              {/* The spinning ring lock indicator */}
              <div className="absolute inset-1 rounded-full border-t-2 border-b-2 border-transparent border-l-2 border-r-2 border-[#caa980]/30 animate-spin" />

              <span className="text-white font-sans font-black text-xl tracking-[0.2em] pl-1 select-none">
                L
              </span>
            </motion.div>
          </div>

          {/* Core Brand Header & Telemetry */}
          <div className="space-y-3 mt-6">
            <motion.h1
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.45em", opacity: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-[0.45em]"
            >
              LUXE
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.55em] text-[#caa980]/80 bg-gradient-to-r from-transparent via-[#caa980]/10 to-transparent py-1 px-6 select-none"
            >
              AI Couture & Exquisite Analytics
            </motion.p>
          </div>

          {/* AR target telemetry metrics or system state */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="pt-8 flex flex-col items-center gap-1.5"
          >
            <div className="h-[2px] w-36 bg-[#caa980]/15 rounded-full overflow-hidden relative">
              <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-transparent via-[#caa980] to-transparent w-2/3 rounded-full animate-shimmer" />
            </div>
            
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8a5100] animate-ping" />
              <span className="text-[9px] font-mono font-medium text-[#caa980] uppercase tracking-[0.3em] block animate-pulse-soft">
                locking couture state ...
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (isLoadingSkeleton) {
    return (
      <div className="bg-[#fff8f5] min-h-screen text-[#231a11] font-sans antialiased flex flex-col pt-24">
        {/* Skeleton Header mock */}
        <nav className="fixed top-0 w-full z-50 bg-[#fff8f5]/90 backdrop-blur-md border-b border-[#dbc2ad]/35 py-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 bg-[#dbc2ad]/30 rounded-xl animate-pulse" />
            <div className="h-6 bg-[#dbc2ad]/35 rounded-md w-20 animate-pulse hidden md:block" />
          </div>
          <div className="w-full max-w-lg mx-6 bg-[#dbc2ad]/20 rounded-full h-10 animate-pulse hidden md:block relative overflow-hidden">
             <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#dbc2ad]/30 animate-pulse" />
            <div className="w-8 h-8 rounded-full bg-[#dbc2ad]/30 animate-pulse" />
          </div>
        </nav>

        <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-12">
          {/* Big Hero Banner Slider Skeleton */}
          <div className="bg-white rounded-[32px] p-6 md:p-12 border border-[#dbc2ad]/25 shadow-xs relative overflow-hidden h-[340px] md:h-[420px] flex flex-col justify-end gap-4">
            {/* Soft background shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-50/15 via-[#fff1e7]/35 to-transparent animate-pulse" />
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            <div className="relative space-y-3 max-w-lg z-10">
              <div className="h-4 bg-[#dbc2ad]/45 rounded-md w-1/4 animate-pulse" />
              <div className="h-10 bg-[#dbc2ad]/35 rounded-lg w-3/4 animate-pulse" />
              <div className="h-5 bg-[#dbc2ad]/35 rounded-md w-1/2 animate-pulse" />
              <div className="pt-2">
                <div className="h-11 bg-[#dbc2ad]/25 rounded-xl w-36 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Categories horizontal circle list skeleton */}
          <div className="space-y-4">
            <div className="h-6 bg-[#dbc2ad]/45 rounded-md w-48 animate-pulse" />
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-white border border-[#dbc2ad]/25 p-1 animate-pulse">
                    <div className="w-full h-full rounded-full bg-[#dbc2ad]/20" />
                  </div>
                  <div className="h-3.5 bg-[#dbc2ad]/35 rounded-md w-14 animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          {/* Primary Product Grid Section Skeleton with ProductCardSkeleton */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#dbc2ad]/20 pb-4">
              <div className="space-y-2">
                <div className="h-6 bg-[#dbc2ad]/45 rounded-md w-56 animate-pulse" />
                <div className="h-4 bg-[#dbc2ad]/35 rounded-md w-36 animate-pulse" />
              </div>
              <div className="h-10 bg-[#dbc2ad]/25 rounded-xl w-24 animate-pulse" />
            </div>

            {/* Grid of 4 beautiful skeletons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <ProductCardSkeleton count={4} layout="grid" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen text-[#231a11] font-sans antialiased flex flex-col pt-24 selection:bg-[#fff1e7]">
      {/* Dynamic Header */}
      <Header
        currentView={currentView}
        setView={setView}
        setViewWithScroll={setViewWithScroll}
        cart={cart}
        setCheckoutOpen={(open) => setViewWithScroll(open ? 'checkout' : 'home')}
        onSignInClick={() => setViewWithScroll('login')}
        userEmail={userEmail}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />

      {/* Main viewport area routing view screens */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-0">
        {currentView === 'home' && (
          <HomeView
            products={products}
            onSelectProduct={handleSelectProduct}
            setView={setViewWithScroll}
            onAddToCart={(p) => handleAddToCart(p, 1)}
          />
        )}

        {currentView === 'best-sellers' && (
          <ProductsView
            products={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            setView={setViewWithScroll}
            products={products}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            setView={setViewWithScroll}
            onPlaceOrderSuccess={handlePlaceOrderSuccess}
          />
        )}

        {currentView === 'orders' && (
          <OrderHistoryView
            orders={orders}
            onReorder={handleReorder}
            onSelectProductById={handleSelectProductById}
            userEmail={userEmail}
            setView={setViewWithScroll}
          />
        )}

        {currentView === 'login' && (
          <AuthView
            initialMode="login"
            onAuthSuccess={handleAuthSuccess}
            setView={setViewWithScroll}
          />
        )}

        {currentView === 'signup' && (
          <AuthView
            initialMode="signup"
            onAuthSuccess={handleAuthSuccess}
            setView={setViewWithScroll}
          />
        )}

        {currentView === 'admin' && (
          <AdminPanel
            products={products}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            setView={setViewWithScroll}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </main>

      {/* Corporate Luxury Footer */}
      <footer className="w-full py-12 px-6 md:px-10 bg-white border-t border-[#dbc2ad]/35 mt-16 text-xs md:text-sm text-[#554434] print:hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand left area */}
          <div className="col-span-2 space-y-4">
            <span
              onClick={() => setViewWithScroll('home')}
              className="font-display text-xl font-bold text-[#8a5100] hover:opacity-85 cursor-pointer inline-block"
            >
              LUXE
            </span>
            <p className="leading-relaxed max-w-md text-[#887361] font-medium">
              LUXE is created and designed by S.Kishorekumar of Hindusthan College of Engineering, Perundurai, Ingur. This is a premium e-commerce AI chatbot website portfolio showcasing exquisite retail design and intelligent analytics.
            </p>
            <div className="text-[11px] text-[#887361]/80 font-bold pt-2">
              © 2026 LUXE Premium Retailers. All rights reserved.
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-[#231a11] text-xs">
              Company
            </h4>
            <ul className="space-y-2 font-medium text-[#554434] text-[11px] md:text-xs">
              <li>
                <a href="#careers" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Careers
                </a>
              </li>
              <li>
                <a href="#sustainability" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#accessibility" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display font-bold uppercase tracking-wider text-[#231a11] text-xs">
              Support
            </h4>
            <ul className="space-y-2 font-medium text-[#554434] text-[11px] md:text-xs">
              <li>
                <a href="#help" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-[#ff9900] transition-colors leading-relaxed">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* LUXE AI Chatbot integrated assistant */}
      <AIChatBot products={products} />
    </div>
  );
}
