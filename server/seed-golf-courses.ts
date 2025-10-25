import { db } from "./db";
import { golfCourses } from "@shared/schema";

const famousGolfCourses = [
  {
    name: "Augusta National Golf Club",
    city: "Augusta",
    state: "Georgia",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7475,
    rating: "76.2",
    slope: 137,
  },
  {
    name: "Pebble Beach Golf Links",
    city: "Pebble Beach",
    state: "California",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 6828,
    rating: "74.5",
    slope: 145,
  },
  {
    name: "Pine Valley Golf Club",
    city: "Pine Valley",
    state: "New Jersey",
    country: "USA",
    par: 70,
    holes: 18,
    yardage: 7057,
    rating: "76.1",
    slope: 155,
  },
  {
    name: "Shinnecock Hills Golf Club",
    city: "Southampton",
    state: "New York",
    country: "USA",
    par: 70,
    holes: 18,
    yardage: 7445,
    rating: "78.1",
    slope: 155,
  },
  {
    name: "Oakmont Country Club",
    city: "Oakmont",
    state: "Pennsylvania",
    country: "USA",
    par: 71,
    holes: 18,
    yardage: 7255,
    rating: "77.5",
    slope: 150,
  },
  {
    name: "Merion Golf Club (East Course)",
    city: "Ardmore",
    state: "Pennsylvania",
    country: "USA",
    par: 70,
    holes: 18,
    yardage: 6996,
    rating: "75.8",
    slope: 148,
  },
  {
    name: "Cypress Point Club",
    city: "Pebble Beach",
    state: "California",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 6524,
    rating: "72.7",
    slope: 138,
  },
  {
    name: "Bethpage Black Course",
    city: "Farmingdale",
    state: "New York",
    country: "USA",
    par: 71,
    holes: 18,
    yardage: 7459,
    rating: "77.5",
    slope: 155,
  },
  {
    name: "TPC Sawgrass (Players Stadium)",
    city: "Ponte Vedra Beach",
    state: "Florida",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7256,
    rating: "76.3",
    slope: 155,
  },
  {
    name: "Pinehurst Resort (Course No. 2)",
    city: "Pinehurst",
    state: "North Carolina",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7588,
    rating: "76.8",
    slope: 140,
  },
  {
    name: "Torrey Pines (South Course)",
    city: "La Jolla",
    state: "California",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7698,
    rating: "77.8",
    slope: 144,
  },
  {
    name: "Kiawah Island (Ocean Course)",
    city: "Kiawah Island",
    state: "South Carolina",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7876,
    rating: "79.6",
    slope: 155,
  },
  {
    name: "Whistling Straits (Straits Course)",
    city: "Sheboygan",
    state: "Wisconsin",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7790,
    rating: "78.1",
    slope: 151,
  },
  {
    name: "Bandon Dunes Golf Resort",
    city: "Bandon",
    state: "Oregon",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 6732,
    rating: "74.3",
    slope: 140,
  },
  {
    name: "Congressional Country Club (Blue Course)",
    city: "Bethesda",
    state: "Maryland",
    country: "USA",
    par: 71,
    holes: 18,
    yardage: 7569,
    rating: "77.3",
    slope: 146,
  },
  {
    name: "Chambers Bay",
    city: "University Place",
    state: "Washington",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7585,
    rating: "77.1",
    slope: 145,
  },
  {
    name: "Spyglass Hill Golf Course",
    city: "Pebble Beach",
    state: "California",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7041,
    rating: "75.5",
    slope: 148,
  },
  {
    name: "Oakland Hills Country Club (South Course)",
    city: "Bloomfield Hills",
    state: "Michigan",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7437,
    rating: "77.8",
    slope: 149,
  },
  {
    name: "Winged Foot Golf Club (West Course)",
    city: "Mamaroneck",
    state: "New York",
    country: "USA",
    par: 72,
    holes: 18,
    yardage: 7477,
    rating: "77.5",
    slope: 152,
  },
  {
    name: "Sand Hills Golf Club",
    city: "Mullen",
    state: "Nebraska",
    country: "USA",
    par: 71,
    holes: 18,
    yardage: 7089,
    rating: "74.5",
    slope: 136,
  },
];

async function seed() {
  try {
    console.log("Seeding golf courses...");

    // Check if courses already exist
    const existingCourses = await db.select().from(golfCourses).limit(1);

    if (existingCourses.length > 0) {
      console.log("Golf courses already seeded. Skipping...");
      process.exit(0);
    }

    // Insert all courses
    await db.insert(golfCourses).values(famousGolfCourses);

    console.log(`✅ Successfully seeded ${famousGolfCourses.length} golf courses!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding golf courses:", error);
    process.exit(1);
  }
}

seed();
