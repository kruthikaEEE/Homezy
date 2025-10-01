export const categories = [
  {
    id: 1,
    name: 'Television',
    icon: '📺',
    image: 'https://images.pexels.com/photos/1201999/pexels-photo-1201999.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Smart TVs, LED, OLED'
  },
  {
    id: 2,
    name: 'Refrigerator',
    icon: '🧊',
    image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Single Door, Double Door, Side by Side'
  },
  {
    id: 3,
    name: 'Washing Machine',
    icon: '👕',
    image: 'https://images.pexels.com/photos/5217844/pexels-photo-5217844.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Front Load, Top Load, Semi-Automatic'
  },
  {
    id: 4,
    name: 'Air Conditioner',
    icon: '❄️',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Split AC, Window AC, Central AC'
  },
  {
    id: 5,
    name: 'Microwave',
    icon: '🔥',
    image: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Solo, Grill, Convection'
  },
  {
    id: 6,
    name: 'Iron Box',
    icon: '👔',
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Steam Iron, Dry Iron, Cordless'
  }
];

export const products = [
  {
    id: 1,
    name: 'Samsung 55" 4K Smart TV',
    category: 'Television',
    price: 45999,
    originalPrice: 55999,
    image: 'https://images.pexels.com/photos/1201999/pexels-photo-1201999.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviews: 1250,
    specs: ['4K Ultra HD', 'Smart TV', 'HDR10+', 'Voice Control'],
    discount: 18,
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: 'LG 260L Double Door Refrigerator',
    category: 'Refrigerator',
    price: 25999,
    originalPrice: 29999,
    image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.3,
    reviews: 890,
    specs: ['260L Capacity', 'Inverter Compressor', 'Auto Defrost', 'Energy Star 3'],
    discount: 13,
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: 'Whirlpool 7kg Front Load Washing Machine',
    category: 'Washing Machine',
    price: 32999,
    originalPrice: 38999,
    image: 'https://images.pexels.com/photos/5217844/pexels-photo-5217844.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.4,
    reviews: 650,
    specs: ['7kg Capacity', '1200 RPM', '12 Wash Programs', 'In-built Heater'],
    discount: 15,
    inStock: true,
    featured: false
  },
  {
    id: 4,
    name: 'Daikin 1.5 Ton Split AC',
    category: 'Air Conditioner',
    price: 38999,
    originalPrice: 45999,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviews: 980,
    specs: ['1.5 Ton', '5 Star Rating', 'Inverter', 'Copper Condenser'],
    discount: 15,
    inStock: true,
    featured: true
  },
  {
    id: 5,
    name: 'IFB 30L Convection Microwave',
    category: 'Microwave',
    price: 12999,
    originalPrice: 15999,
    image: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.2,
    reviews: 420,
    specs: ['30L Capacity', 'Convection', '101 Auto Cook', 'Express Cook'],
    discount: 19,
    inStock: true,
    featured: false
  },
  {
    id: 6,
    name: 'Philips Steam Iron 2000W',
    category: 'Iron Box',
    price: 2499,
    originalPrice: 3499,
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.1,
    reviews: 850,
    specs: ['2000W Power', 'Steam Function', 'Non-stick Sole', 'Auto Shut-off'],
    discount: 29,
    inStock: true,
    featured: false
  },
  {
    id: 7,
    name: 'Sony 65" OLED Smart TV',
    category: 'Television',
    price: 125999,
    originalPrice: 149999,
    image: 'https://images.pexels.com/photos/1201999/pexels-photo-1201999.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.8,
    reviews: 320,
    specs: ['65" OLED Display', '4K HDR', 'Android TV', 'Dolby Atmos'],
    discount: 16,
    inStock: true,
    featured: true
  },
  {
    id: 8,
    name: 'Haier 190L Single Door Refrigerator',
    category: 'Refrigerator',
    price: 16999,
    originalPrice: 19999,
    image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.0,
    reviews: 560,
    specs: ['190L Capacity', 'Direct Cool', 'Manual Defrost', 'Energy Star 2'],
    discount: 15,
    inStock: false,
    featured: false
  }
];

export const deals = [
  {
    id: 1,
    title: 'Festival Sale',
    description: 'Up to 50% off on all appliances',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: 50,
    validUntil: '2025-01-31',
    featured: true
  },
  {
    id: 2,
    title: 'Kitchen Essentials',
    description: 'Special prices on kitchen appliances',
    image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: 30,
    validUntil: '2025-02-15',
    featured: false
  },
  {
    id: 3,
    title: 'Smart TV Bonanza',
    description: 'Best deals on Smart TVs',
    image: 'https://images.pexels.com/photos/1201999/pexels-photo-1201999.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: 40,
    validUntil: '2025-02-28',
    featured: true
  }
];