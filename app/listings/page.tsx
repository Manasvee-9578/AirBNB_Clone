"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useSearchParams } from 'next/navigation'
import { MapPin, Star, ChevronDown, Search } from 'lucide-react'
import { createClient } from "@/lib/supabase/client"

const PROPERTIES_DB = [
  {
    id: 1,
    title: "Luxury Beachfront Villa in Goa",
    location: "Baga Beach, Goa",
    state: "Goa",
    price: 8500,
    rating: 4.89,
    reviews: 127,
    type: "Entire villa",
    image: "/luxury-beachfront-villa-goa-sunset-private-pool.jpg",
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
    type: "Entire houseboat",
    image: "/traditional-houseboat-kerala-backwaters-sunset.jpg",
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
    type: "Entire palace",
    image: "/heritage-palace-jaipur-rajasthan-luxury-royal.jpg",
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
    type: "Entire cottage",
    image: "/mountain-cottage-manali-himalayas-snow-luxury.jpg",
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
    type: "Entire resort",
    image: "/beach-resort-colva-goa-white-sand-tropical.jpg",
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
    type: "Entire bungalow",
    image: "/hill-station-bungalow-ooty-tamil-nadu-misty.jpg",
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
    type: "Entire apartment",
    image: "/modern-luxury-apartment-bandra-mumbai-cityscape.jpg",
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
    type: "Entire ashram",
    image: "/yoga-retreat-ashram-rishikesh-ganga-river.jpg",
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
    type: "Entire resort",
    image: "/lakeside-resort-udaipur-city-palace-lake.jpg",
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
    type: "Entire villa",
    image: "/spice-farm-houseboat-kochi-kerala-chinese-nets.jpg",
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
    type: "Entire camp",
    image: "/desert-camp-jaisalmer-thar-desert-golden-dunes.jpg",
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
    type: "Entire villa",
    image: "/island-villa-andaman-havelock-beach-tropical.jpg",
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
    type: "Entire cottage",
    image: "/tea-plantation-cottage-darjeeling-misty-himalayan.jpg",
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
    type: "Entire resort",
    image: "/riverside-resort-rishikesh-ganga-river-adventure.jpg",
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
    type: "Entire houseboat",
    image: "/houseboat-kumarakom-kerala-bird-sanctuary.jpg",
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
    type: "Entire villa",
    image: "/fort-heritage-goa-historic-mansion-ocean-views.jpg",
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
    type: "Entire bungalow",
    image: "/hilly-retreat-mussoorie-himalayan-mall-road.jpg",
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
    type: "Entire homestay",
    image: "/backwater-homestay-alleppey-kerala-village-life.jpg",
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
    type: "Entire tent",
    image: "/luxury-tent-resort-pushkar-desert-lake-glamping.jpg",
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
    type: "Entire shack",
    image: "/beachside-shack-gokarna-beach-karnataka-sunset.jpg",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    description: "Budget-friendly beachside retreat with direct sand access. Perfect for backpackers and beach lovers seeking simplicity and natural beauty. Wake up to beach waves and unobstructed ocean sunrises."
  },
]

export default function ListingsPage() {
  const searchParams = useSearchParams()
  const [listings, setListings] = useState([])
  const [filters, setFilters] = useState({
    priceRange: "any",
    rating: "any",
    type: "any",
  })
  const [searchQuery, setSearchQuery] = useState("")
  const hasRunEffect = useRef(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (hasRunEffect.current) return
    hasRunEffect.current = true

    const loadListings = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .order("id", { ascending: true })

        if (error) {
          console.error("[v0] Error fetching listings from Supabase:", error.message)
          console.log("[v0] Falling back to hardcoded properties and localStorage")
          setListings(PROPERTIES_DB)
          
          // Try to add user listings from localStorage
          const savedListings = localStorage.getItem("userListings")
          if (savedListings) {
            try {
              const userListings = JSON.parse(savedListings)
              setListings([...PROPERTIES_DB, ...userListings])
            } catch (e) {
              console.error("[v0] Error parsing user listings:", e)
            }
          }
          setIsLoading(false)
          return
        }

        console.log("[v0] Loaded listings:", data?.length)
        setListings(data || PROPERTIES_DB)
        
        // Set search query from params
        const destination = searchParams.get("destination") || ""
        if (destination) {
          setSearchQuery(destination)
        }
      } catch (error) {
        console.error("[v0] Fetch error:", error instanceof Error ? error.message : String(error))
        setListings(PROPERTIES_DB)
        const savedListings = localStorage.getItem("userListings")
        if (savedListings) {
          try {
            const userListings = JSON.parse(savedListings)
            setListings(prev => [...prev, ...userListings])
          } catch (e) {
            console.error("[v0] Error parsing user listings:", e)
          }
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadListings()
  }, [searchParams])

  const filteredListings = listings.filter((listing) => {
    if (filters.priceRange !== "any") {
      const [min, max] = filters.priceRange.split("-").map(Number)
      if (listing.price < min || (max && listing.price > max)) return false
    }
    if (filters.type !== "any" && listing.type !== filters.type) return false
    if (
      searchQuery &&
      !listing.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !listing.location.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !listing.state.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold">🇮🇳</span>
            </div>
            <span className="hidden sm:inline font-bold text-accent">StayIndia</span>
          </Link>
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-border focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-72 border-r border-border p-6 bg-muted/20 min-h-screen sticky top-20">
          <h3 className="font-bold text-lg mb-6">Filters</h3>

          <div className="mb-6">
            <label className="flex items-center justify-between font-semibold mb-3 cursor-pointer">
              <span>Price range (₹)</span>
              <ChevronDown size={16} />
            </label>
            <select
              value={filters.priceRange}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="any">Any price</option>
              <option value="0-5000">Under ₹5,000</option>
              <option value="5000-10000">₹5,000 - ₹10,000</option>
              <option value="10000-15000">₹10,000 - ₹15,000</option>
              <option value="15000-50000">Over ₹15,000</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="flex items-center justify-between font-semibold mb-3 cursor-pointer">
              <span>Property type</span>
              <ChevronDown size={16} />
            </label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="any">All types</option>
              <option value="Entire villa">Entire villa</option>
              <option value="Entire houseboat">Entire houseboat</option>
              <option value="Entire palace">Entire palace</option>
              <option value="Entire cottage">Entire cottage</option>
              <option value="Entire resort">Entire resort</option>
              <option value="Entire apartment">Entire apartment</option>
              <option value="Entire ashram">Entire ashram</option>
              <option value="Entire camp">Entire camp</option>
              <option value="Entire homestay">Entire homestay</option>
              <option value="Entire tent">Entire tent</option>
              <option value="Entire shack">Entire shack</option>
            </select>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">{filteredListings.length} stays available</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <Link key={listing.id} href={`/listings/${listing.id}`} className="group cursor-pointer">
                  <div className="relative mb-4 overflow-hidden rounded-xl">
                    <img
                      src={listing.image || "/placeholder.svg"}
                      alt={listing.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-semibold group-hover:underline">{listing.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin size={14} />
                        {listing.location}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{listing.type}</p>
                    <div className="flex justify-between items-center pt-2">
                      <p className="font-semibold">₹{Math.round(listing.price).toLocaleString()} per night</p>
                      <div className="flex items-center gap-1">
                        <Star size={14} className="fill-foreground" />
                        <span className="text-sm font-medium">{listing.rating?.toFixed(2) || 'N/A'}</span>
                        <span className="text-sm text-muted-foreground">({listing.reviews || 0})</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
