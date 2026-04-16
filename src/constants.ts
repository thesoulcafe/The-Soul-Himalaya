export const DEFAULT_TOURS = [
  {
    id: 'tour-1',
    title: 'Mystical Parvati Valley Expedition',
    duration: '5 Days / 4 Nights',
    price: '₹14,999',
    rating: 4.9,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&w=800&q=80',
    highlights: ['Tosh Village Stay', 'Kheerganga Trek', 'Kasol Exploration', 'Hot Springs']
  },
  {
    id: 'tour-2',
    title: 'Spiritual Soul Retreat',
    duration: '3 Days / 2 Nights',
    price: '₹8,499',
    rating: 4.8,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    highlights: ['Daily Yoga', 'Meditation Sessions', 'Riverside Camping', 'Organic Meals']
  },
  {
    id: 'tour-3',
    title: 'Hidden Gems of Malana',
    duration: '4 Days / 3 Nights',
    price: '₹11,999',
    rating: 4.7,
    reviews: 52,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    highlights: ['Malana Village Visit', 'Ancient Culture', 'Magic Valley Trek', 'Local Homestays']
  }
];

export const DEFAULT_TREKS = [
  {
    id: 'trek-1',
    title: 'Kutla Glacier Point',
    difficulty: 'Moderate to Difficult',
    duration: '3 - 4.5 Hours',
    altitude: '3,400m - 3,600m',
    price: '₹1,999',
    description: 'A 4-5 km high-altitude trek above Kutla. Offers views of snow mountains and big meadows. Passes through Budhavan Forest and Sharam Thach.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    color: 'bg-red-100 text-red-700'
  },
  {
    id: 'trek-2',
    title: 'Tosh Waterfall',
    difficulty: 'Easy to Moderate',
    duration: '20 - 40 Minutes',
    altitude: '2,500m',
    price: '₹499',
    description: 'A short 1-1.5 km hike near Tosh. Surrounded by pine trees and fresh streams. Trail passes through village lanes and green fields.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    color: 'bg-green-100 text-green-700'
  },
  {
    id: 'trek-3',
    title: 'Kheerganga Trek',
    difficulty: 'Easy to Moderate',
    duration: '4 - 6 Hours',
    altitude: '2,950m - 3,050m',
    price: '₹2,499',
    description: 'A 10-12 km trek famous for its natural hot springs and panoramic views. Routes pass through dense forests and riverside trails.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 'trek-4',
    title: 'Kalga Village Trek',
    difficulty: 'Easy',
    duration: '45m - 1.5 Hours',
    altitude: '2,300m',
    price: '₹799',
    description: 'A 2 km peaceful hike through apple orchards and wooden houses. Known for its quiet nature and as a starting point for Kheerganga.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    color: 'bg-green-100 text-green-700'
  },
  {
    id: 'trek-5',
    title: 'Pulga Village (Fairy Forest)',
    difficulty: 'Easy to Moderate',
    duration: '1 - 2 Hours',
    altitude: '2,500m',
    price: '₹999',
    description: 'A 3 km trek through the "Fairy Forest" pine area. Very peaceful village with traditional wooden houses and mountain meadows.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    color: 'bg-green-100 text-green-700'
  }
];

