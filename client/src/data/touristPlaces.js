// ==========================================
// WORLD EXPLORER - TOURIST PLACES DATABASE
// ==========================================

// Wikimedia Commons image helper
const commonsImage = (filename) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1000`;

// Unsplash image helper
const unsplashImage = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1000&q=85`;

// ==========================================
// TOURIST PLACES
// ==========================================

export const touristPlaces = {

  // ========================================
  // INDIA
  // ========================================

  IN: [
    {
      id: 1,
      name: 'Taj Mahal',
      city: 'Agra',
      state: 'Uttar Pradesh',
      country: 'India',
      description:
        'A UNESCO World Heritage Site famous for its beautiful white marble architecture.',
      image: unsplashImage('photo-1564507592333-c60657eea523')
    },
    {
      id: 2,
      name: 'Jaipur City Palace',
      city: 'Jaipur',
      state: 'Rajasthan',
      country: 'India',
      description:
        'A magnificent palace complex showcasing royal Rajasthani architecture.',
      image: unsplashImage('photo-1599661046827-dacff0c0f09a')
    },
    {
      id: 3,
      name: 'Golden Temple',
      city: 'Amritsar',
      state: 'Punjab',
      country: 'India',
      description:
        'A famous Sikh place of worship known for its golden architecture and peaceful atmosphere.',
      image: commonsImage('The Golden Temple in Amritsar.jpg')
    },
    {
      id: 4,
      name: 'Gateway of India',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      description:
        'An iconic monument overlooking the Arabian Sea.',
      image: commonsImage(
        'The Gateway of India, Mumbai, Maharashtra, India.jpg'
      )
    },
    {
      id: 5,
      name: 'India Gate',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      description:
        'A historic war memorial and one of the most recognizable landmarks in Delhi.',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAbSHPpJ9QbAPXej7liKB7zOoZyQVI4jQf8QLPPLyXar1XK84sXEZFuLr6&s=10'
    },
    {
      id: 6,
      name: 'Hawa Mahal',
      city: 'Jaipur',
      state: 'Rajasthan',
      country: 'India',
      description:
        'A historic palace famous for its distinctive honeycomb-shaped windows.',
      image:
        'https://obms-tourist.rajasthan.gov.in/uploads/Hawamahal_2_1_2dcc3f37c1.jpg'
    },
    {
      id: 7,
      name: 'Mysore Palace',
      city: 'Mysuru',
      state: 'Karnataka',
      country: 'India',
      description:
        'A grand royal palace celebrated for its architecture and illuminated evening views.',
      image: commonsImage('The Mysore Palace Full View.jpg')
    },
    {
      id: 8,
      name: 'Charminar',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      description:
        'A historic monument with four minarets in the heart of Hyderabad.',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMxXfVPTUgp2F84D37v79mb82te54PIjBKF0s3iyG7xCezsdm7mh8auqcM&s=10'
    },
    {
      id: 9,
      name: 'Victoria Memorial',
      city: 'Kolkata',
      state: 'West Bengal',
      country: 'India',
      description:
        'A beautiful marble museum surrounded by landscaped gardens.',
      image: commonsImage(
        'Victoria Memorial, Monument, Kolkata, India.jpg'
      )
    },
    {
      id: 10,
      name: 'Qutub Minar',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      description:
        'A UNESCO World Heritage Site featuring a historic minaret and surrounding monuments.',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTghQInnVXD5xU7ZhL2hnTbQ-RmT0zR5HTjUfFAaeIODYEMJKq1SVnmp1LA&s=10'
    }
  ],

  // ========================================
  // UNITED STATES
  // ========================================

  US: [
    {
      id: 1,
      name: 'Statue of Liberty',
      city: 'New York City',
      state: 'New York',
      country: 'United States',
      description:
        'An iconic monument symbolizing freedom and democracy.',
      image: unsplashImage('photo-1503572327579-b5c6afe5c5c5')
    },
    {
      id: 2,
      name: 'Grand Canyon',
      city: 'Grand Canyon Village',
      state: 'Arizona',
      country: 'United States',
      description:
        'A spectacular natural canyon famous for its colorful rock formations.',
      image: unsplashImage('photo-1473448912268-2022ce9509d8')
    },
    {
      id: 3,
      name: 'Times Square',
      city: 'New York City',
      state: 'New York',
      country: 'United States',
      description:
        'A famous entertainment district known for its bright lights and bustling atmosphere.',
      image: unsplashImage('photo-1518391846015-55a9cc003b25')
    }
  ],

  // ========================================
  // FRANCE
  // ========================================

  FR: [
    {
      id: 1,
      name: 'Eiffel Tower',
      city: 'Paris',
      state: 'Île-de-France',
      country: 'France',
      description:
        'One of the most recognizable landmarks in the world.',
      image: unsplashImage('photo-1502602898657-3e91760cbb34')
    },
    {
      id: 2,
      name: 'Louvre Museum',
      city: 'Paris',
      state: 'Île-de-France',
      country: 'France',
      description:
        'A world-famous museum featuring extraordinary art collections.',
      image: unsplashImage('photo-1499856871958-5b9627545d1a')
    },
    {
      id: 3,
      name: 'Palace of Versailles',
      city: 'Versailles',
      state: 'Île-de-France',
      country: 'France',
      description:
        'A magnificent royal palace known for its grand halls and gardens.',
      image: null
    }
  ],

  // ========================================
  // JAPAN
  // ========================================

  JP: [
    {
      id: 1,
      name: 'Mount Fuji',
      city: 'Fujinomiya',
      state: 'Shizuoka',
      country: 'Japan',
      description:
        'Japan’s iconic mountain and a popular destination for nature lovers.',
      image: unsplashImage('photo-1493976040374-85c8e12f0c0e')
    },
    {
      id: 2,
      name: 'Tokyo Tower',
      city: 'Tokyo',
      state: 'Tokyo',
      country: 'Japan',
      description:
        'A famous observation tower offering panoramic views of Tokyo.',
      image: null
    },
    {
      id: 3,
      name: 'Fushimi Inari Shrine',
      city: 'Kyoto',
      state: 'Kyoto',
      country: 'Japan',
      description:
        'A historic shrine famous for its thousands of red torii gates.',
      image: null
    }
  ],

  // ========================================
  // UNITED KINGDOM
  // ========================================

  GB: [
    {
      id: 1,
      name: 'Big Ben',
      city: 'London',
      state: 'England',
      country: 'United Kingdom',
      description:
        'An iconic London landmark associated with the Palace of Westminster.',
      image: unsplashImage('photo-1513635269975-59663e0ac1ad')
    },
    {
      id: 2,
      name: 'Tower Bridge',
      city: 'London',
      state: 'England',
      country: 'United Kingdom',
      description:
        'A historic bridge crossing the River Thames.',
      image: null
    },
    {
      id: 3,
      name: 'Buckingham Palace',
      city: 'London',
      state: 'England',
      country: 'United Kingdom',
      description:
        'The official London residence of the British monarch.',
      image: null
    }
  ],

  // ========================================
  // CANADA
  // ========================================

  CA: [
    {
      id: 1,
      name: 'Niagara Falls',
      city: 'Niagara Falls',
      state: 'Ontario',
      country: 'Canada',
      description:
        'A spectacular waterfall destination attracting visitors from around the world.',
      image: null
    },
    {
      id: 2,
      name: 'Banff National Park',
      city: 'Banff',
      state: 'Alberta',
      country: 'Canada',
      description:
        'A beautiful national park featuring mountains, lakes and wildlife.',
      image: null
    },
    {
      id: 3,
      name: 'CN Tower',
      city: 'Toronto',
      state: 'Ontario',
      country: 'Canada',
      description:
        'A famous observation tower offering impressive views of Toronto.',
      image: null
    }
  ],

  // ========================================
  // AUSTRALIA
  // ========================================

  AU: [
    {
      id: 1,
      name: 'Sydney Opera House',
      city: 'Sydney',
      state: 'New South Wales',
      country: 'Australia',
      description:
        'A world-famous performing arts center known for its unique architecture.',
      image: unsplashImage('photo-1506973035872-a4ec16b8e8d9')
    },
    {
      id: 2,
      name: 'Great Barrier Reef',
      city: 'Cairns',
      state: 'Queensland',
      country: 'Australia',
      description:
        'The world’s largest coral reef system and a remarkable marine destination.',
      image: null
    },
    {
      id: 3,
      name: 'Uluru',
      city: 'Yulara',
      state: 'Northern Territory',
      country: 'Australia',
      description:
        'A massive sandstone formation with deep cultural significance.',
      image: null
    }
  ],

  // ========================================
  // BRAZIL
  // ========================================

  BR: [
    {
      id: 1,
      name: 'Christ the Redeemer',
      city: 'Rio de Janeiro',
      state: 'Rio de Janeiro',
      country: 'Brazil',
      description:
        'An iconic statue overlooking Rio de Janeiro.',
      image: null
    },
    {
      id: 2,
      name: 'Iguazu Falls',
      city: 'Foz do Iguaçu',
      state: 'Paraná',
      country: 'Brazil',
      description:
        'A spectacular system of waterfalls surrounded by tropical forests.',
      image: null
    },
    {
      id: 3,
      name: 'Copacabana Beach',
      city: 'Rio de Janeiro',
      state: 'Rio de Janeiro',
      country: 'Brazil',
      description:
        'A famous beach known for its lively atmosphere and scenic coastline.',
      image: null
    }
  ],

  // ========================================
  // GERMANY
  // ========================================

  DE: [
    {
      id: 1,
      name: 'Brandenburg Gate',
      city: 'Berlin',
      state: 'Berlin',
      country: 'Germany',
      description:
        'A historic monument symbolizing German unity.',
      image: null
    },
    {
      id: 2,
      name: 'Neuschwanstein Castle',
      city: 'Schwangau',
      state: 'Bavaria',
      country: 'Germany',
      description:
        'A fairy-tale castle surrounded by beautiful mountain scenery.',
      image: null
    },
    {
      id: 3,
      name: 'Cologne Cathedral',
      city: 'Cologne',
      state: 'North Rhine-Westphalia',
      country: 'Germany',
      description:
        'A magnificent Gothic cathedral and UNESCO World Heritage Site.',
      image: null
    }
  ],

  // ========================================
  // ITALY
  // ========================================

  IT: [
    {
      id: 1,
      name: 'Colosseum',
      city: 'Rome',
      state: 'Lazio',
      country: 'Italy',
      description:
        'An ancient Roman amphitheater and one of Italy’s most famous landmarks.',
      image: unsplashImage('photo-1552832230-c0197dd311b5')
    },
    {
      id: 2,
      name: 'Leaning Tower of Pisa',
      city: 'Pisa',
      state: 'Tuscany',
      country: 'Italy',
      description:
        'A historic bell tower famous for its distinctive tilt.',
      image: null
    },
    {
      id: 3,
      name: 'Venice Grand Canal',
      city: 'Venice',
      state: 'Veneto',
      country: 'Italy',
      description:
        'A scenic waterway surrounded by historic buildings and bridges.',
      image: null
    }
  ],

  // ========================================
  // UNITED ARAB EMIRATES
  // ========================================

  AE: [
    {
      id: 1,
      name: 'Burj Khalifa',
      city: 'Dubai',
      state: 'Dubai',
      country: 'United Arab Emirates',
      description:
        'The world’s tallest building, offering spectacular city views.',
      image: unsplashImage('photo-1512453979798-5ea266f8880c')
    },
    {
      id: 2,
      name: 'Sheikh Zayed Grand Mosque',
      city: 'Abu Dhabi',
      state: 'Abu Dhabi',
      country: 'United Arab Emirates',
      description:
        'A magnificent mosque celebrated for its beautiful architecture.',
      image: null
    },
    {
      id: 3,
      name: 'Palm Jumeirah',
      city: 'Dubai',
      state: 'Dubai',
      country: 'United Arab Emirates',
      description:
        'A famous artificial island shaped like a palm tree.',
      image: null
    }
  ]
};

// ==========================================
// COUNTRY CODE NORMALIZATION
// ==========================================

const countryCodeAliases = {
  IND: 'IN',
  USA: 'US',
  FRA: 'FR',
  JPN: 'JP',
  GBR: 'GB',
  CAN: 'CA',
  AUS: 'AU',
  BRA: 'BR',
  DEU: 'DE',
  ITA: 'IT',
  ARE: 'AE'
};

// ==========================================
// GET TOURIST PLACES
// ==========================================

export function getTouristPlaces(countryCode) {
  const code = String(countryCode || '')
    .trim()
    .toUpperCase();

  const normalizedCode =
    countryCodeAliases[code] || code;

  return touristPlaces[normalizedCode] || [];
}

// ==========================================
// GOOGLE MAPS URL
// ==========================================

export function getTouristPlaceMapUrl(place) {
  const location = [
    place.name,
    place.city,
    place.state,
    place.country
  ]
    .filter(Boolean)
    .join(', ');

  return (
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(location)
  );
}