"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Edit, Trash2, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { createClient } from "@/lib/supabase/client"

export default function HostPage() {
  const [listings, setListings] = useState([])
  const [showNewListingForm, setShowNewListingForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    type: "Entire property",
    rating: 4.9,
    reviews: 0,
    image: "/placeholder.svg",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    description: "",
  })
  const router = useRouter()

  useEffect(() => {
    loadUserListings()
  }, [])

  const loadUserListings = async () => {
    try {
      const supabase = createClient()
      const userEmail = localStorage.getItem("userEmail")
      
      if (!userEmail) {
        console.log("[v0] No user email found")
        setIsLoading(false)
        return
      }

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("user_email", userEmail)
        .eq("is_user_property", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("[v0] Error loading listings:", error)
        return
      }

      console.log("[v0] Loaded user listings from Supabase:", data?.length)
      setListings(data || [])
    } catch (error) {
      console.error("[v0] Error in loadUserListings:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddListing = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.location || !formData.price) {
      alert("Please fill in all fields")
      return
    }

    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) {
      alert("Please log in first")
      return
    }

    try {
      const supabase = createClient()
      const listingData = {
        title: formData.title,
        location: formData.location,
        state: formData.location.split(",").pop()?.trim() || "",
        price: Number(formData.price),
        type: formData.type,
        rating: formData.rating,
        reviews: formData.reviews,
        image: formData.image,
        bedrooms: Number(formData.bedrooms) || 1,
        bathrooms: Number(formData.bathrooms) || 1,
        guests: Number(formData.guests) || 2,
        description: formData.description,
        host_name: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).name : "Host",
        host_joined_year: new Date().getFullYear(),
        host_response_rate: 95,
        is_user_property: true,
        user_email: userEmail,
      }

      if (editingId) {
        const { error } = await supabase
          .from("properties")
          .update(listingData)
          .eq("id", editingId)

        if (error) {
          console.error("[v0] Error updating listing:", error)
          alert("Error updating listing")
          return
        }
        console.log("[v0] Updated listing:", editingId)
      } else {
        const { error } = await supabase
          .from("properties")
          .insert([listingData])

        if (error) {
          console.error("[v0] Error adding listing:", error)
          alert("Error adding listing")
          return
        }
        console.log("[v0] Added new listing")
      }

      // Reload listings
      loadUserListings()
      
      // Reset form
      setFormData({
        title: "",
        location: "",
        price: "",
        type: "Entire property",
        rating: 4.9,
        reviews: 0,
        image: "/placeholder.svg",
        bedrooms: 1,
        bathrooms: 1,
        guests: 2,
        description: "",
      })
      setEditingId(null)
      setShowNewListingForm(false)
    } catch (error) {
      console.error("[v0] Error in handleAddListing:", error)
      alert("Error saving listing")
    }
  }

  const handleEditListing = (listing) => {
    setEditingId(listing.id)
    setFormData({
      title: listing.title,
      location: listing.location,
      price: listing.price.toString(),
      type: listing.type || "Entire property",
      rating: listing.rating || 4.9,
      reviews: listing.reviews || 0,
      image: listing.image || "/placeholder.svg",
      bedrooms: listing.bedrooms || 1,
      bathrooms: listing.bathrooms || 1,
      guests: listing.guests || 2,
      description: listing.description || "",
    })
    setShowNewListingForm(true)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setShowNewListingForm(false)
    setFormData({
      title: "",
      location: "",
      price: "",
      type: "Entire property",
      rating: 4.9,
      reviews: 0,
      image: "/placeholder.svg",
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      description: "",
    })
  }

  const handleDeleteListing = async (id) => {
    if (!confirm("Are you sure you want to delete this listing?")) {
      return
    }

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("properties")
        .delete()
        .eq("id", id)

      if (error) {
        console.error("[v0] Error deleting listing:", error)
        alert("Error deleting listing")
        return
      }

      console.log("[v0] Deleted listing:", id)
      loadUserListings()
    } catch (error) {
      console.error("[v0] Error in handleDeleteListing:", error)
      alert("Error deleting listing")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading your listings...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold">🇮🇳</span>
            </div>
            <span className="font-bold text-accent">StayIndia</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Host Dashboard</span>
            <Link href="/" className="text-sm hover:text-accent">
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Listings</h1>
          <p className="text-muted-foreground">Manage your properties and bookings across India</p>
        </div>

        {/* Add Listing Button */}
        <button
          onClick={() => {
            setEditingId(null)
            setFormData({
              title: "",
              location: "",
              price: "",
              type: "Entire property",
              rating: 4.9,
              reviews: 0,
              image: "/placeholder.svg",
              bedrooms: 1,
              bathrooms: 1,
              guests: 2,
              description: "",
            })
            setShowNewListingForm(!showNewListingForm)
          }}
          className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition mb-8 flex items-center gap-2"
        >
          <Plus size={20} />
          List a New Property
        </button>

        {/* New Listing Form */}
        {showNewListingForm && (
          <div className="bg-white border border-border rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{editingId ? 'Edit Listing' : 'Create New Listing'}</h2>
              <button
                onClick={handleCancelEdit}
                className="text-muted-foreground hover:text-foreground transition"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddListing} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Property Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Luxury Goa Villa"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Location in India</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Goa, Jaipur, Kerala"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Price per Night (₹)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g., 5000"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Bedrooms</label>
                  <input
                    type="number"
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Bathrooms</label>
                  <input
                    type="number"
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Max Guests</label>
                  <input
                    type="number"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Property Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="Entire property">Entire property</option>
                  <option value="Entire villa">Entire villa</option>
                  <option value="Entire apartment">Entire apartment</option>
                  <option value="Entire cottage">Entire cottage</option>
                  <option value="Entire houseboat">Entire houseboat</option>
                  <option value="Entire resort">Entire resort</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your property..."
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent h-24 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Property Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
                {formData.image && formData.image !== "/placeholder.svg" && (
                  <div className="mt-3">
                    <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                    <img 
                      src={formData.image || "/placeholder.svg"} 
                      alt="Preview" 
                      className="max-h-48 rounded-lg object-cover"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-accent/90 transition"
                >
                  {editingId ? 'Update Listing' : 'Create Listing'}
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-muted text-foreground px-6 py-2 rounded-lg font-semibold hover:bg-muted/80 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No listings yet. Create your first property!</p>
            </div>
          ) : (
            listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold">{listing.title}</h3>
                  <p className="text-muted-foreground">{listing.location}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
                  <div>
                    <p className="text-2xl font-bold">₹{listing.price.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">per night</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{listing.reviews || 0}</p>
                    <p className="text-xs text-muted-foreground">reviews</p>
                  </div>
                  <div>
                    <p className="text-green-600 font-bold text-lg">Active</p>
                    <p className="text-xs text-muted-foreground">status</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditListing(listing)}
                    className="flex-1 bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition flex items-center justify-center gap-2"
                  >
                    <Edit size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteListing(listing.id)}
                    className="flex-1 border border-border text-foreground px-4 py-2 rounded-lg font-semibold hover:bg-muted transition flex items-center justify-center gap-2"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
