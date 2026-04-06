import { Map, Compass, Sunset, Leaf, Mountain, Camera } from 'lucide-react';
import { Destination, TourPackage, Feature, Testimonial } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'kenya',
    name: 'Kenya',
    description: 'Experience the quintessential African safari in the land where it all began. From the legendary Great Migration in the Masai Mara to the elephant-rich plains of Amboseli set against the backdrop of Mount Kilimanjaro, Kenya offers an unparalleled wildlife spectacle. Explore the vibrant culture of the Maasai people, witness the pink-hued shores of Lake Nakuru, and unwind on the pristine white sands of Diani Beach.',
    image: 'https://lh3.googleusercontent.com/d/1B5cynRQvRw3cRyac9nfvt_dNaG56gRHu',
    highlights: ['Masai Mara', 'Amboseli', 'Lake Nakuru']
  },
  {
    id: 'tanzania',
    name: 'Tanzania',
    description: 'A land of dramatic contrasts and untamed beauty, Tanzania is home to Africa\'s most iconic wonders. Marvel at the endless horizons of the Serengeti, descend into the prehistoric Ngorongoro Crater, and stand in awe of Mount Kilimanjaro, the roof of Africa. Beyond the savannah, the spice-scented islands of Zanzibar beckon with turquoise waters and ancient Stone Town heritage, offering the perfect blend of adventure and tropical relaxation.',
    image: 'https://lh3.googleusercontent.com/d/1xesCqVWwaq9F42Y4gk-Zww-VfA5SJbC_',
    highlights: ['Serengeti', 'Ngorongoro Crater', 'Zanzibar'],
    images: [
      'https://lh3.googleusercontent.com/d/1xesCqVWwaq9F42Y4gk-Zww-VfA5SJbC_',
      'https://lh3.googleusercontent.com/d/1-DpeCXFpA2QFSEOGQ3yDGqlW-0dxwpJS',
      'https://lh3.googleusercontent.com/d/1q92OpWqurSNntO3RnoA2KZz1TlS7uGp8',
      'https://lh3.googleusercontent.com/d/1i7uEG2xnKhOMqRIr0BmY1lIE8jWqd55i'
    ]
  },
  {
    id: 'uganda',
    name: 'Uganda',
    description: 'Known as the "Pearl of Africa," Uganda is a lush sanctuary of biodiversity and breathtaking landscapes. Embark on a life-changing trek through the Bwindi Impenetrable Forest to encounter the majestic mountain gorillas in their natural habitat. Cruise the Nile in Jinja, the adventure capital of East Africa, explore the diverse ecosystems of Queen Elizabeth National Park, and discover the hidden wilderness of Kidepo Valley.',
    image: 'https://lh3.googleusercontent.com/d/1nEdrSuVce0x5bTA5OiLF4NSFxGp0_FvM',
    highlights: ['Bwindi Impenetrable Forest', 'Queen Elizabeth NP']
  },
  {
    id: 'rwanda',
    name: 'Rwanda',
    description: 'The "Land of a Thousand Hills" is a testament to resilience and natural splendor. Rwanda offers Africa\'s most intimate and premier primate experiences, centered around the mist-shrouded peaks of Volcanoes National Park, home to the rare mountain gorillas. Beyond the treks, explore the clean and vibrant streets of Kigali, relax by the serene shores of Lake Kivu, and witness the remarkable conservation success stories in Akagera National Park.',
    image: 'https://lh3.googleusercontent.com/d/1EtNUKzjHBrLr4lsOSWkq9SleEIeR6OmA',
    highlights: ['Volcanoes National Park', 'Kigali']
  }
];

