"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, Send, X, Minimize2, Maximize2, Sparkles, MapPin, Star } from 'lucide-react'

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
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    description: "Budget-friendly beachside retreat with direct sand access. Perfect for backpackers and beach lovers seeking simplicity and natural beauty. Wake up to beach waves and unobstructed ocean sunrises."
  }
]

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "✨ Welcome to StayIndia! Find your perfect property across India. Ask me about beaches, mountains, heritage sites, or budget-friendly stays!",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: [...messages, userMessage] 
        }),
      })

      const data = await response.json()

      if (data.error) {
        setMessages((prev) => [...prev, {
          id: prev.length + 1,
          text: "Sorry, I encountered an error. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        }])
      } else {
        setMessages((prev) => [...prev, {
          id: prev.length + 1,
          text: data.text,
          sender: "bot",
          timestamp: new Date(),
        }])
      }
    } catch (error) {
      console.error("Chat error:", error)
      setMessages((prev) => [...prev, {
        id: prev.length + 1,
        text: "Sorry, something went wrong. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickSuggestions = [
    { emoji: "🏖️", text: "Beach stays" },
    { emoji: "⛰️", text: "Mountain retreats" },
    { emoji: "🏰", text: "Heritage sites" },
    { emoji: "💰", text: "Budget picks" }
  ]

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 z-40 group"
      >
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] z-50">
      <div
        className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border border-gray-100 ${
          isMinimized ? "h-16" : "h-[600px] flex flex-col"
        }`}
      >
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white px-4 py-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">StayIndia</h3>
              <p className="text-xs text-blue-100 font-medium">AI Travel Guide</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 hover:backdrop-blur-sm"
              title={isMinimized ? "Expand" : "Minimize"}
            >
              {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
            </button>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200 hover:backdrop-blur-sm"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((message, index) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
                  <div
                    className={`max-w-xs px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none shadow-md hover:shadow-lg"
                        : "bg-gray-100 text-gray-900 rounded-bl-none border border-gray-200 shadow-sm hover:shadow-md"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 border border-gray-200 px-4 py-3 rounded-xl rounded-bl-none shadow-sm">
                    <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 2 && !loading && (
              <div className="px-4 py-3 border-t border-gray-100 bg-white">
                <p className="text-xs font-semibold text-gray-500 mb-2">Quick searches:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickSuggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInput(suggestion.text)
                      }}
                      className="px-3 py-2 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-sm font-medium text-gray-700 transition-all duration-200 border border-blue-200 hover:border-blue-300 text-left"
                    >
                      <span className="mr-1">{suggestion.emoji}</span>{suggestion.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-100 p-4 bg-gradient-to-r from-gray-50 to-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about beaches, mountains, budget..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 outline-none text-sm px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 bg-white"
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                  title="Send"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