export const DEFAULT_SHOP = [
  { id: 'shop-1', name: 'Soul Wall Hanging', price: 2499, category: 'Wall Decor', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80' },
  { id: 'shop-2', name: 'Himalayan Plant Hanger', price: 899, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1535242208474-9a289711b5ac?auto=format&fit=crop&w=400&q=80' },
  { id: 'shop-3', name: 'Tosh Dreamcatcher', price: 1299, category: 'Wall Decor', image: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=400&q=80' },
  { id: 'shop-4', name: 'Macramé Tote Bag', price: 1899, category: 'Accessories', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80' },
  { id: 'shop-5', name: 'Boho Mirror Frame', price: 3299, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1616489953149-7597b53072a9?auto=format&fit=crop&w=400&q=80' },
  { id: 'shop-6', name: 'Handcrafted Keychain', price: 299, category: 'Accessories', image: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&w=400&q=80' },
];

export const DEFAULT_YOGA = [
  {
    id: 'yoga-1',
    title: 'Sunrise Yoga Flow',
    duration: '3 Days',
    price: '₹5,500',
    focus: 'Physical Well-being',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    features: ['Daily Morning Asanas', 'Pranayama Sessions', 'Organic Detox Meals', 'Riverside Meditation']
  },
  {
    id: 'yoga-2',
    title: 'Himalayan Soul Awakening',
    duration: '7 Days',
    price: '₹15,000',
    focus: 'Holistic Transformation',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    features: ['Yoga + Meditation', 'Chakra Balancing', 'Ayurvedic Consult', 'Mountain Temple Visit']
  },
  {
    id: 'yoga-3',
    title: 'Vinyasa Flow Retreat',
    duration: '4 Days',
    price: '₹7,500',
    focus: 'Strength & Flexibility',
    image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80',
    features: ['Dynamic Flow Sessions', 'Core Alignment', 'Mountain View Shala', 'Herbal Tea Rituals']
  }
];

export const DEFAULT_MEDITATION = [
  {
    id: 'med-1',
    title: 'Deep Meditation Retreat',
    duration: '5 Days',
    price: '₹9,500',
    focus: 'Mental Clarity',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    features: ['Guided Vipassana', 'Sound Healing', 'Silent Forest Walks', 'Spiritual Discourse']
  },
  {
    id: 'med-2',
    title: 'Mindfulness & Stillness',
    duration: '3 Days',
    price: '₹4,500',
    focus: 'Inner Peace',
    image: 'https://images.unsplash.com/photo-1528319725582-ddc096101511?auto=format&fit=crop&w=800&q=80',
    features: ['Breathing Techniques', 'Zen Meditation', 'Nature Connection', 'Evening Reflection']
  }
];

export const DEFAULT_ADVENTURE = [
  {
    id: 'adv-1',
    title: 'Paragliding in Bhuntar',
    description: 'Soar above the Beas river and witness the majestic valley from a bird\'s eye view.',
    duration: '15-20 Mins Flight',
    price: '₹3,500',
    image: 'https://images.unsplash.com/photo-1533387558684-6297b785d177?auto=format&fit=crop&w=800&q=80',
    highlights: ['Professional Pilots', 'GoPro Footage Included', 'Safe Landing Zone']
  },
  {
    id: 'adv-2',
    title: 'River Rafting',
    description: 'Battle the white water rapids of the Beas river for an adrenaline-pumping experience.',
    duration: '7-14 KM Stretch',
    price: '₹1,200',
    image: 'https://images.unsplash.com/photo-1530866495547-08497ff13ee2?auto=format&fit=crop&w=800&q=80',
    highlights: ['Grade II & III Rapids', 'Safety Gear Provided', 'Expert Raft Guides']
  }
];

export const DEFAULT_WFH = [
  {
    id: 'wfh-1',
    title: 'The Solo Nomad',
    duration: '7 Days',
    price: '₹12,500',
    features: ['Single Room with Balcony', 'High-speed Starlink WiFi', 'Unlimited Coffee/Tea', 'Guided Weekend Hike', '3 Organic Meals/Day'],
    popular: false
  },
  {
    id: 'wfh-2',
    title: 'The Deep Work',
    duration: '14 Days',
    price: '₹22,000',
    features: ['Premium Suite', 'Dedicated Workstation', 'Unlimited Coffee/Tea', '2 Guided Treks', 'Laundry Service Included', '3 Organic Meals/Day'],
    popular: true
  },
  {
    id: 'wfh-3',
    title: 'The Soul Sabbatical',
    duration: '30 Days',
    price: '₹42,000',
    features: ['Private Cottage', 'Full Office Setup', 'Unlimited Coffee/Tea', 'Weekly Yoga Sessions', 'All Treks Included', 'Personalized Meal Plan'],
    popular: false
  }
];

export const DEFAULT_SERVICES = [
  {
    id: 'service-1',
    title: 'Tour Packages',
    description: 'Curated journeys through the hidden gems of Parvati Valley.',
    link: '/tours'
  },
  {
    id: 'service-3',
    title: 'WFH Package',
    description: 'Productive stays with high-speed internet and mountain air.',
    link: '/wfh'
  },
  {
    id: 'service-4',
    title: 'Yoga Retreats',
    description: 'Find your inner balance amidst the serene Himalayan peaks.',
    link: '/yoga'
  },
  {
    id: 'service-5',
    title: 'Meditation',
    description: 'Deep spiritual journeys guided by the silence of the mountains.',
    link: '/meditation'
  },
  {
    id: 'service-6',
    title: 'Mountain Treks',
    description: 'Explore the wild trails across all Parvati Valley peaks.',
    link: '/treks'
  },
  {
    id: 'service-7',
    title: 'Macramé Shop',
    description: 'Handcrafted Himalayan art and accessories from Tosh.',
    link: '/shop'
  },
  {
    id: 'service-8',
    title: 'Adventure Sports',
    description: 'Paragliding and River Rafting in the Bhuntar valley.',
    link: '/adventure'
  }
];
