"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Users } from "lucide-react"

export default function BookingsPage() {
  const [bookings, setBookings] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error("Error parsing user data:", e)
      }
    }

    const storedBookings = localStorage.getItem("bookings")
    if (storedBookings) {
      try {
        setBookings(JSON.parse(storedBookings))
      } catch (e) {
        console.error("Error parsing bookings:", e)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-border py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-accent hover:underline">
            <ArrowLeft size={20} />
            Back
          </Link>
          <h1 className="text-2xl font-bold">My Bookings</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {!user ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <p className="text-yellow-900 mb-4">Please sign in to view your bookings</p>
            <Link
              href="/auth"
              className="inline-block bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition"
            >
              Sign In
            </Link>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">No bookings yet</h2>
            <p className="text-muted-foreground mb-6">Start exploring and book your first stay in India!</p>
            <Link
              href="/listings"
              className="inline-block bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition"
            >
              Explore Listings
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6">Welcome, {user.name}!</h2>
            {bookings.map((booking, index) => (
              <div key={index} className="bg-white rounded-lg border border-border p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{booking.propertyTitle}</h3>
                    <p className="text-sm text-muted-foreground">Booking #{index + 1}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">₹{booking.price.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">per night</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-in</p>
                      <p className="font-medium">{booking.checkIn}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-out</p>
                      <p className="font-medium">{booking.checkOut}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Guests</p>
                      <p className="font-medium">
                        {booking.guests} guest{booking.guests > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm">
                    <span className="text-muted-foreground">Guest Name: </span>
                    <span className="font-medium">{booking.userName}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
