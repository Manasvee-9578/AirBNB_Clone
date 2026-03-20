"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { MapPin, Star, Search, LogOut } from 'lucide-react'
import { createClient } from "@/lib/supabase/client"
import AIChatbot from "@/components/ai-chatbot"

export default function HomePage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [allListings, setAllListings] = useState([])

  const loadListings = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .order("id", { ascending: true })

      if (error) {
        console.error("[v0] Error fetching listings from Supabase:", error.message)
        console.log("[v0] Falling back to localStorage properties")
        const savedListings = localStorage.getItem("userListings")
        if (savedListings) {
          try {
            setAllListings(JSON.parse(savedListings))
          } catch (e) {
            console.error("[v0] Error parsing saved listings:", e)
            setAllListings([])
          }
        }
        return
      }

      console.log("[v0] Loaded listings from Supabase:", data?.length)
      setAllListings(data || [])
    } catch (error) {
      console.error("[v0] Fetch error:", error instanceof Error ? error.message : String(error))
      const savedListings = localStorage.getItem("userListings")
      if (savedListings) {
        try {
          setAllListings(JSON.parse(savedListings))
        } catch (e) {
          console.error("[v0] Error parsing saved listings:", e)
          setAllListings([])
        }
      }
    }
  }

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error("Error parsing user data:", e)
      }
    }
    
    loadListings()
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const handleFocus = () => {
      loadListings()
    }

    window.addEventListener("focus", handleFocus)
    
    return () => {
      window.removeEventListener("focus", handleFocus)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userEmail")
    setUser(null)
  }

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.append("destination", searchQuery)
    if (checkIn) params.append("checkIn", checkIn)
    if (checkOut) params.append("checkOut", checkOut)
    if (guests) params.append("guests", guests)

    router.push(`/listings?${params.toString()}`)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
              <span className="text-white font-bold text-lg">🇮🇳</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              StayIndia
            </span>
          </Link>

          <div className="flex-1 mx-4 hidden lg:flex">
            <div className="w-full bg-white border border-slate-200 rounded-full shadow-md px-4 py-2.5 flex items-center gap-3">
              <input
                type="text"
                placeholder="Where in India?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 outline-none text-sm bg-transparent"
              />
              <div className="h-5 w-px bg-slate-200"></div>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                onKeyPress={handleKeyPress}
                className="outline-none text-sm bg-transparent"
              />
              <div className="h-5 w-px bg-slate-200"></div>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                onKeyPress={handleKeyPress}
                className="outline-none text-sm bg-transparent"
              />
              <div className="h-5 w-px bg-slate-200"></div>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="outline-none text-sm bg-transparent"
              >
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4 guests</option>
                <option value="5+">5+ guests</option>
              </select>
              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full p-2 hover:shadow-lg transition"
              >
                <Search size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isLoading && user ? (
              <>
                <Link
                  href="/host"
                  className="hidden sm:inline text-sm font-medium text-slate-700 hover:text-teal-600 transition"
                >
                  Become a host
                </Link>
                <Link
                  href="/bookings"
                  className="hidden sm:inline text-sm font-medium text-slate-700 hover:text-teal-600 transition"
                >
                  My Bookings
                </Link>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline text-sm text-slate-600">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition"
                  >
                    <LogOut size={16} />
                    <span className="hidden sm:inline">Sign out</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/host"
                  className="hidden sm:inline text-sm font-medium text-slate-700 hover:text-teal-600 transition"
                >
                  Become a host
                </Link>
                <Link
                  href="/auth/login"
                  className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="relative h-screen bg-gradient-to-br from-slate-950 via-blue-900 to-slate-950 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/india-taj-mahal-colorful-sunrise.jpg"
            alt="India hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 to-slate-950/60"></div>
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-balance leading-tight">
            Explore the soul of India
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl text-balance">
            Stay in unique properties from the Himalayas to the beaches, backwaters to palaces
          </p>
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-teal-400 to-blue-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:shadow-2xl hover:shadow-teal-500/50 transition-all"
          >
            Start exploring
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900">Popular stays across India</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allListings.map((listing) => (
            <Link key={listing.id} href={`/listings/${listing.id}`} className="group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
                <img
                  src={listing.image || "/placeholder.svg"}
                  alt={listing.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-base text-slate-900 group-hover:text-teal-600 transition">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-slate-600 flex items-center gap-1">
                      <MapPin size={14} />
                      {listing.location}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-600">{listing.type}</p>
                <div className="flex justify-between items-center pt-2">
                  <p className="font-semibold text-slate-900">₹{listing.price.toLocaleString()} per night</p>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-slate-900">{listing.rating}</span>
                    <span className="text-sm text-slate-600">({listing.reviews})</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900">Explore by region</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Goa", emoji: "🏖️" },
              { name: "Kerala", emoji: "🚣" },
              { name: "Jaipur", emoji: "🏰" },
              { name: "Manali", emoji: "⛰️" },
              { name: "Mumbai", emoji: "🌆" },
              { name: "Rishikesh", emoji: "🧘" },
            ].map((category) => (
              <Link
                key={category.name}
                href={`/listings?destination=${category.name}`}
                className="bg-white rounded-xl p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all border border-slate-200 group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{category.emoji}</div>
                <p className="font-medium text-sm text-slate-900">{category.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Safety
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Cancellation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Forums
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hosting</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Host a property
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-slate-400 text-center">
            <p>© 2025 StayIndia. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AIChatbot />
    </div>
  )
}
