import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, Droplets, Waves, Leaf, ShieldCheck, ArrowRight, ArrowLeft, MousePointer2, Instagram, Twitter, Facebook, Mountain, Filter, Thermometer, Activity, Zap, Award, Truck, Factory, Lock, User, Phone, Loader2, Image as ImageIcon, FileCheck, Maximize2, MapPin, Mail, Clock } from 'lucide-react';

const EkaayuApp = () => {
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false); 
  const [shopFormData, setShopFormData] = useState({ name: '', mobile: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isComingSoonModalOpen, setIsComingSoonModalOpen] = useState(false);
  const [comingSoonTitle, setComingSoonTitle] = useState('');

  const [previewCert, setPreviewCert] = useState(null);
  const videoRef = useRef(null);

  // --- Data: Product Details ---
  const productData = {
    still: {
      id: 'still',
      name: 'Ekaayu Still',
      status: 'available',
      tagline: 'Pure Serenity in Every Sip',
      description: 'Our signature Still Water is processed through our state-of-the-art water treatment plant. Carefully purified to remove impurities while retaining essential balance, it offers a crisp, clean taste perfect for daily hydration.',
      accentColor: '#0ea5e9', 
      bgGradient: 'from-[#e0f2fe] to-[#FAFAF9]',
      ph: '7.4',
      minerals: ['Calcium', 'Magnesium', 'Potassium'],
      process: [
        { icon: Factory, title: 'Treatment', desc: 'Processed in our advanced water treatment facility.' },
        { icon: Filter, title: 'Purification', desc: 'Multi-stage filtration ensures absolute clarity.' },
        { icon: Truck, title: 'Home Delivery', desc: 'Delivered directly to your doorstep in sanitized campers.' }
      ]
    },
    sparkling: {
      id: 'sparkling',
      name: 'Ekaayu Sparkling',
      status: 'coming_soon',
      tagline: 'Effervescence Dancing on the Palate',
      description: 'We take our purified Still Water and gently infuse it with natural carbonation. The result is a fine, delicate bubble that cleanses the palate without overpowering it. Perfect for pairing with fine cuisine.',
      accentColor: '#0d9488', 
      bgGradient: 'from-[#ccfbf1] to-[#FAFAF9]',
      ph: '5.5',
      minerals: ['Bicarbonates', 'Sodium', 'Chloride'],
      process: [
        { icon: Thermometer, title: 'Chilling', desc: 'Water is cooled to 4°C to hold carbonation.' },
        { icon: Waves, title: 'Infusion', desc: 'Natural CO2 is gently folded into the water.' },
        { icon: Award, title: 'Balance', desc: 'Tested for the perfect bubble size and texture.' }
      ]
    },
    alkaline: {
      id: 'alkaline',
      name: 'Ekaayu Alkaline+',
      status: 'coming_soon',
      tagline: 'Restore Your Natural Balance',
      description: 'Designed for the active lifestyle, Alkaline+ is enhanced with electrolytes and ionized to achieve a pH of 9.0+. It helps neutralize acidity in the body and provides superior hydration for recovery.',
      accentColor: '#4f46e5', 
      bgGradient: 'from-[#e0e7ff] to-[#FAFAF9]',
      ph: '9.0+',
      minerals: ['Ionic Calcium', 'Selenium', 'Silica'],
      process: [
        { icon: Filter, title: 'Purification', desc: 'Micro-filtration removes all impurities.' },
        { icon: Zap, title: 'Ionization', desc: 'Electrolysis raises the pH level naturally.' },
        { icon: Activity, title: 'Enrichment', desc: 'Essential minerals are added for vitality.' }
      ]
    }
  };

  const certifications = [
    { 
      id: 1, 
      name: 'ISO 9001:2015', 
      issuer: 'United Accreditation Management Licensing Services', 
      detail: 'Cert No: INQ/AN-25361/129339/1125',
      expiry: 'Expires: 18-11-2028',
      image: '/iso-certification.jpg', 
      icon: Award 
    },
    { 
      id: 2, 
      name: 'FSSAI Certified', 
      issuer: 'Food Safety and Standards Authority of India', 
      detail: 'License No: XXXXXXXXXXXXXX', 
      image: 'https://images.unsplash.com/photo-1632762349033-28773c3ee679?q=80&w=2070&auto=format&fit=crop', 
      icon: ShieldCheck 
    },
  ];

  // --- Data: Gallery Albums (Using uploaded files) ---
  const galleryImages = [
    { src: '/IMG_1463.jpg', caption: 'Ekaayu Moments' },
    { src: '/IMG_1467.jpg', caption: 'Pure Hydration' },
    { src: '/IMG_1469.jpg', caption: 'Refreshing Life' },
    { src: '/IMG_1470.jpg', caption: 'Quality Assured' },
    { src: '/IMG_1471.jpg', caption: 'Daily Essentials' },
    { src: '/IMG_1472.jpg', caption: 'Ekaayu Production' },
    { src: '/IMG_1474.jpg', caption: 'Bottled Purity' },
    { src: '/IMG_1477.jpg', caption: 'Ready for Delivery' },
    { src: '/IMG_1468.jpg', caption: 'Customer Love' },
    { src: '/IMG_1488.jpg', caption: 'The Ekaayu Team' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      if (currentView === 'home') {
        const sections = ['home', 'story', 'products', 'gallery', 'certifications', 'sustainability', 'contact'];
        const current = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top >= -300 && rect.top <= 400;
          }
          return false;
        });
        if (current) setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  useEffect(() => {
    if (currentView !== 'home') return; 

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
          } else if (videoRef.current) {
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, [currentView]);

  const handleNavigate = (target) => {
    if (currentView === 'product') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(target);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(target);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleProductClick = (productId) => {
    const product = productData[productId];
    if (product.status === 'coming_soon') {
      return; 
    }
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const handleShopSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzZXmFVd6n_YShOHDRxOaz9G_9hLTHyKucxs1HfS3d9e0gSnrV1AsRcIm0B2MunmK_w0A/exec"; 

    try {
        // Send data as URL-encoded parameters (not FormData)
        const params = new URLSearchParams({
            'name': shopFormData.name,
            'mobile': shopFormData.mobile
        });

        console.log('Submitting form with data:', { name: shopFormData.name, mobile: shopFormData.mobile });

        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Required for Google Apps Script web apps
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString()
        });

        // Note: With no-cors mode, we won't get a response, but data should still be sent
        console.log('Form submitted successfully');

        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        setTimeout(() => {
            setIsShopModalOpen(false);
            setSubmitSuccess(false);
            setShopFormData({ name: '', mobile: '' });
        }, 2000);

    } catch (error) {
        console.error("Error submitting form", error);
        alert("Something went wrong. Please try again.");
        setIsSubmitting(false);
    }
  }, [shopFormData]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setShopFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const Navigation = () => (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled || currentView === 'product' ? 'bg-[#FAFAF9]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToHome}>
          <div className="relative w-8 h-8">
              <svg viewBox="0 0 24 24" fill="currentColor" className={`${currentView === 'product' ? 'text-[#0C4A6E]' : 'text-[#0284c7]'} w-full h-full drop-shadow-lg`}>
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fillOpacity="0"/>
                <path d="M12.0001 2.5C12.0001 2.5 5.50009 10.5 5.50009 14.5C5.50009 18.0899 8.41024 21 12.0001 21C15.5899 21 18.5001 18.0899 18.5001 14.5C18.5001 10.5 12.0001 2.5 12.0001 2.5Z" className="fill-current"/>
              </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight text-[#0C4A6E]">Ekaayu</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Story', 'Products', 'Gallery', 'Certifications', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => handleNavigate(item.toLowerCase())}
              className={`text-sm font-medium uppercase tracking-widest transition-colors relative group ${activeSection === item.toLowerCase() ? 'text-[#0284c7]' : 'text-[#0C4A6E] hover:text-[#0284c7]'}`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#0284c7] transition-all ${activeSection === item.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
          ))}
          <button 
            onClick={() => setIsShopModalOpen(true)}
            className="px-6 py-2 bg-[#0C4A6E] text-[#FAFAF9] rounded-full text-sm font-semibold hover:bg-[#0284c7] transition-all transform hover:scale-105 shadow-lg shadow-blue-900/20"
          >
            Shop Now
          </button>
        </div>

        <button className="md:hidden text-[#0C4A6E]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className={`fixed inset-0 bg-[#FAFAF9] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {['Home', 'Story', 'Products', 'Gallery', 'Certifications', 'Contact'].map((item) => (
          <button 
            key={item}
            onClick={() => handleNavigate(item.toLowerCase())}
            className="text-3xl font-light text-[#0C4A6E] hover:text-[#0284c7]"
          >
            {item}
          </button>
        ))}
        <button 
          onClick={() => { setIsMobileMenuOpen(false); setIsShopModalOpen(true); }}
          className="text-3xl font-bold text-[#0284c7]"
        >
          Shop Now
        </button>
      </div>
    </nav>
  );

  const ProductDetailView = ({ product }) => (
    <div className="pt-24 min-h-screen animate-fade-in-up">
      <section className={`relative py-20 overflow-hidden bg-gradient-to-b ${product.bgGradient}`}>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <Waves className="w-full h-full text-current" style={{ color: product.accentColor }} />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <button 
            onClick={handleBackToHome}
            className="mb-8 flex items-center gap-2 text-[#0C4A6E] font-semibold hover:gap-4 transition-all"
          >
            <ArrowLeft size={20} /> Back to Collection
          </button>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/60 backdrop-blur text-xs font-bold tracking-widest uppercase" style={{ color: product.accentColor }}>
                Premium Collection
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-[#0C4A6E] leading-tight">
                {product.name}
              </h1>
              <h2 className="text-2xl md:text-3xl font-light text-[#0C4A6E]/80 italic">
                {product.tagline}
              </h2>
              <p className="text-lg leading-relaxed text-[#0C4A6E]/70">
                {product.description}
              </p>
              
              <div className="pt-8 flex gap-4">
                <button 
                  onClick={() => setIsShopModalOpen(true)}
                  className="px-8 py-4 text-white rounded-full text-lg font-bold shadow-xl transition-transform hover:scale-105"
                  style={{ backgroundColor: product.accentColor }}
                >
                  Order Now
                </button>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-64 h-[500px] bg-white/30 backdrop-blur-sm rounded-[4rem] border border-white/50 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/80 to-transparent h-1/2"></div>
                <div className="text-center z-10">
                  <Droplets size={64} style={{ color: product.accentColor }} className="mx-auto mb-4 opacity-80" />
                  <span className="text-2xl font-bold text-[#0C4A6E] tracking-widest uppercase rotate-90 inline-block origin-center transform translate-y-12">
                    Ekaayu
                  </span>
                </div>
                <div 
                  className="absolute bottom-0 left-0 w-full h-3/4 opacity-30 animate-pulse"
                  style={{ backgroundColor: product.accentColor }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-[#0C4A6E] mb-4">Our Process</h3>
            <div className="w-16 h-1 bg-[#0C4A6E]/10 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-[#0C4A6E]/10 -z-0"></div>

            {product.process.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                <div 
                  className="w-24 h-24 rounded-full bg-[#FAFAF9] border-2 flex items-center justify-center mb-6 shadow-sm transition-all group-hover:scale-110 group-hover:shadow-md"
                  style={{ borderColor: product.accentColor }}
                >
                  <step.icon size={32} style={{ color: product.accentColor }} />
                </div>
                <h4 className="text-xl font-bold text-[#0C4A6E] mb-2">{step.title}</h4>
                <p className="text-[#0C4A6E]/60 max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FAFAF9]">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-[#0C4A6E]/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-[#0C4A6E] mb-6">Vital Composition</h3>
                <ul className="space-y-4">
                  <li className="flex items-center justify-between border-b border-[#0C4A6E]/10 pb-2">
                    <span className="font-medium text-[#0C4A6E]/70">pH Level</span>
                    <span className="font-bold text-2xl" style={{ color: product.accentColor }}>{product.ph}</span>
                  </li>
                  {product.minerals.map((mineral, idx) => (
                    <li key={idx} className="flex items-center justify-between border-b border-[#0C4A6E]/10 pb-2">
                      <span className="font-medium text-[#0C4A6E]/70">{mineral}</span>
                      <ShieldCheck size={18} className="text-green-500" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0C4A6E] rounded-2xl p-8 text-[#FAFAF9] relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4">Why Choose {product.name}?</h4>
                  <p className="opacity-80 leading-relaxed mb-6">
                    Perfectly balanced for hydration and taste. Processed to the highest standards and delivered fresh to your home.
                  </p>
                  <div className="flex items-center gap-2 font-bold text-[#38bdf8]">
                    <Award size={20} /> Premium Quality Guaranteed
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#38bdf8] rounded-full blur-2xl opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const closeModal = useCallback(() => {
    setIsShopModalOpen(false);
  }, []);

  const ShopModal = !isShopModalOpen ? null : (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0C4A6E]/50 backdrop-blur-sm" onClick={closeModal}></div>
      <div className="bg-white rounded-3xl p-8 w-full max-w-md relative z-10 shadow-2xl">
        <button 
          onClick={closeModal}
          className="absolute top-4 right-4 text-[#0C4A6E]/50 hover:text-[#0C4A6E]"
        >
          <X size={24} />
        </button>
        
        {submitSuccess ? (
           <div className="text-center py-8">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <ShieldCheck size={32} />
             </div>
             <h3 className="text-2xl font-bold text-[#0C4A6E] mb-2">Request Received!</h3>
             <p className="text-[#0C4A6E]/70">We will contact you shortly to confirm your delivery.</p>
           </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <span className="text-[#0284c7] font-bold tracking-widest uppercase text-xs">Get Started</span>
              <h3 className="text-2xl font-bold text-[#0C4A6E]">Experience Purity</h3>
              <p className="text-[#0C4A6E]/60 mt-2 text-sm">Enter your details and our team will reach out to schedule your camper delivery.</p>
            </div>

            <form onSubmit={handleShopSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#0C4A6E] pl-1">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0C4A6E]/40" />
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={shopFormData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe" 
                    className="w-full pl-11 pr-4 py-3 bg-[#FAFAF9] rounded-xl border border-[#0C4A6E]/10 focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7] outline-none text-[#0C4A6E]"
                    autoComplete="name"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#0C4A6E] pl-1">Mobile Number</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0C4A6E]/40" />
                  <input 
                    type="tel" 
                    name="mobile"
                    required
                    value={shopFormData.mobile}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210" 
                    className="w-full pl-11 pr-4 py-3 bg-[#FAFAF9] rounded-xl border border-[#0C4A6E]/10 focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7] outline-none text-[#0C4A6E]"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-[#0C4A6E] text-white rounded-xl font-bold text-lg hover:bg-[#0284c7] transition-all shadow-lg shadow-blue-900/10 mt-4 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>Processing <Loader2 size={20} className="animate-spin" /></>
                ) : 'Request Call Back'}
              </button>
              
              <p className="text-xs text-center text-[#0C4A6E]/40 mt-4 flex items-center justify-center gap-1">
                <Lock size={12} /> Your information is secure.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );

  // New Full Gallery Modal Component
  const FullGalleryModal = () => (
    <div className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-all duration-300 ${isGalleryModalOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsGalleryModalOpen(false)}></div>
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto flex flex-col">
        <div className="flex justify-end p-4">
            <button 
            onClick={() => setIsGalleryModalOpen(false)}
            className="text-white hover:text-gray-300 transition-colors"
            >
            <X size={32} />
            </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pb-8">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Full Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages.map((img, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden aspect-square group shadow-2xl relative">
                        <img 
                          src={img.src} 
                          alt={img.caption} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                           <p className="text-white font-medium">{img.caption}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );

  const CertModal = () => (
    <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4 transition-all duration-300 ${previewCert ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setPreviewCert(null)}></div>
      <div className="relative z-10 max-w-4xl w-full h-[80vh] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col">
        <button 
          onClick={() => setPreviewCert(null)}
          className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-all backdrop-blur-md"
        >
          <X size={24} />
        </button>
        
        {previewCert && (
          <div className="flex-1 flex items-center justify-center bg-black relative">
             <img src={previewCert.image} alt={previewCert.name} className="max-w-full max-h-full object-contain" />
             <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h3 className="text-xl font-bold">{previewCert.name}</h3>
                <p className="text-sm opacity-80">{previewCert.detail}</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );

  const ComingSoonModal = !isComingSoonModalOpen ? null : (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0C4A6E]/50 backdrop-blur-sm" onClick={() => setIsComingSoonModalOpen(false)}></div>
      <div className="bg-white rounded-3xl p-8 w-full max-w-md relative z-10 shadow-2xl">
        <button 
          onClick={() => setIsComingSoonModalOpen(false)}
          className="absolute top-4 right-4 text-[#0C4A6E]/50 hover:text-[#0C4A6E]"
        >
          <X size={24} />
        </button>
        
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-[#e0f2fe] text-[#0284c7] rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock size={32} />
          </div>
          <h3 className="text-2xl font-bold text-[#0C4A6E] mb-2">{comingSoonTitle}</h3>
          <p className="text-[#0C4A6E]/70 mb-6">We're working on something amazing! This feature will be available soon.</p>
          <button
            onClick={() => setIsComingSoonModalOpen(false)}
            className="px-6 py-3 bg-[#0C4A6E] text-white rounded-full text-sm font-semibold hover:bg-[#0284c7] transition-all"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );

  const LandingPageContent = () => (
    <>
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute top-0 left-0 w-full h-full object-cover opacity-[0.55] mix-blend-multiply filter contrast-110 saturate-100"
          >
            <source src="https://videos.pexels.com/video-files/7513671/7513671-uhd_3840_2160_24fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF9]/10 via-transparent to-[#FAFAF9]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-[#0284c7]/30 bg-white/50 backdrop-blur-sm text-[#0284c7] text-xs font-bold tracking-[0.2em] uppercase animate-fade-in-up">
            Pure Living
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.9] text-[#0C4A6E] animate-fade-in-up delay-100 drop-shadow-sm">
            Flow with <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0C4A6E] to-[#0284c7]">Nature</span>
          </h1>
          <p className="text-lg md:text-xl text-[#0C4A6E]/80 max-w-2xl mx-auto mb-12 font-medium leading-relaxed animate-fade-in-up delay-200">
            Ekaayu brings you water in its purest form. Enriched with minerals, balanced by nature, designed for life.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <button 
              onClick={() => handleNavigate('products')}
              className="px-8 py-4 bg-[#0C4A6E] text-white rounded-full text-lg font-semibold hover:bg-[#0284c7] transition-all shadow-xl shadow-blue-900/20 hover:shadow-blue-500/30 flex items-center gap-2 group"
            >
              Discover Purity <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
            <button 
              onClick={() => handleNavigate('story')}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm border border-[#e5e5e5] text-[#0C4A6E] rounded-full text-lg font-semibold hover:bg-[#f5f5f5] transition-all flex items-center gap-2"
            >
              Watch Our Story
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-bounce">
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
          <MousePointer2 size={16} />
        </div>
      </section>

      <div className="w-full h-24 overflow-hidden relative bg-[#0284c7]">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="flex items-center h-full whitespace-nowrap animate-scroll text-white/90 font-bold text-4xl tracking-tight">
          <span className="mx-8">HYDRATION REIMAGINED</span> • 
          <span className="mx-8">PREMIUM TREATED WATER</span> • 
          <span className="mx-8">BALANCED pH</span> • 
          <span className="mx-8">SUSTAINABLE BOTTLES</span> • 
          <span className="mx-8">EKAAYU LIFE</span> •
          <span className="mx-8">HYDRATION REIMAGINED</span> • 
          <span className="mx-8">PREMIUM TREATED WATER</span> • 
          <span className="mx-8">BALANCED pH</span> • 
          <span className="mx-8">SUSTAINABLE BOTTLES</span> • 
          <span className="mx-8">EKAAYU LIFE</span> •
        </div>
      </div>

      <section id="story" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative group">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-2xl">
                <img 
                  src="/water-source.jpg" 
                  alt="Water Source" 
                  className="w-full h-full object-cover rounded-[2rem]" 
                  onError={(e) => {
                    console.error('Failed to load water-source.jpg');
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-xs transform group-hover:-translate-y-2 transition-transform duration-500 z-20">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-[#e0f2fe] rounded-full text-[#0284c7]"><ShieldCheck size={20}/></div>
                    <span className="font-bold text-[#0C4A6E]">ISO Certified</span>
                  </div>
                  <p className="text-sm text-[#0C4A6E]/70">Processed in a certified facility ensuring zero contamination.</p>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 text-[#0C4A6E]">
                More than just <br/>
                <span className="italic text-[#0284c7]">water.</span>
              </h2>
              <div className="space-y-6 text-lg text-[#0C4A6E]/80 font-light leading-relaxed">
                <p>
                  At Ekaayu, we believe water is the essence of life. Our process begins with meticulously purifying water in our world-class water treatment facility to ensure absolute clarity and safety before it reaches you.
                </p>
                <p>
                  Every bottle of Ekaayu captures this dedication to quality, delivering essential minerals and electrolytes exactly as intended. No additives, just pure, refreshing water delivered fresh to your door.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <h4 className="text-3xl font-bold text-[#0284c7] mb-2">7.8+</h4>
                  <p className="text-sm uppercase tracking-wider font-semibold opacity-60">Natural pH</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#0284c7] mb-2">0%</h4>
                  <p className="text-sm uppercase tracking-wider font-semibold opacity-60">Additives</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full text-[#0284c7]" fill="currentColor">
            <path d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="text-[#0284c7] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Collection</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0C4A6E]">The Ekaayu Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-[#FAFAF9] rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-[#bae6fd]">
              <div className="h-48 w-full bg-gradient-to-br from-[#e0f2fe] to-[#f0f9ff] rounded-2xl mb-8 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute w-24 h-48 bg-white/30 skew-x-12 blur-lg -left-10 group-hover:left-full transition-all duration-1000 ease-in-out"></div>
                 <Droplets className="text-[#0ea5e9] w-16 h-16" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#0C4A6E]">Still Water</h3>
              <p className="text-[#0C4A6E]/70 mb-6">Smooth, crisp, and refreshing. Perfect for daily hydration and fine dining pairing.</p>
              <button 
                onClick={() => handleProductClick('still')}
                className="inline-flex items-center text-[#0284c7] font-semibold group-hover:gap-2 transition-all"
              >
                View Details <ArrowRight size={16} className="ml-1"/>
              </button>
            </div>

            <div className="group relative bg-[#FAFAF9] rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-[#bae6fd]">
              <div className="h-48 w-full bg-gradient-to-br from-[#ccfbf1] to-[#f0fdfa] rounded-2xl mb-8 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute w-24 h-48 bg-white/30 skew-x-12 blur-lg -left-10 group-hover:left-full transition-all duration-1000 ease-in-out"></div>
                 <Waves className="text-[#0d9488] w-16 h-16" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#0C4A6E]">Sparkling</h3>
              <p className="text-[#0C4A6E]/70 mb-6">Gently carbonated with fine bubbles that dance on the palate. A sophisticated choice.</p>
              
              <div className="mt-4 inline-block px-3 py-1 bg-[#0d9488]/10 text-[#0d9488] text-xs font-bold uppercase tracking-wider rounded-full">
                Coming Soon
              </div>
              <div className="mt-2 text-sm text-[#0C4A6E]/40 italic">Currently under process</div>
              <button disabled className="hidden">Details</button>
            </div>

            <div className="group relative bg-[#FAFAF9] rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-[#bae6fd]">
              <div className="h-48 w-full bg-gradient-to-br from-[#e0e7ff] to-[#eef2ff] rounded-2xl mb-8 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute w-24 h-48 bg-white/30 skew-x-12 blur-lg -left-10 group-hover:left-full transition-all duration-1000 ease-in-out"></div>
                 <Leaf className="text-[#4f46e5] w-16 h-16" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#0C4A6E]">Alkaline+</h3>
              <p className="text-[#0C4A6E]/70 mb-6">Enhanced pH level of 9.0+ for those seeking balance and superior hydration recovery.</p>
              
              <div className="mt-4 inline-block px-3 py-1 bg-[#4f46e5]/10 text-[#4f46e5] text-xs font-bold uppercase tracking-wider rounded-full">
                Coming Soon
              </div>
              <div className="mt-2 text-sm text-[#0C4A6E]/40 italic">Currently under process</div>
              <button disabled className="hidden">Details</button>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24 bg-[#FAFAF9] relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#0284c7] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Visual Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0C4A6E]">Life at Ekaayu</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.slice(0, 6).map((img, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3] cursor-pointer">
                <img 
                  src={img.src} 
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C4A6E]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-bold text-lg">{img.caption}</p>
                    <div className="w-8 h-1 bg-[#0284c7] mt-2 rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
             <button 
                onClick={() => setIsGalleryModalOpen(true)}
                className="inline-flex items-center gap-2 text-[#0284c7] font-semibold hover:gap-3 transition-all uppercase tracking-widest text-sm"
             >
                View Full Gallery <ArrowRight size={16} />
             </button>
          </div>
        </div>
      </section>

      <section id="certifications" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0C4A6E] mb-6">Certified Quality</h2>
            <p className="text-[#0C4A6E]/70 text-lg leading-relaxed max-w-2xl mx-auto">
              Our commitment to purity is backed by stringent global standards. Click on any certificate to view the official document.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {certifications.map((cert, idx) => (
              <div key={cert.id} 
                onClick={() => setPreviewCert(cert)}
                className="bg-[#FAFAF9] rounded-2xl p-6 border border-[#0C4A6E]/5 hover:border-[#0ea5e9]/30 transition-all hover:shadow-lg group cursor-pointer flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                   <div className="flex items-center gap-3">
                     <div className="p-2 bg-[#e0f2fe] text-[#0ea5e9] rounded-lg">
                       <cert.icon size={24} />
                     </div>
                     <h4 className="text-xl font-bold text-[#0C4A6E]">{cert.name}</h4>
                   </div>
                   <div className="bg-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-[#0C4A6E]/40 border">Verified</div>
                </div>
                
                <div className="mb-4 flex-grow">
                  <p className="text-sm text-[#0C4A6E]/60">{cert.issuer}</p>
                  {cert.detail && <p className="text-xs font-mono text-[#0C4A6E]/50 mt-1">{cert.detail}</p>}
                  {cert.expiry && <p className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1"><ShieldCheck size={12}/> {cert.expiry}</p>}
                </div>

                <div className="relative h-48 bg-white rounded-lg overflow-hidden border border-[#0C4A6E]/10 group-hover:border-[#0ea5e9]/30 transition-colors">
                   <img src={cert.image} alt={cert.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                   
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <span className="bg-white/20 text-white px-4 py-2 rounded-full backdrop-blur-md flex items-center gap-2 text-sm font-bold border border-white/30">
                        <Maximize2 size={16} /> View Certificate
                      </span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sustainability" className="py-24 bg-[#0C4A6E] text-[#FAFAF9] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
           <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#0284c7] rounded-full filter blur-[100px] opacity-30"></div>
           <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#38bdf8] rounded-full filter blur-[100px] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="flex flex-col items-center">
            <Leaf className="w-12 h-12 mx-auto mb-6 text-[#38bdf8]" />
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Commitment to Purity</h2>
            <p className="text-xl md:text-2xl opacity-80 max-w-3xl mx-auto mb-12 font-light">
              Every drop is processed through our advanced high-quality water treatment plant and undergoes rigorous testing to ensure it remains pristine. We deliver absolute purity, sealed for you.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => setIsShopModalOpen(true)}
                className="px-10 py-5 bg-[#FAFAF9] text-[#0C4A6E] rounded-full text-lg font-bold hover:bg-[#38bdf8] hover:text-white transition-all transform hover:scale-105 shadow-2xl"
              >
                Join the Movement
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#0284c7] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Locate Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0C4A6E]">Find Ekaayu Near You</h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-stretch rounded-3xl overflow-hidden shadow-2xl bg-[#FAFAF9] border border-[#0C4A6E]/5">
            <div className="w-full lg:w-2/3 min-h-[400px] relative group overflow-hidden">
              <a 
                href="https://maps.app.goo.gl/X265R6Ty54JVQ5HB7"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-30"
                aria-label="View on Google Maps"
              ></a>
              <iframe 
                src="https://maps.google.com/maps?q=Ekaayu%20Premium%20Water%20Ghatabillod&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                className="absolute inset-0 w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-500 pointer-events-none"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ekaayu Location Map"
              ></iframe>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 pb-12">
                 <div className="relative flex flex-col items-center">
                    <div className="w-12 h-12 bg-[#0C4A6E] rounded-full flex items-center justify-center text-white shadow-2xl animate-bounce relative z-20">
                       <MapPin size={24} fill="currentColor" />
                    </div>
                    <div className="w-4 h-4 bg-[#0C4A6E] rotate-45 -mt-2 z-10"></div>
                    <div className="w-3 h-1.5 bg-black/20 rounded-full blur-[2px] mt-8 animate-pulse"></div>
                 </div>
              </div>
            </div>

            <div className="w-full lg:w-1/3 p-10 flex flex-col justify-center bg-white lg:border-l border-[#0C4A6E]/5">
              <h3 className="text-2xl font-bold text-[#0C4A6E] mb-8">Headquarters</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#e0f2fe] text-[#0ea5e9] rounded-full shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0C4A6E] text-lg">Address</h4>
                    <p className="text-[#0C4A6E]/70 mt-1 leading-relaxed">
                      101 Trimurti Nagar<br/>
                      Ghatabillod, 454773<br/>
                      India
                    </p>
                    <a 
                      href="https://maps.app.goo.gl/X265R6Ty54JVQ5HB7" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-sm font-bold text-[#0284c7] hover:underline"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#ccfbf1] text-[#0d9488] rounded-full shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0C4A6E] text-lg">Contact</h4>
                    <p className="text-[#0C4A6E]/70 mt-1">contact@ekaayu.com</p>
                    <p className="text-[#0C4A6E]/70">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#e0e7ff] text-[#4f46e5] rounded-full shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0C4A6E] text-lg">Hours</h4>
                    <p className="text-[#0C4A6E]/70 mt-1">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    <p className="text-[#0C4A6E]/70">Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#0C4A6E] font-sans selection:bg-[#38BDF8] selection:text-white overflow-x-hidden">
      <Navigation />
      {ShopModal}
      <FullGalleryModal />
      <CertModal />
      {ComingSoonModal}
      
      {currentView === 'home' ? (
        <LandingPageContent />
      ) : (
        <ProductDetailView product={selectedProduct} />
      )}

      {/* --- Footer (Shared) --- */}
      <footer className="bg-[#0f172a] text-slate-300 py-16 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-6 h-6 rounded-full bg-[#0284c7]"></div>
                 <span className="text-2xl font-bold text-white">Ekaayu</span>
              </div>
              <p className="text-sm leading-relaxed opacity-70">
                Premium hydration sourced from the heart of nature. Elevate your daily ritual with Ekaayu.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-20">
              <div>
                <h4 className="text-white font-bold mb-4">Shop</h4>
                <ul className="space-y-2 text-sm">
                  <li onClick={() => handleNavigate('products')} className="hover:text-[#38bdf8] cursor-pointer">All Water</li>
                  <li 
                    onClick={() => {
                      setComingSoonTitle('Subscription Coming Soon');
                      setIsComingSoonModalOpen(true);
                    }}
                    className="hover:text-[#38bdf8] cursor-pointer"
                  >
                    Subscription
                  </li>
                  <li 
                    onClick={() => {
                      setComingSoonTitle('Accessories Coming Soon');
                      setIsComingSoonModalOpen(true);
                    }}
                    className="hover:text-[#38bdf8] cursor-pointer"
                  >
                    Accessories
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li onClick={() => handleNavigate('story')} className="hover:text-[#38bdf8] cursor-pointer">Our Story</li>
                  <li onClick={() => handleNavigate('gallery')} className="hover:text-[#38bdf8] cursor-pointer">Gallery</li>
                  <li onClick={() => handleNavigate('certifications')} className="hover:text-[#38bdf8] cursor-pointer">Certifications</li>
                  <li onClick={() => handleNavigate('sustainability')} className="hover:text-[#38bdf8] cursor-pointer">Sustainability</li>
                  <li onClick={() => handleNavigate('contact')} className="hover:text-[#38bdf8] cursor-pointer">Contact</li>
                </ul>
              </div>
              <div>
                 <h4 className="text-white font-bold mb-4">Social</h4>
                 <div className="flex gap-4">
                    <Instagram size={20} className="hover:text-[#38bdf8] cursor-pointer"/>
                    <Twitter size={20} className="hover:text-[#38bdf8] cursor-pointer"/>
                    <Facebook size={20} className="hover:text-[#38bdf8] cursor-pointer"/>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs opacity-50">
            <p>&copy; 2025 Ekaayu Premium Water. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
               <span>Privacy Policy</span>
               <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Global CSS for specific animations --- */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
    </div>
  );
};

export default EkaayuApp;