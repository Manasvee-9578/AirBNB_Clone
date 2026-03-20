import { generateText } from 'ai';

const PROPERTIES = [
  {
    id: 1,
    title: "Luxury Beachfront Villa in Goa",
    location: "Baga Beach, Goa",
    state: "Goa",
    price: 8500,
    rating: 4.89,
    reviews: 127,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    description: "Wake up to the sound of Arabian Sea waves and enjoy stunning ocean views from this luxurious beachfront villa in Goa. Featuring 4 bedrooms, 3 bathrooms, and world-class amenities including a private pool and direct beach access."
  },
  {
    id: 2,
    title: "Traditional Houseboat in Alleppey",
    location: "Backwaters, Alleppey, Kerala",
    state: "Kerala",
    price: 6500,
    rating: 4.95,
    reviews: 89,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: "Experience the serene beauty of Kerala's backwaters from this authentic houseboat. Float peacefully through coconut groves and traditional villages. Includes meals prepared by a private chef and stunning sunset views."
  },
  {
    id: 3,
    title: "Heritage Palace in Jaipur",
    location: "City Center, Jaipur, Rajasthan",
    state: "Rajasthan",
    price: 7200,
    rating: 4.92,
    reviews: 156,
    bedrooms: 5,
    bathrooms: 4,
    guests: 10,
    description: "Stay in a magnificent heritage palace in the Pink City. This royal estate features intricate Rajasthani architecture, courtyards, and luxurious amenities. Perfect for experiencing the grandeur of Jaipur."
  },
  {
    id: 4,
    title: "Mountain Cottage in Manali",
    location: "Old Manali, Himachal Pradesh",
    state: "Himachal Pradesh",
    price: 5800,
    rating: 4.98,
    reviews: 203,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Cozy mountain retreat nestled in the Himalayas with breathtaking views of snow-capped peaks. Features a warm fireplace, wooden interiors, and a garden. Perfect for nature lovers and adventure seekers."
  },
  {
    id: 5,
    title: "Beach Resort in Colva",
    location: "Colva Beach, Goa",
    state: "Goa",
    price: 6200,
    rating: 4.85,
    reviews: 94,
    bedrooms: 3,
    bathrooms: 3,
    guests: 6,
    description: "Exclusive beachfront resort with direct access to pristine Colva Beach. Relax by the infinity pool, enjoy water sports, and experience authentic Goan cuisine at the on-site restaurant."
  },
  {
    id: 6,
    title: "Hill Station Bungalow in Ooty",
    location: "Main Bazaar, Ooty, Tamil Nadu",
    state: "Tamil Nadu",
    price: 5200,
    rating: 4.88,
    reviews: 112,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Colonial-era bungalow in the misty hills of Ooty. Surrounded by tea gardens and botanical beauty, this property offers a peaceful retreat with scenic views and a cozy ambiance."
  },
  {
    id: 7,
    title: "Modern Apartment in Mumbai",
    location: "Bandra, Mumbai, Maharashtra",
    state: "Maharashtra",
    price: 7800,
    rating: 4.91,
    reviews: 145,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Sleek modern apartment in trendy Bandra with panoramic city views. Close to restaurants, beaches, and entertainment. Fully equipped with contemporary furnishings and high-tech amenities."
  },
  {
    id: 8,
    title: "Yoga Retreat Ashram in Rishikesh",
    location: "Yoga Capital, Rishikesh, Uttarakhand",
    state: "Uttarakhand",
    price: 4500,
    rating: 4.96,
    reviews: 178,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    description: "Tranquil ashram overlooking the sacred Ganga River. Offering daily yoga classes, meditation sessions, and vegetarian meals. Experience spiritual awakening and wellness in this peaceful sanctuary."
  },
  {
    id: 9,
    title: "Lakeside Resort in Udaipur",
    location: "Lake Pichola, Udaipur, Rajasthan",
    state: "Rajasthan",
    price: 7500,
    rating: 4.93,
    reviews: 134,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    description: "Experience the romance of Udaipur at this stunning lakeside resort overlooking the City Palace. Featuring marble courtyards, exotic gardens, and authentic Rajasthani cuisine. Perfect for honeymooners and luxury seekers."
  },
  {
    id: 10,
    title: "Houseboats & Spice Farms Stay in Kochi",
    location: "Fort Kochi, Kerala",
    state: "Kerala",
    price: 5900,
    rating: 4.87,
    reviews: 98,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Discover the historic Fort Kochi with its colonial charm and ancient spice markets. Stay in a traditional villa with access to spice farms and iconic Chinese fishing nets. Experience Kerala's rich heritage and culinary traditions."
  },
  {
    id: 11,
    title: "Desert Camp in Jaisalmer",
    location: "Thar Desert, Jaisalmer, Rajasthan",
    state: "Rajasthan",
    price: 4800,
    rating: 4.90,
    reviews: 167,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: "Camp under the stars in the golden dunes of Thar Desert. Experience traditional Rajasthani hospitality with camel safaris, folk performances, and authentic cuisine. Wake up to stunning desert sunrises."
  },
  {
    id: 12,
    title: "Island Villa in Andaman",
    location: "Havelock Island, Andaman & Nicobar Islands",
    state: "Andaman & Nicobar Islands",
    price: 8200,
    rating: 4.94,
    reviews: 112,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Escape to this tropical paradise villa on Havelock Island. Direct access to pristine beaches with crystal-clear turquoise waters perfect for snorkeling. Experience untouched island beauty with luxury comfort."
  },
  {
    id: 13,
    title: "Tea Plantation Cottage in Darjeeling",
    location: "Darjeeling, West Bengal",
    state: "West Bengal",
    price: 5400,
    rating: 4.92,
    reviews: 89,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: "Stay amidst rolling tea gardens in the Himalayas with panoramic views of Kanchenjunga. Experience authentic tea plucking, local cuisine, and the misty mountain mornings. A perfect retreat for nature lovers."
  },
  {
    id: 14,
    title: "Riverside Resort in Rishikesh",
    location: "Riverside, Rishikesh, Uttarakhand",
    state: "Uttarakhand",
    price: 5100,
    rating: 4.91,
    reviews: 145,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Adventure and tranquility meet at this riverside resort. Perfect base for white-water rafting, adventure sports, and spiritual retreats. Enjoy Ayurvedic treatments and Ganga Aarti ceremonies."
  },
  {
    id: 15,
    title: "Houseboat in Kumarakom",
    location: "Kumarakom, Kerala",
    state: "Kerala",
    price: 6800,
    rating: 4.96,
    reviews: 125,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: "Float through Kerala's backwaters in this luxury houseboat near the Kumarakom Bird Sanctuary. Watch migratory birds, enjoy Ayurvedic spa treatments, and savor Kerala cuisine prepared on board."
  },
  {
    id: 16,
    title: "Fort Heritage Stay in Goa",
    location: "Fort Aguada, Goa",
    state: "Goa",
    price: 7100,
    rating: 4.89,
    reviews: 108,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    description: "Reside in a restored heritage mansion overlooking the Arabian Sea near historic Fort Aguada. Experience Goan colonial architecture, Portuguese heritage, and modern luxury amenities combined."
  },
  {
    id: 17,
    title: "Hilly Retreat in Mussoorie",
    location: "Mussoorie, Uttarakhand",
    state: "Uttarakhand",
    price: 5600,
    rating: 4.88,
    reviews: 96,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    description: "Classic hill station retreat with panoramic valley views and proximity to Mussoorie Mall Road. Enjoy nature walks, adventure activities, and cozy fireplace evenings in this charming mountain bungalow."
  },
  {
    id: 18,
    title: "Backwater Homestay in Alleppey",
    location: "Alleppey, Kerala",
    state: "Kerala",
    price: 4200,
    rating: 4.94,
    reviews: 156,
    bedrooms: 2,
    bathrooms: 1,
    guests: 3,
    description: "Experience authentic Kerala village life in this family-run homestay. Enjoy home-cooked meals, fishing in backwaters, and interact with local communities. Immerse yourself in genuine Kerala hospitality."
  },
  {
    id: 19,
    title: "Luxury Tent Resort in Pushkar",
    location: "Pushkar, Rajasthan",
    state: "Rajasthan",
    price: 6500,
    rating: 4.91,
    reviews: 118,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    description: "Experience glamorous desert camping near the sacred Pushkar Lake. Luxurious tents with modern amenities, camel safaris, and access to the famous Pushkar Camel Fair season. Perfect blend of adventure and comfort."
  },
  {
    id: 20,
    title: "Beachside Shack in Gokarna",
    location: "Gokarna Beach, Karnataka",
    state: "Karnataka",
    price: 3800,
    rating: 4.85,
    reviews: 142,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    description: "Budget-friendly beachside retreat with direct sand access. Perfect for backpackers and beach lovers seeking simplicity and natural beauty. Wake up to beach waves and unobstructed ocean sunrises."
  }
];

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const userMessage = messages[messages.length - 1]?.text || "";
    const text = getLocalResponse(userMessage, PROPERTIES);

    return Response.json({ text });
  } catch (error) {
    console.error("[v0] Chat API error:", error);
    return Response.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}

