const translations = {
  en: {
    dashboard: "Business Overview",
    popularity: "Popular Dishes",
    recommendations: "Smart Suggestions",
    menu: "Manage Menu",
    orders: "Track Orders",
    recipes: "Recipe Costs",
    inventory: "Stock Inventory",
    staff: "Staff Performance",
    reports: "Sales Reports",
    profile: "My Profile",
    kitchen: "Kitchen Display",
    welcome: "Welcome Back",
    signout: "Sign Out",
    activeTickets: "ACTIVE TICKETS",
    revenue: "Total Revenue",
    totalOrders: "Total Orders",
    forecast: "AI Sales Forecast",
    heatmap: "Financial Heatmap",
    lowStock: "Low Stock Alert",
  },
  ur: {
    dashboard: "کاروباری جائزہ",
    popularity: "مشہور پکوان",
    recommendations: "ذہین تجاویز",
    menu: "مینو مینیجر",
    orders: "آرڈرز ٹریکر",
    recipes: "ترکیب کی لاگت",
    inventory: "سٹاک انوینٹری",
    staff: "عملے کی کارکردگی",
    reports: "فروخت کی رپورٹ",
    profile: "میری پروفائل",
    kitchen: "باورچی خانہ ڈسپلے",
    welcome: "خوش آمدید",
    signout: "سائن آؤٹ",
    activeTickets: "فعال ٹکٹ",
    revenue: "کل آمدنی",
    totalOrders: "کل آرڈرز",
    forecast: "اے آئی فروخت کی پیشن گوئی",
    heatmap: "مالیاتی ہیٹ میپ",
    lowStock: "سٹاک کم ہے",
  }
};

export const getTranslation = (lang, key) => {
  return translations[lang]?.[key] || translations['en'][key] || key;
};
