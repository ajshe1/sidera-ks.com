import React, { useEffect, useMemo, useState } from "react";

/* ========= i18n ========= */
const DICT = {
  en: {
    site: "Sidera KS",
    slogan: "Secure Hardware Technology",
    nav: {
      all: "All",
      gaming: "Gaming",
      crypto: "Crypto Security",
      streaming: "Streaming",
      phone: "Phone Gear",
      office: "Office Setup",
    },
    search: "Search products…",
    cart: "Cart",
    profile: "Profile",
    createProfile: "Create Profile",
    editProfile: "Edit Profile",
    heroTitle: "Level up your setup.",
    heroText:
      "Professional-grade security and performance gear. Local warranty and nationwide cash-on-delivery in Kosovo.",
    ctas: { browse: "Browse products", whatsapp: "WhatsApp Order" },
    chips: {
      local: "Local Kosovo Business",
      cod: "Cash on Delivery",
      warranty: "Warranty Backed",
    },
    popular: "Popular",
    viewAll: "View all",
    deliveryLabel: "Delivery",
    deliveryText: "Free over €50",
    returnsLabel: "Returns",
    returnsText: "14-day policy",
    supportLabel: "Support",
    supportText: "WhatsApp 09:00–21:00",
    add: "Add",
    remove: "Remove",
    emptyCart: "Your cart is empty.",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    checkout: "Checkout",
    close: "Close",
    country: "Destination",
    countries: {
      XK: "Kosovo",
      AL: "Albania",
      MK: "North Macedonia",
    },
    shippingNote:
      "We ship to Kosovo, Albania, and North Macedonia. €2 in Kosovo, €5 to Albania/Macedonia.",
    profileForm: {
      title: "Your Profile",
      name: "Full Name",
      phone: "Phone (WhatsApp)",
      email: "Email",
      address: "Street Address",
      city: "City",
      country: "Country",
      save: "Save Profile",
      cancel: "Cancel",
    },
    whatsappOrder: "WhatsApp Order",
    langShort: "EN",
    langPair: "EN/AL",
    contactUs: "Contact us",
  },
  al: {
    site: "Sidera KS",
    slogan: "Teknologji e Pajisjeve të Sigurisë",
    nav: {
      all: "Të gjitha",
      gaming: "Lojërat",
      crypto: "Siguria e Kriptos",
      streaming: "Streaming",
      phone: "Aksesorë Telefoni",
      office: "Zyra",
    },
    search: "Kërko produkte…",
    cart: "Shporta",
    profile: "Profili",
    createProfile: "Krijo Profil",
    editProfile: "Përditëso Profilin",
    heroTitle: "Përmirëso pajisjet e tua.",
    heroText:
      "Pajisje profesionale sigurie dhe performance. Garanci lokale dhe pagesë në dorë në të gjithë Kosovën.",
    ctas: { browse: "Shfleto produktet", whatsapp: "Porosit në WhatsApp" },
    chips: {
      local: "Biznes lokal në Kosovë",
      cod: "Pagesë në dorëzim",
      warranty: "Me garanci",
    },
    popular: "Të preferuarat",
    viewAll: "Shiko të gjitha",
    deliveryLabel: "Dërgesa",
    deliveryText: "Falë për porosi mbi €50",
    returnsLabel: "Kthime",
    returnsText: "Politikë 14-ditore",
    supportLabel: "Suport",
    supportText: "WhatsApp 09:00–21:00",
    add: "Shto",
    remove: "Hiq",
    emptyCart: "Shporta juaj është bosh.",
    subtotal: "Nëntotal",
    shipping: "Transporti",
    total: "Totali",
    checkout: "Vazhdo",
    close: "Mbyll",
    country: "Destinacioni",
    countries: {
      XK: "Kosovë",
      AL: "Shqipëri",
      MK: "Maqedoni e Veriut",
    },
    shippingNote:
      "Dërgojmë në Kosovë, Shqipëri dhe Maqedoni të Veriut. €2 në Kosovë, €5 në Shqipëri/Maqedoni.",
    profileForm: {
      title: "Profili Juaj",
      name: "Emri i Plotë",
      phone: "Telefoni (WhatsApp)",
      email: "Email",
      address: "Adresa",
      city: "Qyteti",
      country: "Shteti",
      save: "Ruaj Profilin",
      cancel: "Anulo",
    },
    whatsappOrder: "Porosit në WhatsApp",
    langShort: "AL",
    langPair: "EN/AL",
    contactUs: "Na kontaktoni",
  },
};