function getLocalResponse(userMessage: string, properties: any[]): string {
  const lower = userMessage.toLowerCase();

  // Match specific property names or locations
  for (const prop of properties) {
    const propLower = `${prop.title} ${prop.location}`.toLowerCase();
    if (lower.includes(prop.title.toLowerCase()) || lower.includes(prop.location.toLowerCase().split(',')[0])) {
      return `${prop.title} in ${prop.location} offers ${prop.bedrooms} bedrooms, ${prop.bathrooms} bathrooms for ₹${prop.price}/night with a ${prop.rating}★ rating from ${prop.reviews} reviews. Perfect for ${prop.guests} guests. ${prop.description}`;
    }
  }

  // Match by state - return ALL properties in that state
  const stateMatches: { [key: string]: string } = {
    'goa': 'Goa',
    'kerala': 'Kerala',
    'rajasthan': 'Rajasthan',
    'himachal': 'Himachal Pradesh',
    'tamil nadu': 'Tamil Nadu',
    'maharashtra': 'Maharashtra',
    'uttarakhand': 'Uttarakhand',
    'west bengal': 'West Bengal',
    'karnataka': 'Karnataka',
    'andaman': 'Andaman & Nicobar Islands'
  };

  for (const [key, state] of Object.entries(stateMatches)) {
    if (lower.includes(key)) {
      const matching = properties.filter(p => p.state === state);
      if (matching.length > 0) {
        const suggestions = matching.map(p => `${p.title} (₹${p.price}/night, ${p.rating}★)`).join(', ');
        return `Found ${matching.length} amazing properties in ${state}: ${suggestions}`;
      }
    }
  }

  // Match by type/category keywords
  if (lower.includes('beach') || lower.includes('coast') || lower.includes('water')) {
    const beaches = properties.filter(p => p.title.toLowerCase().includes('beach') || p.title.toLowerCase().includes('villa') || p.title.toLowerCase().includes('resort') || p.description.toLowerCase().includes('beach'));
    if (beaches.length > 0) {
      const suggestions = beaches.slice(0, 3).map(p => `${p.title} (₹${p.price}/night)`).join(', ');
      return `Perfect beach stays: ${suggestions}. All feature pristine coastal access and ocean views!`;
    }
  }

  if (lower.includes('mountain') || lower.includes('hill') || lower.includes('snow') || lower.includes('trek')) {
    const mountains = properties.filter(p => p.title.toLowerCase().includes('mountain') || p.title.toLowerCase().includes('cottage') || p.title.toLowerCase().includes('retreat') || p.description.toLowerCase().includes('mountain') || p.description.toLowerCase().includes('himalaya'));
    if (mountains.length > 0) {
      const suggestions = mountains.slice(0, 3).map(p => `${p.title} (₹${p.price}/night)`).join(', ');
      return `Stunning mountain escapes: ${suggestions}. Experience fresh air, stunning peaks, and peaceful retreats!`;
    }
  }

  if (lower.includes('heritage') || lower.includes('palace') || lower.includes('fort') || lower.includes('history')) {
    const heritage = properties.filter(p => p.title.toLowerCase().includes('palace') || p.title.toLowerCase().includes('heritage') || p.title.toLowerCase().includes('fort') || p.description.toLowerCase().includes('heritage'));
    if (heritage.length > 0) {
      const suggestions = heritage.slice(0, 3).map(p => `${p.title} (₹${p.price}/night)`).join(', ');
      return `Luxurious heritage stays: ${suggestions}. Immerse yourself in royal history and architectural grandeur!`;
    }
  }

  if (lower.includes('yoga') || lower.includes('spiritual') || lower.includes('meditation') || lower.includes('wellness')) {
    const wellness = properties.filter(p => p.title.toLowerCase().includes('yoga') || p.title.toLowerCase().includes('ashram') || p.description.toLowerCase().includes('yoga') || p.description.toLowerCase().includes('spiritual'));
    if (wellness.length > 0) {
      const suggestions = wellness.slice(0, 3).map(p => `${p.title} (₹${p.price}/night)`).join(', ');
      return `Transform your life: ${suggestions}. Find inner peace and rejuvenate at these wellness sanctuaries!`;
    }
  }

  // Match by price range
  if (lower.includes('budget') || lower.includes('cheap') || lower.includes('affordable')) {
    const budget = properties.filter(p => p.price <= 5000).sort((a, b) => a.price - b.price);
    if (budget.length > 0) {
      const suggestions = budget.slice(0, 3).map(p => `${p.title}: ₹${p.price}/night (${p.rating}★)`).join(', ');
      return `Great budget options found: ${suggestions}. All under ₹5000/night with excellent ratings!`;
    }
  }

  if (lower.includes('luxury') || lower.includes('premium') || lower.includes('expensive') || lower.includes('high-end')) {
    const luxury = properties.filter(p => p.price >= 7500).sort((a, b) => b.price - a.price);
    if (luxury.length > 0) {
      const suggestions = luxury.slice(0, 3).map(p => `${p.title}: ₹${p.price}/night (${p.rating}★)`).join(', ');
      return `Premium luxury properties: ${suggestions}. Experience ultimate comfort and world-class amenities!`;
    }
  }

  // Match by guest count
  if (lower.includes('family') || lower.includes('group')) {
    const largePlaces = properties.filter(p => p.guests >= 6).sort((a, b) => b.guests - a.guests);
    if (largePlaces.length > 0) {
      const suggestions = largePlaces.slice(0, 3).map(p => `${p.title} (${p.guests} guests, ₹${p.price}/night)`).join(', ');
      return `Spacious family getaways: ${suggestions}. Perfect for large groups to enjoy together!`;
    }
  }

  // Default response with examples
  return "I can help you find amazing properties across India! Try asking about: beach stays in Goa, mountains in Himachal, heritage palaces in Rajasthan, yoga retreats in Rishikesh, budget options, luxury resorts, or specific states. What are you looking for?";
}
