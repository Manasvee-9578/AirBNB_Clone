// @ts-nocheck
"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, MapPin, Star, Wifi, Tv, Wind } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from "@/lib/supabase/client"

export default function PropertyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const propertyId = parseInt(Array.isArray(params.id) ? params.id[0] : params.id, 10)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("")
  const [isBooked, setIsBooked] = useState(false)
  const [user, setUser] = useState(null)
  const [property, setProperty] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProperty = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("id", propertyId)
          .single()

        if (error) {
          console.error("[v0] Error fetching property:", error)
          return
        }

        console.log("[v0] Loaded property:", data)
        setProperty(data)
      } catch (error) {
        console.error("[v0] Error in loadProperty:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadProperty()
  }, [propertyId])

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error("Error parsing user data:", e)
      }
    }
  }, [])

  const images = [
    `${property && property.image}`,
    `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(" interior bedroom luxury")}`,
    `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(" amenities pool garden")}`,
    `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(" outside view landscape")}`,
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleBooking = () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates")
      return
    }

    const booking = {
      propertyId: property.id,
      propertyTitle: property.title,
      checkIn,
      checkOut,
      guests,
      price: property.price,
      userName: user.name,
    }

    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]")
    bookings.push(booking)
    localStorage.setItem("bookings", JSON.stringify(bookings))

    alert("Booking confirmed! Check your bookings page for details.")
    setIsBooked(true)
  }

  // Calculate nights based on check-in and check-out dates
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const nights = Math.max(0, Math.ceil((end - start) / (1000 * 60 * 60 * 24)))
    return nights
  }

  const nights = calculateNights()
  // Calculate total only when guests are selected (initial total is 0)
  const subtotal = guests ? property.price * nights : 0
  const total = subtotal + (subtotal > 0 ? 500 : 0)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Loading property...</p>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <p className="text-slate-600 mb-4">Looking for ID: {propertyId}</p>
          <Link href="/listings" className="text-teal-600 hover:underline">
            Back to listings
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/listings" className="p-2 hover:bg-muted rounded-full">
            <ChevronLeft size={24} />
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold">🇮🇳</span>
            </div>
            <span className="font-bold text-accent">StayIndia</span>
          </Link>
        </div>
      </nav>

      {/* Image Gallery */}
      <section className="relative h-96 lg:h-screen bg-black">
        <img
          src={images[currentImageIndex] || "/placeholder.svg"}
          alt={`${property.title} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 hover:bg-white/90 z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 hover:bg-white/90 z-10"
        >
          <ChevronRight size={24} />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`w-2 h-2 rounded-full transition ${idx === currentImageIndex ? "bg-white" : "bg-white/50"}`}
            />
          ))}
        </div>
        {/* Removed like/heart button */}
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Property Details */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold mb-4">{property.title}</h1>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-2">
                <Star size={20} className="fill-foreground" />
                <span className="font-semibold">{property.rating}</span>
                <span className="text-muted-foreground">({property.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin size={18} />
                {property.location}
              </div>
            </div>

            {/* Host Info */}
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
              <img
                src="/placeholder.svg"
                alt={property.host_name || "Host"}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold">{property.host_name || "Host"}</p>
                <p className="text-sm text-muted-foreground">Host since {property.host_joined_year || "2020"}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-sm font-semibold">{property.host_response_rate || 95}%</p>
                <p className="text-xs text-muted-foreground">Response rate</p>
              </div>
            </div>

            {/* Property Features */}
            <div className="mb-8 pb-8 border-b border-border">
              <h2 className="text-2xl font-bold mb-4">Property features</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold">{property.bedrooms}</p>
                  <p className="text-muted-foreground">Bedrooms</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">{property.bathrooms}</p>
                  <p className="text-muted-foreground">Bathrooms</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">{property.guests}</p>
                  <p className="text-muted-foreground">Guests</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 pb-8 border-b border-border">
              <h2 className="text-2xl font-bold mb-4">About this property</h2>
              <p className="text-foreground/90 leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {property && property.amneities && property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <amenity.icon size={24} className="text-accent" />
                    <span className="font-medium">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-border rounded-xl p-6 shadow-lg">
              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-3xl font-bold">
                  ₹{property.price.toLocaleString()}{" "}
                  <span className="text-lg text-muted-foreground font-normal">per night</span>
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Check-in</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Check-out</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select guests</option>
                    {Array.from({ length: property.guests }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} guest{i !== 0 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleBooking}
                className="w-full bg-accent text-white font-bold py-3 rounded-lg hover:bg-accent/90 transition mb-4"
              >
                {isBooked ? "Booking Confirmed!" : user ? "Reserve" : "Sign in to Book"}
              </button>

              <p className="text-center text-sm text-muted-foreground mb-4">You won't be charged yet</p>

              {/* Show pricing breakdown only when guest is selected and dates are set */}
              {guests && nights > 0 ? (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Nightly rate</span>
                    <span>₹{property.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{nights} night{nights !== 1 ? "s" : ""}</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>₹0</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