/* ========= Catalog ========= */
const CATEGORIES = {
  ALL: "ALL",
  GAMING: "GAMING",
  CRYPTO: "CRYPTO",
  STREAMING: "STREAMING",
  PHONE: "PHONE",
  OFFICE: "OFFICE",
};

const PRODUCTS = [
  // Crypto Security
  {
    id: "ledger-s-plus",
    name: "Ledger Nano S Plus",
    price: 89,
    img: "https://images.unsplash.com/photo-1621504450181-5d356f8cf31f?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.CRYPTO,
    badge: "2-year warranty",
  },
  {
    id: "ledger-nano-x",
    name: "Ledger Nano X",
    price: 149,
    img: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.CRYPTO,
    badge: "Bluetooth",
  },
  {
    id: "trezor-t",
    name: "Trezor Model T",
    price: 219,
    img: "https://images.unsplash.com/photo-1641154742926-6d6e39a15289?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.CRYPTO,
    badge: "Touchscreen",
  },
  // Gaming
  {
    id: "mech-kb",
    name: "Mechanical Keyboard (RGB)",
    price: 79,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.GAMING,
    badge: "Hot-swap keys",
  },
  {
    id: "pro-mouse",
    name: "Pro Gaming Mouse",
    price: 49,
    img: "https://images.unsplash.com/photo-1629429407753-4fb9a50b6df7?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.GAMING,
    badge: "8K sensor",
  },
  {
    id: "gaming-headset",
    name: "Wireless Gaming Headset",
    price: 99,
    img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.GAMING,
    badge: "7.1 surround",
  },
  // Streaming / Creator
  {
    id: "usb-mic",
    name: "USB Condenser Microphone",
    price: 119,
    img: "https://images.unsplash.com/photo-1518444082560-7e4f9a2ed090?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.STREAMING,
    badge: "Studio quality",
  },
  {
    id: "ring-light",
    name: 'Ring Light (12")',
    price: 39,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.STREAMING,
    badge: "3 color modes",
  },
  // Phone Gear
  {
    id: "mag-charger",
    name: "MagSafe Fast Charger",
    price: 35,
    img: "https://images.unsplash.com/photo-1609599006353-c1c6111f5f0f?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.PHONE,
    badge: "15W",
  },
  {
    id: "pd-powerbank",
    name: "Power Bank 20,000 mAh",
    price: 45,
    img: "https://images.unsplash.com/photo-1609599006361-4fd2c1c963e4?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.PHONE,
    badge: "PD 20W",
  },
  // Office
  {
    id: "monitor-27",
    name: '27" IPS Monitor (144Hz)',
    price: 229,
    img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.OFFICE,
    badge: "Slim bezels",
  },
  {
    id: "dock-usbc",
    name: "USB-C Docking Station",
    price: 69,
    img: "https://images.unsplash.com/photo-1597074866923-c7f5f42f0c5a?q=80&w=1200&auto=format&fit=crop",
    category: CATEGORIES.OFFICE,
    badge: "8-in-1",
  },
];

/* ========= Helpers ========= */
const formatPrice = (n) => `€${n.toFixed(0)}`;
const SHIPPING_FEES = { XK: 2, AL: 5, MK: 5 }; // Kosovo, Albania, North Macedonia
const WHATSAPP_NUMBER = "38345620335";

function Logo({ brand }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-xl bg-primary-600 ring-4 ring-primary-600/25 grid place-items-center font-bold text-white">
        X
      </div>
      <span className="text-lg font-bold tracking-tight text-white">{brand}</span>
    </div>
  );
}

