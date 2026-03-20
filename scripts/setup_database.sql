-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  state TEXT NOT NULL,
  price INTEGER NOT NULL,
  rating DECIMAL(3,2) DEFAULT 4.5,
  reviews INTEGER DEFAULT 0,
  type TEXT NOT NULL,
  image TEXT,
  bedrooms INTEGER,
  bathrooms INTEGER,
  guests INTEGER,
  description TEXT,
  host_name TEXT,
  host_joined_year INTEGER,
  host_response_rate INTEGER DEFAULT 95,
  is_user_property BOOLEAN DEFAULT FALSE,
  user_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_properties_state ON properties(state);
CREATE INDEX IF NOT EXISTS idx_properties_user_email ON properties(user_email);

-- Insert default 20 properties
INSERT INTO properties (title, location, state, price, rating, reviews, type, image, bedrooms, bathrooms, guests, description, host_name, host_joined_year, host_response_rate) VALUES
('Luxury Beachfront Villa in Goa', 'Baga Beach, Goa', 'Goa', 8500, 4.89, 127, 'Entire villa', '/luxury-beachfront-villa-goa-sunset-private-pool.jpg', 4, 3, 8, 'Wake up to the sound of Arabian Sea waves and enjoy stunning ocean views from this luxurious beachfront villa in Goa. Featuring 4 bedrooms, 3 bathrooms, and world-class amenities including a private pool and direct beach access.', 'Raj Kumar', 2015, 98),
('Traditional Houseboat in Alleppey', 'Backwaters, Alleppey, Kerala', 'Kerala', 6500, 4.95, 89, 'Entire houseboat', '/traditional-houseboat-kerala-backwaters-sunset.jpg', 2, 2, 4, 'Experience the serene beauty of Kerala''s backwaters from this authentic houseboat. Float peacefully through coconut groves and traditional villages. Includes meals prepared by a private chef and stunning sunset views.', 'Arun', 2014, 99),
('Heritage Palace in Jaipur', 'City Center, Jaipur, Rajasthan', 'Rajasthan', 7200, 4.92, 156, 'Entire palace', '/heritage-palace-jaipur-rajasthan-luxury-royal.jpg', 5, 4, 10, 'Stay in a magnificent heritage palace in the Pink City. This royal estate features intricate Rajasthani architecture, courtyards, and luxurious amenities. Perfect for experiencing the grandeur of Jaipur.', 'Maharaja Singh', 2012, 97),
('Mountain Cottage in Manali', 'Old Manali, Himachal Pradesh', 'Himachal Pradesh', 5800, 4.98, 203, 'Entire cottage', '/mountain-cottage-manali-himalayas-snow-luxury.jpg', 3, 2, 6, 'Cozy mountain retreat nestled in the Himalayas with breathtaking views of snow-capped peaks. Features a warm fireplace, wooden interiors, and a garden. Perfect for nature lovers and adventure seekers.', 'Vikram Sharma', 2016, 98),
('Beach Resort in Colva', 'Colva Beach, Goa', 'Goa', 6200, 4.85, 94, 'Entire resort', '/beach-resort-colva-goa-white-sand-tropical.jpg', 3, 3, 6, 'Exclusive beachfront resort with direct access to pristine Colva Beach. Relax by the infinity pool, enjoy water sports, and experience authentic Goan cuisine at the on-site restaurant.', 'Goa Resorts Co', 2014, 96),
('Hill Station Bungalow in Ooty', 'Main Bazaar, Ooty, Tamil Nadu', 'Tamil Nadu', 5200, 4.88, 112, 'Entire bungalow', '/hill-station-bungalow-ooty-tamil-nadu-misty.jpg', 3, 2, 6, 'Colonial-era bungalow in the misty hills of Ooty. Surrounded by tea gardens and botanical beauty, this property offers a peaceful retreat with scenic views and a cozy ambiance.', 'Priya Nair', 2015, 97),
('Modern Apartment in Mumbai', 'Bandra, Mumbai, Maharashtra', 'Maharashtra', 7800, 4.91, 145, 'Entire apartment', '/modern-luxury-apartment-bandra-mumbai-cityscape.jpg', 3, 2, 6, 'Sleek modern apartment in trendy Bandra with panoramic city views. Close to restaurants, beaches, and entertainment. Fully equipped with contemporary furnishings and high-tech amenities.', 'Akshay Reddy', 2017, 98),
('Yoga Retreat Ashram in Rishikesh', 'Yoga Capital, Rishikesh, Uttarakhand', 'Uttarakhand', 4500, 4.96, 178, 'Entire ashram', '/yoga-retreat-ashram-rishikesh-ganga-river.jpg', 4, 3, 8, 'Tranquil ashram overlooking the sacred Ganga River. Offering daily yoga classes, meditation sessions, and vegetarian meals. Experience spiritual awakening and wellness in this peaceful sanctuary.', 'Swami Ananda', 2010, 99),
('Lakeside Resort in Udaipur', 'Lake Pichola, Udaipur, Rajasthan', 'Rajasthan', 7500, 4.93, 134, 'Entire resort', '/lakeside-resort-udaipur-city-palace-lake.jpg', 4, 3, 8, 'Experience the romance of Udaipur at this stunning lakeside resort overlooking the City Palace. Featuring marble courtyards, exotic gardens, and authentic Rajasthani cuisine. Perfect for honeymooners and luxury seekers.', 'Priya Singh', 2016, 97),
('Houseboats & Spice Farms Stay in Kochi', 'Fort Kochi, Kerala', 'Kerala', 5900, 4.87, 98, 'Entire villa', '/spice-farm-houseboat-kochi-kerala-chinese-nets.jpg', 3, 2, 6, 'Discover the historic Fort Kochi with its colonial charm and ancient spice markets. Stay in a traditional villa with access to spice farms and iconic Chinese fishing nets. Experience Kerala''s rich heritage and culinary traditions.', 'Thomas', 2014, 99),
('Desert Camp in Jaisalmer', 'Thar Desert, Jaisalmer, Rajasthan', 'Rajasthan', 4800, 4.90, 167, 'Entire camp', '/desert-camp-jaisalmer-thar-desert-golden-dunes.jpg', 2, 2, 4, 'Camp under the stars in the golden dunes of Thar Desert. Experience traditional Rajasthani hospitality with camel safaris, folk performances, and authentic cuisine. Wake up to stunning desert sunrises.', 'Vikram', 2017, 96),
('Island Villa in Andaman', 'Havelock Island, Andaman & Nicobar Islands', 'Andaman & Nicobar Islands', 8200, 4.94, 112, 'Entire villa', '/island-villa-andaman-havelock-beach-tropical.jpg', 3, 2, 6, 'Escape to this tropical paradise villa on Havelock Island. Direct access to pristine beaches with crystal-clear turquoise waters perfect for snorkeling. Experience untouched island beauty with luxury comfort.', 'Anjali', 2018, 98),
('Tea Plantation Cottage in Darjeeling', 'Darjeeling, West Bengal', 'West Bengal', 5400, 4.92, 89, 'Entire cottage', '/tea-plantation-cottage-darjeeling-misty-himalayan.jpg', 2, 2, 4, 'Stay amidst rolling tea gardens in the Himalayas with panoramic views of Kanchenjunga. Experience authentic tea plucking, local cuisine, and the misty mountain mornings. A perfect retreat for nature lovers.', 'Dorji', 2015, 97),
('Riverside Resort in Rishikesh', 'Riverside, Rishikesh, Uttarakhand', 'Uttarakhand', 5100, 4.91, 145, 'Entire resort', '/riverside-resort-rishikesh-ganga-river-adventure.jpg', 3, 2, 6, 'Adventure and tranquility meet at this riverside resort. Perfect base for white-water rafting, adventure sports, and spiritual retreats. Enjoy Ayurvedic treatments and Ganga Aarti ceremonies.', 'Swami', 2016, 96),
('Houseboat in Kumarakom', 'Kumarakom, Kerala', 'Kerala', 6800, 4.96, 125, 'Entire houseboat', '/houseboat-kumarakom-kerala-bird-sanctuary.jpg', 2, 2, 4, 'Float through Kerala''s backwaters in this luxury houseboat near the Kumarakom Bird Sanctuary. Watch migratory birds, enjoy Ayurvedic spa treatments, and savor Kerala cuisine prepared on board.', 'Laxmi', 2017, 99),
('Fort Heritage Stay in Goa', 'Fort Aguada, Goa', 'Goa', 7100, 4.89, 108, 'Entire villa', '/fort-heritage-goa-historic-mansion-ocean-views.jpg', 4, 3, 8, 'Reside in a restored heritage mansion overlooking the Arabian Sea near historic Fort Aguada. Experience Goan colonial architecture, Portuguese heritage, and modern luxury amenities combined.', 'Manuel', 2013, 98),
('Hilly Retreat in Mussoorie', 'Mussoorie, Uttarakhand', 'Uttarakhand', 5600, 4.88, 96, 'Entire bungalow', '/hilly-retreat-mussoorie-himalayan-mall-road.jpg', 3, 2, 6, 'Classic hill station retreat with panoramic valley views and proximity to Mussoorie Mall Road. Enjoy nature walks, adventure activities, and cozy fireplace evenings in this charming mountain bungalow.', 'Sharma', 2015, 97),
('Backwater Homestay in Alleppey', 'Alleppey, Kerala', 'Kerala', 4200, 4.94, 156, 'Entire homestay', '/backwater-homestay-alleppey-kerala-village-life.jpg', 2, 1, 3, 'Experience authentic Kerala village life in this family-run homestay. Enjoy home-cooked meals, fishing in backwaters, and interact with local communities. Immerse yourself in genuine Kerala hospitality.', 'Satheesh', 2016, 99),
('Luxury Tent Resort in Pushkar', 'Pushkar, Rajasthan', 'Rajasthan', 6500, 4.91, 118, 'Entire tent', '/luxury-tent-resort-pushkar-desert-lake-glamping.jpg', 2, 2, 4, 'Experience glamorous desert camping near the sacred Pushkar Lake. Luxurious tents with modern amenities, camel safaris, and access to the famous Pushkar Camel Fair season. Perfect blend of adventure and comfort.', 'Mehul', 2018, 96),
('Beachside Shack in Gokarna', 'Gokarna Beach, Karnataka', 'Karnataka', 3800, 4.85, 142, 'Entire shack', '/beachside-shack-gokarna-beach-karnataka-sunset.jpg', 1, 1, 2, 'Budget-friendly beachside retreat with direct sand access. Perfect for backpackers and beach lovers seeking simplicity and natural beauty. Wake up to beach waves and unobstructed ocean sunrises.', 'Arjun', 2017, 95);
