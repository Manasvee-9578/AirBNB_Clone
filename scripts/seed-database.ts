import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function seedDatabase() {
  const supabase = await createServerSupabaseClient();
  
  // Check if properties already exist
  const { count } = await supabase
    .from("properties")
    .select("*", { count: "exact", head: true });

  if (count && count > 0) {
    console.log("[v0] Database already seeded");
    return;
  }

  console.log("[v0] Seeding database...");
  
  const defaultProperties = [
    {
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
      description: "Wake up to the sound of Arabian Sea waves and enjoy stunning ocean views from this luxurious beachfront villa in Goa. Featuring 4 bedrooms, 3 bathrooms, and world-class amenities including a private pool and direct beach access.",
      host_name: "Raj Kumar",
      host_joined_year: 2015,
      host_response_rate: 98,
    },
    // ... additional properties
  ];

  const { error } = await supabase.from("properties").insert(defaultProperties);
  
  if (error) {
    console.error("[v0] Error seeding database:", error);
  } else {
    console.log("[v0] Database seeded successfully");
  }
}