export default function App() {
  /* ===== Language ===== */
  const [lang, setLang] = useState("en");
  const t = DICT[lang];

  /* ===== Nav / Products ===== */
  const [category, setCategory] = useState(CATEGORIES.ALL);

  /* ===== Cart ===== */
  const [cart, setCart] = useState([]); // [{id, qty}]
  const [showCart, setShowCart] = useState(false);
  const [dest, setDest] = useState("XK"); // XK, AL, MK

  /* ===== Profile (localStorage) ===== */
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    country: "Kosovo",
  });

  useEffect(() => {
    const saved = localStorage.getItem("sidera_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const filtered = useMemo(() => {
    if (category === CATEGORIES.ALL) return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const cartWithData = useMemo(() => {
    return cart.map((c) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      return { ...p, qty: c.qty };
    });
  }, [cart]);

  const subtotal = useMemo(
    () => cartWithData.reduce((s, i) => s + i.price * i.qty, 0),
    [cartWithData]
  );
  const shipping = useMemo(
    () => (cartWithData.length ? SHIPPING_FEES[dest] : 0),
    [dest, cartWithData]
  );
  const total = subtotal + shipping;

  function addToCart(id) {
    setCart((old) => {
      const found = old.find((i) => i.id === id);
      if (found) return old.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...old, { id, qty: 1 }];
    });
  }
  function removeFromCart(id) {
    setCart((old) => {
      const found = old.find((i) => i.id === id);
      if (!found) return old;
      if (found.qty === 1) return old.filter((i) => i.id !== id);
      return old.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i));
    });
  }

  function saveProfile(e) {
    e.preventDefault();
    localStorage.setItem("sidera_profile", JSON.stringify(profile));
    setShowProfile(false);
  }

  function buildWhatsAppMessage() {
    const items = cartWithData
      .map((i) => `• ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`)
      .join("%0A");
    const prof = `Name: ${profile.name || "-"}%0APhone: ${profile.phone || "-"}%0AEmail: ${
      profile.email || "-"
    }%0AAddress: ${profile.address || "-"}, ${profile.city || "-"}%0ACountry: ${
      profile.country || "-"
    }`;
    const destLabel = t.countries[dest];
    const lines = [
      `Order from ${t.site}`,
      `Destination: ${destLabel}`,
      `Items:`,
      items || "-",
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping: ${formatPrice(shipping)}`,
      `Total: ${formatPrice(total)}`,
      `---`,
      prof,
    ].join("%0A");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${lines}`;
  }

  const NAV = [
    { key: CATEGORIES.ALL, label: t.nav.all },
    { key: CATEGORIES.GAMING, label: t.nav.gaming },
    { key: CATEGORIES.CRYPTO, label: t.nav.crypto },
    { key: CATEGORIES.STREAMING, label: t.nav.streaming },
    { key: CATEGORIES.PHONE, label: t.nav.phone },
    { key: CATEGORIES.OFFICE, label: t.nav.office },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-midnight via-ink to-night bg-hero">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-night/40 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Logo brand={t.site} />

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => setCategory(n.key)}
                className={`hover:text-white ${
                  category === n.key ? "text-white font-semibold" : ""
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang((l) => (l === "en" ? "al" : "en"))}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm"
              title="Toggle language"
            >
              {t.langPair}
            </button>
            <button
              onClick={() => setShowProfile(true)}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm"
            >
              {profile?.name ? t.editProfile : t.createProfile}
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold"
            >
              {t.cart} ({cart.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-4">
        <section className="py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent-400">
              {t.slogan}
            </span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold leading-tight text-white">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-xl">{t.heroText}</p>
            <p className="mt-2 text-sm text-slate-400">{t.shippingNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {/* changed from <a href="#"> to button to satisfy accessibility */}
              <button className="btn-primary">
                {t.ctas.browse}
              </button>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="btn-ghost">
                {t.ctas.whatsapp}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">{t.chips.local}</span>
              <span className="chip">{t.chips.cod}</span>
              <span className="chip">{t.chips.warranty}</span>
            </div>
          </div>

          {/* Right visual – polished */}
          <div className="relative">
            <figure className="aspect-[16/10] rounded-2xl overflow-hidden glass">
              <img
                alt="Expertly curated tech gear"
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1603481588273-0c4ba71f8c87?q=80&w=1400&auto=format&fit=crop"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-slate-200 text-sm">
                Premium gear for gaming, crypto security, and creators.
              </figcaption>
            </figure>
            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-4">
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-sm text-slate-400">{t.deliveryLabel}</div>
                <div className="font-semibold text-white">{t.deliveryText}</div>
              </div>
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-sm text-slate-400">{t.returnsLabel}</div>
                <div className="font-semibold text-white">{t.returnsText}</div>
              </div>
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-sm text-slate-400">{t.supportLabel}</div>
                <div className="font-semibold text-white">+383 45 620 335</div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular / Grid */}
        <section className="pt-14 md:pt-24 pb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white">{t.popular}</h2>
            {/* changed from <a href="#"> to button */}
            <button className="text-sm text-slate-300 hover:text-white">
              {t.viewAll}
            </button>
          </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="glass rounded-2xl overflow-hidden hover:scale-[1.01] transition"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-white">{p.name}</h3>
                    <p className="text-slate-400 text-sm">{p.badge}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-white">{formatPrice(p.price)}</div>
                    <button
                      onClick={() => addToCart(p.id)}
                      className="mt-2 px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm"
                    >
                      {t.add}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer with contacts */}
      <footer className="border-t border-white/10 py-10 text-sm text-slate-300">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-white font-semibold mb-2">{t.contactUs}</div>
            <div>WhatsApp: +383 45 620 335</div>
            <div>Email: alfatiham874@gmail.com</div>
            <div>Email: behluliajshe@gmail.com</div>
          </div>
          <div>
            <div className="text-white font-semibold mb-2">Address</div>
            <div>Rr. Besa Bese, Blloku-2</div>
            <div>Fushë Kosovë, Kosovë</div>
          </div>
          <div className="flex gap-4 items-center md:justify-end">
            {/* changed anchors to buttons to avoid a11y warnings */}
            <button className="hover:text-white">Privacy</button>
            <button className="hover:text-white">Terms</button>
            <button className="hover:text-white">Contact</button>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowCart(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-night border-l border-white/10 p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{t.cart}</h3>
              <button
                onClick={() => setShowCart(false)}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white"
              >
                {t.close}
              </button>
            </div>

            {/* Destination / shipping selector */}
            <div className="mb-4">
              <label className="block text-slate-300 text-sm mb-1">{t.country}</label>
              <select
                value={dest}
                onChange={(e) => setDest(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
              >
                <option value="XK">{t.countries.XK} (€{SHIPPING_FEES.XK})</option>
                <option value="AL">{t.countries.AL} (€{SHIPPING_FEES.AL})</option>
                <option value="MK">{t.countries.MK} (€{SHIPPING_FEES.MK})</option>
              </select>
              <p className="mt-1 text-xs text-slate-400">{t.shippingNote}</p>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-auto space-y-3">
              {cartWithData.length === 0 ? (
                <div className="text-slate-400">{t.emptyCart}</div>
              ) : (
                cartWithData.map((item) => (
                  <div key={item.id} className="glass rounded-xl p-3 flex items-center gap-3">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="text-white font-semibold">{item.name}</div>
                      <div className="text-slate-400 text-sm">
                        {formatPrice(item.price)} × {item.qty}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white text-sm"
                      >
                        −
                      </button>
                      <button
                        onClick={() => addToCart(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-primary-600 text-white text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Totals + actions */}
            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex items-center justify-between text-white">
                <span className="font-semibold">{t.subtotal}</span>
                <span className="font-bold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span className="font-semibold">{t.shipping}</span>
                <span className="font-bold">{formatPrice(shipping)}</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span className="font-semibold">{t.total}</span>
                <span className="font-bold">{formatPrice(total)}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowProfile(true)}
                  className="btn-ghost w-1/2"
                >
                  {profile?.name ? t.editProfile : t.createProfile}
                </button>
                <a
                  href={buildWhatsAppMessage()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary w-1/2 text-center"
                >
                  {t.whatsappOrder}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowProfile(false)}
          />
          <div className="absolute inset-0 grid place-items-center p-4">
            <form
              onSubmit={saveProfile}
              className="w-full max-w-lg bg-night glass rounded-2xl p-6 text-white space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{t.profileForm.title}</h3>
                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10"
                >
                  {t.profileForm.cancel}
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.name}
                  </label>
                  <input
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.phone}
                  </label>
                  <input
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                    placeholder="+383…"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.email}
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.city}
                  </label>
                  <input
                    value={profile.city}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.address}
                  </label>
                  <input
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                    placeholder="Rr. Besa Bese, Blloku-2, Fushë Kosovë"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-slate-300 mb-1">
                    {t.profileForm.country}
                  </label>
                  <input
                    value={profile.country}
                    onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white"
                    placeholder="Kosovë"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button type="submit" className="btn-primary w-full">
                  {t.profileForm.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