export const FEATURED_TOURS: TourPackage[] = [
  {
    id: 'tanzania-zanzibar',
    title: '14 Days Tanzania Safari & Zanzibar Experience',
    duration: '14 Days / 13 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/120Fjc9t7xqzElUK66qiyuZCjiHceICJr',
      'https://lh3.googleusercontent.com/d/1OwwqgzI-HZSqey9K4OdvxNHa-9c9VbMe',
      'https://lh3.googleusercontent.com/d/1-DpeCXFpA2QFSEOGQ3yDGqlW-0dxwpJS',
      'https://lh3.googleusercontent.com/d/1q92OpWqurSNntO3RnoA2KZz1TlS7uGp8'
    ],
    location: 'Tanzania',
    rating: 4.9,
    detailedItinerary: {
      subtitle: 'Arusha – Tarangire – Lake Manyara – Serengeti – Ngorongoro – Zanzibar',
      highlightsTitle: 'Ideal Pace Highlights',
      highlights: [
        '2 nights Serengeti (not rushed)',
        'Balanced game drives (morning/evening only)',
        'Midday rest periods',
        '3 full nights Zanzibar for beach recovery'
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Arrival in Arusha',
          activities: [
            'Arrive at Kilimanjaro International Airport and transfer to your lodge in Arusha.',
            'Light evening, relaxation & night out (Optional).',
            'Short town walk or shopping experience.'
          ]
        },
        {
          day: 'Day 2',
          title: 'Arusha (Easy Acclimatization)',
          activities: [
            'Arusha city tour',
            'Visit local markets & Cultural Heritage Centre',
            'Visit Lake Duluti, canoeing (optional)',
            'Back to Accommodation, relaxation, dinner & night out (Optional).'
          ]
        },
        {
          day: 'Day 3',
          title: 'Arusha → Tarangire National Park',
          activities: [
            'Transfer to Tarangire NP (Approx. 2.5 hrs drive)',
            'Afternoon game drive, Highlights: Elephants, baobab trees, lions.',
            'Check in at Accommodation, evening at leisure, relaxation & dinner.'
          ]
        },
        {
          day: 'Day 4',
          title: 'Tarangire (Slow Safari Drive)',
          activities: [
            'Morning game drive',
            'Nature walks & hikes',
            'Afternoon game drive, sunset experience',
            'Back to Accommodation, relaxation, & dinner'
          ]
        },
        {
          day: 'Day 5',
          title: 'Tarangire → Lake Manyara National Park',
          activities: [
            'Check out and transfer to Lake Manyara NP.',
            'Afternoon Game drive, Highlights: Tree-climbing lions, flamingos, hippos & Rift Valley views.',
            'Check in at Accommodation, evening at leisure, relaxation & dinner.'
          ]
        },
        {
          day: 'Day 6',
          title: 'Lake Manyara → Serengeti National Park',
          activities: [
            'Check out and transfer to Serengeti NP via Ngorongoro highlands.',
            'En-route game viewing & sunset drive.',
            'Check in at Accommodation, relaxation & dinner.'
          ]
        },
        {
          day: 'Day 7',
          title: 'Serengeti (Full Safari Experience)',
          activities: [
            'Morning & late afternoon game drives',
            'Option of Hot air balloon safari (gentle but unforgettable).',
            'Back to accommodation for relaxation, leisure and dinner'
          ]
        },
        {
          day: 'Day 8',
          title: 'Serengeti (Flexible Exploration)',
          activities: [
            'Relaxed game drive focusing on Big Five',
            'Optional short nature walk (where permitted)',
            'Back to accommodation for relaxation, leisure and dinner'
          ]
        },
        {
          day: 'Day 9',
          title: 'Serengeti → Ngorongoro Crater',
          activities: [
            'Check out and transfer to Ngorongoro Crater',
            'Afternoon at leisure with crater views.',
            'Check in at accommodation, relaxation, leisure and dinner.'
          ]
        },
        {
          day: 'Day 10',
          title: 'Ngorongoro Crater Tour',
          activities: [
            'Early descent into the crater (half-day safari)',
            'Highlights: Black rhino, dense wildlife concentration.',
            'Afternoon transfer back to accommodation, relaxation and leisure.'
          ]
        },
        {
          day: 'Day 11',
          title: 'Fly to Zanzibar – Stone Town',
          activities: [
            'Check out and fly to Zanzibar City, Stone town.',
            'Check in at Accommodation',
            'Guided historical walking tour',
            'Visit House of Wonders & Old Slave Market',
            'Return to accommodation, relaxation, dinner & night out optional'
          ]
        },
        {
          day: 'Day 12',
          title: 'Stone Town → Nungwi Beach',
          activities: [
            'Check out and transfer to Nungwi (north coast).',
            'Check in at Accommodation',
            'Afternoon relaxation at beach resort, night out (optional).'
          ]
        },
        {
          day: 'Day 13',
          title: 'Nungwi (Relaxation Day)',
          activities: [
            'Snorkeling or Mnemba Atoll boat trip',
            'Spice tour',
            'Beach relaxation & spa'
          ]
        },
        {
          day: 'Day 14',
          title: 'Departure',
          activities: [
            'Transfer to Abeid Amani Karume International Airport for departure.'
          ]
        }
      ],
      inclusions: [
        'Airport transfers',
        '13 nights’ accommodation',
        'Flight to Zanzibar',
        'Private vehicle & professional English-speaking guide',
        'All park fees',
        'Full board accommodation',
        'Bottled water'
      ],
      exclusions: [
        'Flights, visa fees, travel insurance, tips, and personal expenses'
      ]
    }
  },
  {
    id: 'gorilla-trek',
    title: '4-Day Ultimate Gorilla Safari',
    duration: '4 Days / 3 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1xvSNy1YogJcq-VuS4ty5yJJTU5sDE04q',
      'https://lh3.googleusercontent.com/d/1WMMRuIWrqsT7Uc-eAyA4C1zbwG7GUuXJ'
    ],
    location: 'Uganda',
    rating: 5.0,
    detailedItinerary: {
      subtitle: 'Kampala – Bwindi Impenetrable National Park – Kampala',
      days: [
        {
          day: 'Day 1',
          title: 'Kampala to Bwindi (Scenic Drive – 8/9 hrs)',
          activities: [
            'Early morning pick-up from Kampala in a safari vehicle.',
            'Stop at the Equator crossing in Kayabwe for photos.',
            'Lunch en-route in Mbarara.',
            'Drive through the beautiful Kigezi Highlands.',
            'Arrival at Bwindi in the evening, check-in, relaxation and Dinner.'
          ],
          accommodation: 'Luxury, Mid-range, Budget'
        },
        {
          day: 'Day 2',
          title: 'Gorilla Trekking Experience',
          activities: [
            'Early breakfast and transfer to park headquarters.',
            'Briefing by Uganda Wildlife Authority rangers.',
            'Begin trekking in the dense rainforest of Bwindi.',
            'Spend one unforgettable hour with a habituated mountain gorilla family.',
            'Return to lodge for relaxation.',
            'Optional: Batwa cultural experience or community walk.'
          ],
          note: 'One requires a Gorilla Permit that must be pre-booked for this experience.'
        },
        {
          day: 'Day 3',
          title: 'Nature & Cultural Exploration',
          activities: [
            'Guided forest nature walk or waterfall hike.',
            'Community visit to learn about local traditions.',
            'Afternoon at leisure with panoramic forest views.'
          ]
        },
        {
          day: 'Day 4',
          title: 'Return to Kampala',
          activities: [
            'Early breakfast and departure.',
            'Scenic drive back with lunch stop en-route.',
            'Arrive in Kampala late afternoon/evening.',
            'Drop-off at hotel or residence (or transfer to Entebbe Airport if required).'
          ]
        }
      ],
      inclusions: [
        '4x4 safari vehicle with professional English-speaking guide',
        '3 nights’ accommodation (full board in Bwindi)',
        '1 Gorilla permit per person',
        'Park entrance fees'
      ],
      exclusions: [
        'Visa, international flights, tips, personal insurance, and optional activities'
      ]
    }
  },
  {
    id: 'zanzibar-getaway',
    title: '5 Days / 4 Nights Ultimate Zanzibar Getaway',
    duration: '5 Days / 4 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/19LRKNuUuzlAwpoGGqs5YezFOru2SXtWz',
      'https://lh3.googleusercontent.com/d/1eOUPo6KYVX24BXw2zFEVz1vR6yW51k3p'
    ],
    location: 'Zanzibar',
    rating: 4.8,
    detailedItinerary: {
      subtitle: 'Stone Town – Prison Island – Jozani – Nungwi – Kendwa – Mnemba',
      highlightsTitle: 'Recommended Stay Areas',
      highlights: [
        'Night 1: Stone Town (heritage experience)',
        'Nights 2–4: Nungwi/Kendwa (best beaches & nightlife)'
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Arrival & Stone Town Exploration',
          activities: [
            'Arrive at Abeid Amani Karume International Airport and transfer to hotel in Stone Town.',
            'Guided walking tour of Stone Town (UNESCO World Heritage Site)',
            'Visit Darajani Market (Shopping is Optional)',
            'Visit House of Wonders',
            'Explore Old Slave Market & Freddie Mercury House',
            'Sunset at Forodhani Gardens (famous street food market)',
            'Back to accommodation for relaxation, dinner & overnight'
          ]
        },
        {
          day: 'Day 2',
          title: 'Prison Island & Spice Tour → Transfer to Nungwi',
          activities: [
            'After Morning breakfast, boat trip to Prison Island',
            'Giant tortoise sanctuary',
            'Snorkeling in clear turquoise waters',
            'Guided Spice Farm Tour',
            'Transfer to Nungwi (North Coast).',
            'Check in at Accommodation',
            'Beach relaxation',
            'Dinner at The Jetty at Essque Zalu'
          ]
        },
        {
          day: 'Day 3',
          title: 'Mnemba Snorkeling & Kendwa Beach Party',
          activities: [
            'After breakfast, Morning boat excursion to Mnemba Atoll',
            'Dolphin spotting',
            'Snorkeling with tropical fish & coral reefs',
            'Relaxation then or go to Kendwa for nightlife (optional). Famous Full Moon Party at Kendwa Rocks (biggest beach party hotspot), Live DJs, beach bonfire, dancing till late'
          ]
        },
        {
          day: 'Day 4',
          title: 'Jozani Forest & The Rock Restaurant',
          activities: [
            'After breakfast, Morning visit to Jozani Chwaka Bay National Park',
            'See rare Red Colobus monkeys',
            'Mangrove boardwalk',
            'Vist Paje (kite surfing hotspot) Optional: Kite surfing lesson or quad biking.',
            'Return to accommodation, relaxation and overnight.'
          ]
        },
        {
          day: 'Day 5',
          title: 'Leisure & Departure',
          activities: [
            'After breakfast, check out of accommodation',
            'Traditional dhow cruise',
            'Spa treatment',
            'Visit Nungwi Turtle Aquarium',
            'Transfer to airport for departure.'
          ]
        }
      ],
      inclusions: [
        'Airport transfers',
        '4 nights’ accommodation',
        'Private vehicle & professional English-speaking guide',
        'Bottled water'
      ],
      exclusions: [
        'Flights, visa fees, travel insurance, tips, and personal expenses'
      ]
    }
  },
  {
    id: 'kigali-gorilla-trek',
    title: '5 Days Kigali City Tour & Gorilla Trekking',
    duration: '5 Days / 4 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1IScTzuRBISafG60KkQp5QVOxg2iEaoqx',
      'https://lh3.googleusercontent.com/d/1Q_f0IwkcjB4MA-izL8-uDHowgQi2RSBy'
    ],
    location: 'Rwanda',
    rating: 5.0,
    detailedItinerary: {
      subtitle: 'Kigali – Volcanoes National Park – Kigali',
      days: [
        {
          day: 'Day 1',
          title: 'Welcome to Kigali',
          activities: [
            'Visit the Kigali Genocide Memorial (powerful historical insight)',
            'Lunch and Shopping',
            'Visit the Inema Arts Center (contemporary African art)',
            'Back to Accommodation, Relaxation, Dinner & night out (Optional).'
          ]
        },
        {
          day: 'Day 2',
          title: 'Kigali Cultural & Lifestyle Tour (Explore Rwanda’s vibrant capital)',
          activities: [
            'Kimironko Market – local fabrics & crafts',
            'Campaign Against Genocide Museum',
            'Coffee experience at Question Coffee Café',
            'Sunset views from Mount Kigali',
            'Back to Accommodation, Relaxation, Dinner & night out (Optional).'
          ]
        },
        {
          day: 'Day 3',
          title: 'Kigali to Volcanoes National Park',
          activities: [
            'After breakfast, scenic 2.5-hour drive to Volcanoes National Park (part of the Virunga Mountains).',
            'After lunch Relax with volcano views, visit the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund.'
          ]
        },
        {
          day: 'Day 4',
          title: 'Gorilla Trekking Experience 🦍',
          activities: [
            'Early breakfast and transfer to park headquarters.',
            'Briefing by Rwanda Development Board rangers before trekking into the forest.',
            'Trek 2–6 hours depending on gorilla location',
            'Spend one magical hour with a habituated mountain gorilla family',
            'Photography opportunities in lush bamboo forest',
            'Return to lodge for relaxation, spa & dinner.'
          ],
          note: 'Gorilla trekking requires a Gorilla Permit which is pre-booked'
        },
        {
          day: 'Day 5',
          title: 'Return to Kigali & Departure',
          activities: [
            'After breakfast, drive back to Kigali.',
            "Visit Nyamirambo Women's Center for a community walking tour",
            'Last-minute shopping at Caplaki Craft Village (Optional)',
            'Transfer to airport for departure.'
          ]
        }
      ],
      inclusions: [
        'Airport transfers',
        '4 nights accommodation',
        'Gorilla permit',
        'Private vehicle & professional English-speaking guide',
        'All park fees',
        'Full board in Volcanoes NP',
        'Bottled water'
      ],
      exclusions: [
        'Flights, visa fees, travel insurance, tips, and personal expenses'
      ]
    }
  },
  {
    id: 'uganda-wilderness',
    title: '10 Days Uganda Wilderness Adventure Safari',
    duration: '10 Days / 9 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1FG84xhzu3YwqA22YshKfWlCCK-O6K5xA',
      'https://lh3.googleusercontent.com/d/141guIOcX6j9GzmJic0irSp45nkpca3rF'
    ],
    location: 'Uganda',
    rating: 4.9,
    detailedItinerary: {
      subtitle: 'Kampala – Jinja – Sipi – Mount Elgon – Kidepo Valley NP',
      days: [
        {
          day: 'Day 1',
          title: 'Arrival in Kampala',
          activities: [
            'Arrival at Entebbe International Airport, transfer to Kampala.',
            'Check in at Accommodation',
            'Visit Gaddafi National Mosque (city views)',
            'Explore Kabaka’s Palace',
            'Return to accommodation for relaxation, and dinner'
          ]
        },
        {
          day: 'Day 2',
          title: 'Kampala City Tour',
          activities: [
            'Uganda Museum',
            'Namugongo Martyrs Shrine',
            'Craft shopping at Buganda Road Market',
            'Kampala city center tour'
          ]
        },
        {
          day: 'Day 3',
          title: 'Kampala → Jinja',
          activities: [
            'Check out and transfer to Jinja (2–3 hrs).',
            'Check in at Accommodation',
            'Stops en route at Sezibwa Falls & Mabira Forest picnic.',
            'Visit Source of the Nile',
            'Sunset boat cruise on the Nile',
            'Return to accommodation relaxation, dinner & night out (optional)'
          ]
        },
        {
          day: 'Day 4',
          title: 'Jinja Adventure Day',
          activities: [
            'White-water rafting or Kayaking or Nile tubing',
            'Bungee jumping or Quad biking along the Nile',
            'Jinja City tour and shopping',
            'Visits railway museum',
            'Return to accommodation relaxation, dinner & night out (optional)'
          ],
          note: 'Popular activities (guests choose 2–3, not all to avoid exhaustion)'
        },
        {
          day: 'Day 5',
          title: 'Jinja → Sipi Falls',
          activities: [
            'Check out and transfer to Sipi Falls',
            'Scenic drive east to Sipi Falls.',
            'Guided hike to the three waterfalls',
            'Sunset views over Karamoja plains',
            'Return to accommodation relaxation & dinner'
          ]
        },
        {
          day: 'Day 6',
          title: 'Coffee Tour & Mount Elgon',
          activities: [
            'After breakfast, Morning Arabica coffee experience on the slopes of Mount Elgon',
            'Harvesting (seasonal)',
            'Roasting & grinding locally',
            'Cultural interaction with Sabiny community',
            'Short forest hike inside Mount Elgon National Park',
            'Cave exploration',
            'Return to accommodation relaxation & dinner'
          ]
        },
        {
          day: 'Day 7',
          title: 'Sipi → Moroto → Kidepo',
          activities: [
            'Check out and transfer to Kidepo Valley NP, Scenic drive through Karamoja region.',
            'Cultural stop in Moroto town, Arrive at Kidepo Valley National Park.',
            'Check in and Evening relaxation and dinner at accommodation.'
          ]
        },
        {
          day: 'Day 8',
          title: 'Kidepo Game Drives',
          activities: [
            'Morning & afternoon game drives, Lions, cheetahs, elephants, giraffes',
            'Visit Narus Valley wildlife concentration',
            'Kanangorok hot springs excursion',
            'Return to accommodation relaxation & dinner'
          ]
        },
        {
          day: 'Day 9',
          title: 'Karamojong Cultural Experience',
          activities: [
            'Visit a traditional Manyatta homestead',
            'Learn about pastoral lifestyle',
            'Nature walks and hikes',
            'Return to accommodation relaxation & dinner'
          ]
        },
        {
          day: 'Day 10',
          title: 'Return to Kampala / Entebbe',
          activities: [
            'Check out and transfer back to Entebbe for departure.'
          ]
        }
      ],
      highlightsTitle: 'Key Experiences',
      highlights: [
        'Nile adventure in Jinja',
        'Sipi waterfall hiking',
        'Authentic Mount Elgon coffee tour',
        'Kidepo Valley Game Drives'
      ],
      inclusions: [
        'Pickups and drop offs',
        'Nile adventure in Jinja',
        'Sipi waterfall hiking',
        'Authentic Mount Elgon coffee tour',
        'Karamoja cultural immersion',
        'Game drives',
        'Park entry fees',
        'Car hire and drive fees',
        'Private vehicle & professional English-speaking guide',
        'Full board accommodation for 9 nights',
        'Bottled water'
      ],
      exclusions: [
        'Flights, visa fees, travel insurance, tips, and personal expenses'
      ]
    }
  },
  {
    id: 'kenya-bush-beach',
    title: '7 Days Kenya Safari – Bush, City & Beach Experience',
    duration: '10 Days / 9 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1k8axhittCrROwoXhmmHlYXY2iSXHG_KF',
      'https://lh3.googleusercontent.com/d/19qwN5M2YbnGzkexGhM9iQSp96gz6kXOT'
    ],
    location: 'Kenya',
    rating: 4.8,
    detailedItinerary: {
      subtitle: 'Nairobi – Maasai Mara – Mombasa – Diani Beach',
      days: [
        {
          day: 'Day 1',
          title: 'Nairobi City Tour',
          activities: [
            'After an early morning breakfast.',
            'Visit David Sheldrick Wildlife Trust (baby elephant orphanage)',
            'Explore Giraffe Centre',
            'Nairobi city walk (KICC rooftop view, local markets)',
            'Back to Accommodation, relaxation, dinner, & night out (Optional)'
          ]
        },
        {
          day: 'Day 2',
          title: 'Nairobi – Maasai Mara National Reserve',
          activities: [
            'Scenic drive or optional flight to Maasai Mara',
            'Afternoon game drive for Lions, elephants, giraffes, cheetahs',
            'Visit a Maasai villages',
            'Return to Accommodation, relaxation, dinner and overnight stay.'
          ]
        },
        {
          day: 'Day 3',
          title: 'Full Day in Maasai Mara',
          activities: [
            'Early morning & afternoon game drives',
            'Big Five safari experience',
            'Optional hot air balloon safari (very popular activity)',
            'Return to Accommodation, relaxation, dinner and overnight stay.'
          ]
        },
        {
          day: 'Day 4',
          title: 'Train to Mombasa',
          activities: [
            'Check out and transfer to Diani Beach',
            'Morning transfer to Nairobi',
            'Take SGR train or flight to Mombasa',
            'Transfer to Diani Beach',
            'Check in at Accommodation, evening beach relaxation, diner and overnight stay.'
          ]
        },
        {
          day: 'Day 5',
          title: 'Diani Beach Relaxation & Water Activities',
          activities: [
            'Snorkeling & diving at Kisite-Mpunguti Marine Park',
            'Wasini Island dolphin tour',
            'Jet skiing',
            'Glass-bottom boat rides',
            'Beach sunset dinners',
            'Relaxation, dinner and night out (optional).'
          ]
        },
        {
          day: 'Day 6',
          title: 'Mombasa Historical Tour',
          activities: [
            'Transfer to Mombasa for cultural exploration.',
            'Visit Fort Jesus (UNESCO World Heritage Site)',
            'Old Town Mombasa (Swahili architecture)',
            'Spice markets',
            'Haller Park',
            'Return to accommodation for relaxation, dinner and overnight stay (or optional nightout).'
          ]
        },
        {
          day: 'Day 7',
          title: 'Departure',
          activities: [
            'Leisure breakfast',
            'Check out of accommodation and transfer to Moi International Airport for departure'
          ]
        }
      ],
      inclusions: [
        'Safari vehicle with professional English-speaking guide',
        '9 nights’ accommodation (full board)',
        'A train ticket',
        'All entrance fees',
        'Glass boat ride',
        'Game drives',
        'snorkeling, jet skiing and driving fees and gear'
      ],
      exclusions: [
        'Visa, international flights, tips, personal insurance, and optional activities.'
      ]
    }
  },
  {
    id: 'kenya-ultimate-safari-coast',
    title: '15 Days Ultimate Kenya Safari & Coast Experience',
    duration: '15 Days / 14 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/19iNycs38wqjizth-ePIXCdXjFXPDsyHf',
      'https://lh3.googleusercontent.com/d/1wIN1h4zxLHQ2K2wsRE_IC_XtSOdTF-8h'
    ],
    location: 'Kenya',
    rating: 4.9,
    detailedItinerary: {
      subtitle: 'Nairobi – Naivasha – Nakuru – Maasai Mara – Amboseli – Mombasa – Diani',
      days: [
        {
          day: 'Day 1',
          title: 'Arrival in Nairobi',
          activities: [
            'Airport pick-up & hotel transfer',
            'Relaxation and Leisure, dinner and overnight stay.'
          ]
        },
        {
          day: 'Day 2',
          title: 'Nairobi Wildlife & Culture',
          activities: [
            'Morning Game drive in Nairobi National Park',
            'Visit Giraffe Centre',
            'Visit Karen Blixen Museum',
            'Maasai Market shopping',
            'Return to accommodation, relaxation, dinner & night out (Optional).'
          ]
        },
        {
          day: 'Day 3',
          title: 'Nairobi – Lake Naivasha',
          activities: [
            'Checkout and transfer to Naivasha with scenic drive via Great Rift Valley viewpoint',
            'Check in at your accommodation',
            'Afternoon boat safari (hippos & fish eagles)',
            'Return to accommodation, relaxation, dinner and overnight stay (Optional night out).'
          ]
        },
        {
          day: 'Day 4',
          title: 'Lake Naivasha Adventure Day',
          activities: [
            'Walking safari on Crescent Island game sanctuary',
            "Visit Hell's Gate National Park",
            'Check out and transfer to Lake Nakuru',
            'Check in at accommodation, relaxation, dinner and overnight stay'
          ]
        },
        {
          day: 'Day 5',
          title: 'Lake Nakuru National Park',
          activities: [
            'After breakfast',
            'Flamingos & pelicans',
            'Baboon Cliff viewpoint',
            'Return to accommodation, relaxation, dinner and overnight stay'
          ]
        },
        {
          day: 'Day 6',
          title: 'Maasai Mara National Reserve',
          activities: [
            'Checkout and transfer to Maasai Mara',
            'Afternoon game drive Scenic Maasai Mara views',
            'Check in at Accommodation, relaxation, dinner and overnight stay.'
          ]
        },
        {
          day: 'Day 7',
          title: 'Full Day Maasai Mara',
          activities: [
            'Game drive in search of the Big Five and more wildlife',
            'Mara River visit',
            'Maasai village cultural visit',
            'Return to accommodation, relaxation, dinner and overnight stay'
          ]
        },
        {
          day: 'Day 8',
          title: 'Transfer to Amboseli National Park',
          activities: [
            'Check out and transfer to Amboseli NP',
            'Afternoon game drive with Mt. Kilimanjaro views'
          ]
        },
        {
          day: 'Day 9',
          title: 'Full Day Amboseli',
          activities: [
            'Morning & Evening game drives',
            'Observation Hill visit'
          ]
        },
        {
          day: 'Day 10',
          title: 'Return to Nairobi',
          activities: [
            'Check out and scenic drive back to Nairobi',
            'Optional shopping at Two Rivers Mall / Village Market',
            'Check in at accommodation, relaxation, dinner and overnight stay.'
          ]
        },
        {
          day: 'Day 11',
          title: 'SGR Train to Mombasa',
          activities: [
            'Morning Standard Gauge Railway ride',
            'Transfer to Diani Beach',
            'Check in at accommodation, beach relaxation'
          ]
        },
        {
          day: 'Day 12',
          title: 'Diani Marine Adventure',
          activities: [
            'Snorkeling at Kisite-Mpunguti Marine Park',
            'Dolphin watching',
            'Jet skiing / kitesurfing',
            'Colobus Conservation visit',
            'Beach nightlife'
          ]
        },
        {
          day: 'Day 13',
          title: 'Mombasa History & Culture',
          activities: [
            'Fort Jesus (UNESCO World Heritage Site)',
            'Explore Old Town',
            'Haller Park visit',
            'Tamarind seafood lunch',
            'Return to accommodation, relaxation, dinner and beach nightlife (optional)'
          ]
        },
        {
          day: 'Day 14',
          title: 'Kisite – Mpunguti marine National Park',
          activities: [
            'After a relaxed morning breakfast',
            'Dolphin watch and birding',
            'Historical sites visits and Wasini island and shimoni slave caves.',
            'Return to accommodation, relaxation, dinner and beach nightlife (optional)'
          ]
        },
        {
          day: 'Day 15',
          title: 'Coastal Leisure & Departure',
          activities: [
            'Relaxed beach morning',
            'Check out and transfer to Moi International Airport'
          ]
        }
      ],
      inclusions: [
        'Safari vehicle with professional English-speaking guide',
        '14 nights’ accommodation (full board)',
        'A train ticket',
        'All entrance fees',
        'Game drives',
        'snorkeling, jet skiing and driving fees and gear',
        'Pick up and drop offs',
        'Boat cruises'
      ],
      exclusions: [
        'Visa, international flights, tips, personal insurance, and optional activities'
      ]
    }
  },
  {
    id: 'uganda-13-days-wildlife',
    title: '13 Days Typical Ugandan Wildlife Safari',
    duration: '13 Days / 12 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1vgGxaOj_5p6wlUhhoXC5yrZSOVofZI2S',
      'https://lh3.googleusercontent.com/d/1L9zWnzCcHXDyr_V4qs8-P1kpiF3nd2Uq'
    ],
    location: 'Uganda',
    rating: 4.9,
    detailedItinerary: {
        subtitle: 'Kampala – Murchison – Kibale – Queen Elizabeth – Bwindi – Lake Mburo',
        days: [
            {
                day: 'Day 1',
                title: 'Arrival in Kampala',
                activities: [
                    'Airport pick-up & hotel transfer',
                    'Depending on the time of arrival, have a city tour, and local markets',
                    'Check in at accommodation, relaxation, dinner and overnight stay'
                ]
            },
            {
                day: 'Day 2',
                title: 'Kampala – Murchison Falls National Park',
                activities: [
                    'Check out and transfer to Murchison Falls',
                    'Scenic stop over at Ziwa Rhino Sanctuary for rhino tracking.',
                    'Check in at accommodation, relaxation, dinner and overnight stay'
                ]
            },
            {
                day: 'Day 3',
                title: 'Murchison Falls Safari',
                activities: [
                    'Morning game drive',
                    'Boat cruise to the base of Murchison Falls',
                    'Top-of-the-falls hike'
                ]
            },
            {
                day: 'Day 4',
                title: 'Murchison – Fort Portal',
                activities: [
                    'Check out and transfer to Fort portal',
                    'Check in at accommodation',
                    'Amabere Caves exploration, Fort portal city tour',
                    'Return to accommodation, relaxation, dinner, overnight stay (Night out optional)'
                ]
            },
            {
                day: 'Day 5',
                title: 'Semuliki National Park',
                activities: [
                    'Drive through beautiful local communities',
                    'Hot Springs visit',
                    'Nature walk in lowland tropical forest',
                    'Birdwatching',
                    'Return to accommodation, relaxation, dinner, overnight stay'
                ]
            },
            {
                day: 'Day 6',
                title: 'Kibale National Park',
                activities: [
                    'After an early morning breakfast transfer to kibale NP',
                    'Chimpanzee trekking experience',
                    'Bigodi Wetland Sanctuary community walk',
                    'Return to accommodation, relaxation, dinner, overnight stay'
                ]
            },
            {
                day: 'Day 7',
                title: 'Transfer to Queen Elizabeth National Park',
                activities: [
                    'Check out of accommodation and transfer to Queen Elizabeth NP',
                    'Evening game drive',
                    'Check in at accommodation, relaxation, dinner, overnight stay'
                ]
            },
            {
                day: 'Day 8',
                title: 'Queen Elizabeth Safari',
                activities: [
                    'Morning & Evening game drive.',
                    'Equator circles',
                    'Boat cruise on the Kazinga Channel.'
                ]
            },
            {
                day: 'Day 9',
                title: 'Queen Elizabeth – Bwindi Impenetrable National Park',
                activities: [
                    'Check out of accommodation and scenic drive to Bwindi',
                    'Scenic drive through local communities',
                    'Check in at accommodation, relaxation, dinner, overnight stay'
                ]
            },
            {
                day: 'Day 10',
                title: 'Bwindi Gorilla Trekking',
                activities: [
                    'Mountain gorilla trekking (lifetime experience)',
                    'Local community visit',
                    'Return to accommodation, relaxation, dinner, overnight stay'
                ]
            },
            {
                day: 'Day 11',
                title: 'Bwindi – Lake Mburo National Park',
                activities: [
                    'Check out of accommodation and scenic drive with countryside views',
                    'Stopover in Mbarara city',
                    'Evening game drive',
                    'Check in at accommodation'
                ]
            },
            {
                day: 'Day 12',
                title: 'Lake Mburo National Park',
                activities: [
                    'Morning game drive',
                    'Boat ride on Lake Mburo',
                    'Nature walks and birding'
                ]
            },
            {
                day: 'Day 13',
                title: 'Return to Kampala',
                activities: [
                    'Check out and transfer back to Kampala',
                    'Equator stop for photos',
                    'Transfer to Entebbe for departure'
                ]
            }
        ],
        inclusions: [
            'A safari vehicle with professional English-speaking guide',
            '12 nights’ accommodation (full board in Bwindi)',
            'Gorilla permit',
            'Park entrance fees',
            'All Boat cruise fees',
            'Game drives',
            'Chimpanzee permit',
            'Pickups and Drop offs'
        ],
        exclusions: [
            'Visa, international flights, tips, personal insurance, and optional activities'
        ]
    }
  },
  {
    id: 'rwanda-primate-safari',
    title: '7 Days Ultimate Rwanda Wildlife & Primates Safari',
    duration: '7 Days / 6 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1x5NblDuMi80XQp2pNNB317aBWOA9i1js',
      'https://lh3.googleusercontent.com/d/1zr49e7cL6O0FyPOZh6WrqegKhMcsJB7i'
    ],
    location: 'Rwanda',
    rating: 4.9,
    detailedItinerary: {
        subtitle: 'Kigali – Akagera – Nyungwe – Lake Kivu – Volcanoes NP',
        days: [
            {
                day: 'Day 1',
                title: 'Arrival & Kigali City Tour',
                activities: [
                    'Airport pick-up',
                    'Depending on the time of arrival',
                    'Visit Kigali Genocide Memorial',
                    'Inema Arts Center',
                    'Check in at accommodation, relaxation, diner and overnight stay.'
                ]
            },
            {
                day: 'Day 2',
                title: 'Kigali – Akagera National Park',
                activities: [
                    'Check out and transfer to Akagera NP',
                    'Scenic drive to eastern Rwanda',
                    'Afternoon game drive',
                    'Check in at accommodation, relaxation, diner and overnight stay.'
                ]
            },
            {
                day: 'Day 3',
                title: 'Akagera Safari – Boat Cruise',
                activities: [
                    'Early morning game drive',
                    'Boat safari on Lake Ihema (hippos & crocodiles)',
                    'Birdwatching',
                    'Return to accommodation, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 4',
                title: 'Nyungwe Forest National Park',
                activities: [
                    'Check out and transfer to Nyungwe',
                    'Morning chimpanzee and colobus monkey trekking',
                    'Canopy walk experience (suspension bridge above rainforest)',
                    'Check in at accommodation, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 5',
                title: 'Nyungwe – Lake Kivu – Volcanoes Region',
                activities: [
                    'Check out and transfer to Lake Kivu',
                    'Scenic drive north via Lake Kivu',
                    'Relaxation stop at Kibuye / Gisenyi beaches',
                    'Boat ride or kayaking on Lake Kivu',
                    'Transfer to Volcanoes National Park',
                    'Check in at accommodation, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 6',
                title: 'Volcanoes National Park – Gorilla Trekking',
                activities: [
                    'Early morning mountain gorilla trekking (lifetime experience)',
                    'Iby’Iwacu cultural village experience (optional)',
                    'Check in at accommodation, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 7',
                title: 'Return to Kigali & Departure',
                activities: [
                    'Check out of accommodation',
                    'Scenic countryside drive back to kigali',
                    'Airport transfer'
                ]
            }
        ],
        inclusions: [
            'Airport transfers',
            '6 nights’ accommodation full board',
            'Gorilla permit',
            'Private vehicle & professional English-speaking guide',
            'All park fees',
            'Bottled water',
            'Boat cruise'
        ],
        exclusions: [
            'Flights, visa fees, travel insurance, tips, and personal expenses.'
        ]
    }
  },
  {
    id: 'kenya-grand-wildlife-coast',
    title: '16 Days Kenya Grand Wildlife & Coast Safari',
    duration: '16 Days / 15 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1BH1IhzP5oanj7Zg2FuM46cLD0xjJY21M',
      'https://lh3.googleusercontent.com/d/1UpWJoau6bmKC_BNdBn6cj62zaYujlZJX'
    ],
    location: 'Kenya',
    rating: 4.9,
    detailedItinerary: {
        subtitle: 'Nairobi – Amboseli – Tsavo – Mombasa – Diani – Naivasha – Nakuru – Aberdare',
        days: [
            {
                day: 'Day 1',
                title: 'Arrival – Nairobi',
                activities: [
                    'Airport transfer',
                    'Depending on the time of arrival you can have a city tour',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 2',
                title: 'Nairobi – Amboseli National Park',
                activities: [
                    'After breakfast, check out and transfer to Amboseli',
                    'Afternoon game drive',
                    'Views of Mount Kilimanjaro',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 3',
                title: 'Full Day Amboseli',
                activities: [
                    'Morning & sunset game drives',
                    'Visit Maasai village'
                ]
            },
            {
                day: 'Day 4',
                title: 'Amboseli – Tsavo West National Park',
                activities: [
                    'Check out and transfer to Tsavo NP',
                    'Afternoon Game drive',
                    'Visit Mzima Springs',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 5',
                title: 'Tsavo West Safari',
                activities: [
                    'Morning game drive',
                    'Rhino sanctuary visit',
                    'Evening and sunset game drive'
                ]
            },
            {
                day: 'Day 6',
                title: 'Tsavo West – Tsavo East National Park',
                activities: [
                    'Check out and transfer to Tsavo East',
                    'Afternoon game drive',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 7',
                title: 'Tsavo East Safari',
                activities: [
                    'Early morning game drive',
                    'Red elephants & lions',
                    'Evening game drive',
                    'Return to at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 8',
                title: 'Tsavo – Mombasa',
                activities: [
                    'Check out and drive to the coast',
                    'Relax at Nyali Beach',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 9',
                title: 'Mombasa History',
                activities: [
                    'Visit Fort Jesus (UNESCO World Heritage Site)',
                    'Explore Old Town',
                    'Visit Haller Park',
                    'Check in at accommodation later, relaxation, and dinner and beach night life (optional).'
                ]
            },
            {
                day: 'Day 10',
                title: 'Diani Beach',
                activities: [
                    'Check out and transfer to Diani',
                    'Beach relaxation',
                    'Check in at accommodation later, relaxation, and dinner and beach night life.'
                ]
            },
            {
                day: 'Day 11',
                title: 'Diani Marine Adventure',
                activities: [
                    'Snorkeling at Kisite Marine Park',
                    'Dolphin watching',
                    'Jet skiing / kitesurfing',
                    'Relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 12',
                title: 'Fly to Nairobi – Lake Naivasha',
                activities: [
                    'After an early Morning breakfast checkout and flight to Nairobi',
                    'Drive to Naivasha',
                    'Boat safari cruise',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 13',
                title: 'Lake Nakuru National Park',
                activities: [
                    'Cycling at Hell\'s Gate National Park',
                    'Rhino tracking & flamingos',
                    'Return to accommodation later, relaxation, and dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 14',
                title: 'Aberdare National Park',
                activities: [
                    'Check out and transfer to Aderdare',
                    'Waterfall walk',
                    'Tree-lodge wildlife viewing',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 15',
                title: 'Nairobi National Park',
                activities: [
                    'After Morning check out and transfer to Nairobi',
                    'Check in at accommodation',
                    'Afternoon game drive in Nairobi National Park',
                    'Return to accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 16',
                title: 'Nairobi City Tour & Departure',
                activities: [
                    'Check out and visit Giraffe Centre',
                    'Maasai Market shopping',
                    'Airport transfer'
                ]
            }
        ],
        inclusions: [
            'Airport transfers',
            '15 nights’ accommodation full board',
            'Inland flights',
            'Private vehicle & professional English-speaking guide',
            'All park fees',
            'Boat cruise',
            'Snorkeling, skiing, gear'
        ],
        exclusions: [
            'Flights, visa fees, travel insurance, tips, and personal expenses'
        ]
    }
  },
  {
    id: 'tanzania-northern-circuit',
    title: '8 Days Northern Tanzania Wildlife & Cultural Safari',
    duration: '8 Days / 7 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1BRT7-faIJLaMfVHwsITcEtq_dQFFDBjc',
      'https://lh3.googleusercontent.com/d/1-kE4ILXfvgwcQ1VW3tYjsclKLec9rllT'
    ],
    location: 'Tanzania',
    rating: 4.8,
    detailedItinerary: {
        subtitle: 'Arusha – Tarangire – Lake Manyara – Serengeti – Ngorongoro – Lake Eyasi',
        days: [
            {
                day: 'Day 1',
                title: 'Arrival – Arusha',
                activities: [
                    'Airport transfer',
                    'Depending on the time of arrival, brief city tour (Maasai Market & Cultural Heritage Centre)',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 2',
                title: 'Arusha – Tarangire National Park',
                activities: [
                    'Check out and transfer to Tarangire NP',
                    'Full day game drive',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 3',
                title: 'Tarangire – Lake Manyara National Park',
                activities: [
                    'Check out and transfer to Lake Manyara',
                    'Game drive',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 4',
                title: 'Lake Manyara – Serengeti National Park',
                activities: [
                    'Check out and transfer Serengeti NP',
                    'Afternoon game drive in Serengeti plains',
                    'Check in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 5',
                title: 'Full Day Serengeti Safari',
                activities: [
                    'Sunrise & sunset game drives',
                    'Big Five sightings',
                    'Optional hot air balloon safari',
                    'Return to accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 6',
                title: 'Serengeti – Ngorongoro Crater',
                activities: [
                    'Check out and transfer to Ngorongoro',
                    'Check in at accommodation',
                    'Descend into the crater (UNESCO site)',
                    'Nature walks and game drive',
                    'Return to accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 7',
                title: 'Lake Eyasi',
                activities: [
                    'Visit Lake Eyasi (flamingos & scenic views)',
                    'Nature walks and hikes',
                    'Return in at accommodation later, relaxation, dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 8',
                title: 'Return to Arusha',
                activities: [
                    'After breakfast, Checkout and transfer to Arusha',
                    'Departure transfer'
                ]
            }
        ],
        inclusions: [
            'Airport transfers',
            '7 nights’ accommodation full board',
            'Nature walks',
            'Private vehicle & professional English-speaking guide',
            'All park fees'
        ],
        exclusions: [
            'Flights, visa fees, travel insurance, tips, and personal expenses'
        ]
    }
  },
  {
    id: 'east-africa-grand-circuit',
    title: '21 Days East Africa Grand Circuit Safari',
    duration: '21 Days / 20 Nights',
    price: '',
    images: [
      'https://lh3.googleusercontent.com/d/1H5BUNIP68hvzQmCNLVtPXOSoQR38MmR2',
      'https://lh3.googleusercontent.com/d/1wo3jdJg5cSOMrwzFSXaunLEkB1ZpUuvV'
    ],
    location: 'East Africa',
    rating: 5.0,
    detailedItinerary: {
        subtitle: 'Rwanda – Uganda – Kenya – Tanzania – Zanzibar',
        days: [
            {
                day: 'Day 1',
                title: 'Arrival – Kigali (Rwanda)',
                activities: [
                    'Airport pickup',
                    'Depending on the time of arrival, visit Kigali Genocide Memorial and Kimironko Market',
                    'Check in at accommodation, relaxation, and dinner and night out (optional)'
                ]
            },
            {
                day: 'Day 2',
                title: 'Kigali – Akagera National Park',
                activities: [
                    'Check out and transfer to Akagera NP',
                    'Afternoon game drive & Boat cruise on Lake Ihema',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 3',
                title: 'Akagera – Nyungwe Forest National Park',
                activities: [
                    'Early morning Check out and transfer to Nyungwe NP',
                    'High canopy walk, hiking',
                    'Nature walks and birding',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 4',
                title: 'Nyungwe – Transfer to Uganda',
                activities: [
                    'Check out and Cross to Uganda (Cyanika/Katuna border)',
                    'Arrive in Uganda and Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 5',
                title: 'Bwindi Impenetrable National Park (Uganda)',
                activities: [
                    'Gorilla trekking',
                    'Batwa cultural experience',
                    'Return to accommodation later, relaxation, and dinner and overnight stay.'
                ]
            },
            {
                day: 'Day 6',
                title: 'Bwindi – Queen Elizabeth National Park',
                activities: [
                    'Check out and Transfer to queen Elizabeth',
                    'Tree-climbing lions game drive',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 7',
                title: 'Queen Elizabeth National Park',
                activities: [
                    'Morning game drive',
                    'Kazinga Channel boat cruise',
                    'Equator circles',
                    'Return to accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 8',
                title: 'Transfer to Kampala',
                activities: [
                    'Check out and transfer to kampala',
                    'En route stop at the Equator',
                    'Check in at accommodation, relaxation, and dinner and night out (optional)'
                ]
            },
            {
                day: 'Day 9',
                title: 'Fly to Nairobi (Kenya)',
                activities: [
                    'Airport pick up and check at accommodation',
                    'Giraffe Centre',
                    'Karen Blixen Museum',
                    'Return to accommodation later, relaxation, and dinner and night out (optional)'
                ]
            },
            {
                day: 'Day 10',
                title: 'Nairobi National Park',
                activities: [
                    'Half-day game drive',
                    'Elephant Orphanage',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 11',
                title: 'Nairobi – Mombasa',
                activities: [
                    'Check out and transfer to Mombasa by flight',
                    'Check in at accommodation, relaxation, and dinner and overnight stay',
                    'Visit old Mombasa and cultural tour',
                    'Fort Jesus tour',
                    'Transfer to Diani Check in at accommodation later, relaxation, and dinner and beach night life (optional)'
                ]
            },
            {
                day: 'Day 12',
                title: 'Diani Beach',
                activities: [
                    'Snorkeling',
                    'Wasini island / marie park excursion',
                    'Shimoni historical tour',
                    'Return to accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 13',
                title: 'Fly to Arusha (Tanzania)',
                activities: [
                    'Check out and airport drop off',
                    'Airport pick up and transfer to accommodation',
                    'Relax & cultural market visit'
                ]
            },
            {
                day: 'Day 14',
                title: 'Arusha – Tarangire National Park',
                activities: [
                    'Check out and transfer to Tarangire',
                    'Full-day game drive',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 15',
                title: 'Tarangire – Serengeti National Park',
                activities: [
                    'Check out and transfer to Serengeti NP',
                    'Afternoon game drive',
                    'Check in at accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 16',
                title: 'Serengeti National Park',
                activities: [
                    'Full-day safari Big Five & Great Migration (seasonal)',
                    'Optional hot air balloon safari',
                    'Return to accommodation later, relaxation, and dinner and overnight stay'
                ]
            },
            {
                day: 'Day 17',
                title: 'Serengeti – Arusha – Zanzibar',
                activities: [
                    'Check out and transfer to Arusha',
                    'Fight to Zanzibar',
                    'Arrival and pick up then check in at accommodation, relaxation, night out (optional)'
                ]
            },
            {
                day: 'Day 18',
                title: 'Zanzibar Stone Town',
                activities: [
                    'Guided walking tour of Stone Town (UNESCO World Heritage Site)',
                    'Visit House of Wonders',
                    'A boat trip to Prison Island',
                    'Guided tour of spice farm',
                    'Back to accommodation for relaxation, dinner & overnight'
                ]
            },
            {
                day: 'Day 19',
                title: 'Transfer to Nungwi',
                activities: [
                    'Check out and Transfer to Nungwi (North Coast).',
                    'Check in at Accommodation',
                    'Dolphin spotting',
                    'Snorkeling with tropical fish & coral reefs',
                    'Return to accommodation, relaxation, beach night life.'
                ]
            },
            {
                 day: 'Day 20',
                 title: 'Nungwi Beach Relaxation',
                 activities: [
                     'Full day relaxation at the beach',
                     'Water sports or leisure walks',
                     'Dinner and overnight stay'
                 ]
            },
            {
                day: 'Day 21',
                title: 'Departure',
                activities: [
                    'After breakfast, check out',
                    'Airport transfer'
                ]
            }
        ],
        inclusions: [
            'Airport transfers',
            '20 nights’ accommodation full board',
            'Gorilla permit',
            'Private vehicle & professional English-speaking guide',
            'All park fees',
            'Bottled water',
            'Boat cruise',
            'Inland flights',
            'Snorkeling gear and fees'
        ],
        exclusions: [
            'Flights, visa fees, travel insurance, tips, and personal expenses'
        ]
    }
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Expert Guides',
    description: 'Our guides are certified experts with deep knowledge of local flora and fauna.',
    icon: Compass
  },
  {
    title: 'Tailored Experiences',
    description: 'Every itinerary is customized to your preferences, budget, and travel style.',
    icon: Map
  },
  {
    title: 'Sustainable Tourism',
    description: 'We are committed to conservation and supporting local communities.',
    icon: Leaf
  },
  {
    title: 'Luxury & Comfort',
    description: 'Hand-picked lodges and camps ensuring the best rest after your adventure.',
    icon: Sunset
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Amara Julie',
    location: 'Kenya',
    text: 'Chakala Tours planned the perfect honeymoon for us. The guides were incredible and the lodges were breathtaking.',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Jenkins',
    location: 'Scotland',
    text: 'Seeing the gorillas in Uganda was a life-changing experience. Thank you for the seamless organization.',
    rating: 5
  },
  {
    id: '3',
    name: 'Paul Elena',
    location: 'Denmark',
    text: 'Professional, friendly, and deeply knowledgeable. I recommend Chakala to anyone visiting East Africa.',
    rating: 5
  }
];