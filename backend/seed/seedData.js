import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import User from "../models/user.model.js";
import Package from "../models/package.model.js";
import Booking from "../models/booking.model.js";
import RatingReview from "../models/ratings_reviews.model.js";

// Get MongoDB URL from command-line argument, environment variable, or use default
const getMongoUrl = () => {
  // Check command-line arguments (--mongo-url or -m)
  const args = process.argv.slice(2);
  const mongoUrlIndex = args.findIndex(arg => arg === '--mongo-url' || arg === '-m');
  if (mongoUrlIndex !== -1 && args[mongoUrlIndex + 1]) {
    return args[mongoUrlIndex + 1];
  }
  
  // Check environment variable
  if (process.env.MONGO_URL) {
    return process.env.MONGO_URL;
  }
  
  // Default local MongoDB URL
  return "mongodb+srv://chaudharironnie_db_user:admin123@cluster0.ol5utxn.mongodb.net/?appName=Cluster0";
};

// Connect to MongoDB
const connectDB = async (mongoUrl) => {
  try {
    if (!mongoUrl) {
      console.error("❌ Error: MongoDB URL is required");
      console.error("\nUsage options:");
      console.error("  1. Pass as command-line argument:");
      console.error("     node backend/seed/seedData.js --mongo-url mongodb://localhost:27017/your-db");
      console.error("     node backend/seed/seedData.js -m mongodb://localhost:27017/your-db");
      console.error("  2. Set as environment variable:");
      console.error("     MONGO_URL=mongodb://localhost:27017/your-db node backend/seed/seedData.js");
      console.error("  3. Use default (localhost):");
      console.error("     node backend/seed/seedData.js");
      console.error("\nDefault URL: mongodb://localhost:27017/travel-tourism");
      process.exit(1);
    }
    
    console.log(`Connecting to MongoDB: ${mongoUrl.replace(/\/\/.*@/, '//***:***@')}...`);
    await mongoose.connect(mongoUrl);
    console.log("✅ MongoDB Connected for seeding");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    console.error("\nPlease check:");
    console.error("  - MongoDB server is running");
    console.error("  - Connection string is correct");
    console.error("  - Network access is allowed");
    process.exit(1);
  }
};

// Hash password helper
const hashPassword = (password) => {
  return bcryptjs.hashSync(password, 10);
};

// Clear existing data (optional - uncomment if needed)
const clearDatabase = async () => {
  try {
    await User.deleteMany({});
    await Package.deleteMany({});
    await Booking.deleteMany({});
    await RatingReview.deleteMany({});
    console.log("Database cleared");
  } catch (error) {
    console.error("Error clearing database:", error);
  }
};

// Seed Users
const seedUsers = async () => {
  try {
    const users = [
      {
        username: "admin",
        email: "admin@traveltourism.com",
        password: hashPassword("admin123"),
        address: "123 Admin Street, City, Country",
        phone: "+1234567890",
        avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
        user_role: 1, // Admin role
      },
      {
        username: "john_doe",
        email: "john.doe@example.com",
        password: hashPassword("password123"),
        address: "456 Main Street, New York, USA",
        phone: "+1987654321",
        avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
        user_role: 0, // Regular user
      },
      {
        username: "jane_smith",
        email: "jane.smith@example.com",
        password: hashPassword("password123"),
        address: "789 Oak Avenue, Los Angeles, USA",
        phone: "+1555123456",
        avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
        user_role: 0,
      },
      {
        username: "travel_lover",
        email: "travel.lover@example.com",
        password: hashPassword("password123"),
        address: "321 Beach Road, Miami, USA",
        phone: "+1305555678",
        avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
        user_role: 0,
      },
    ];

    const insertedUsers = await User.insertMany(users);
    console.log(`${insertedUsers.length} users inserted`);
    return insertedUsers;
  } catch (error) {
    console.error("Error seeding users:", error);
    throw error;
  }
};

// Seed Packages
const seedPackages = async () => {
  try {
    const packages = [
      {
        packageName: "Paris Dream Vacation",
        packageDescription: "Experience the romance and charm of Paris with our exclusive 7-day package. Visit the Eiffel Tower, Louvre Museum, and enjoy French cuisine.",
        packageDestination: "Paris, France",
        packageDays: 7,
        packageNights: 6,
        packageAccommodation: "5-star hotel in city center",
        packageTransportation: "Flight + Airport transfers + Metro pass",
        packageMeals: "Breakfast + 3 gourmet dinners",
        packageActivities: "Eiffel Tower tour, Louvre Museum, Seine River cruise, Montmartre visit",
        packagePrice: 3500,
        packageDiscountPrice: 2999,
        packageOffer: true,
        packageRating: 4.8,
        packageTotalRatings: 125,
        packageImages: [
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
          "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f",
        ],
      },
      {
        packageName: "Tropical Paradise in Bali",
        packageDescription: "Relax on pristine beaches, explore ancient temples, and indulge in spa treatments in beautiful Bali.",
        packageDestination: "Bali, Indonesia",
        packageDays: 10,
        packageNights: 9,
        packageAccommodation: "Beachfront resort with private pool",
        packageTransportation: "Flight + Airport transfers + Private driver",
        packageMeals: "All-inclusive",
        packageActivities: "Temple tours, Beach activities, Spa treatments, Water sports",
        packagePrice: 2800,
        packageDiscountPrice: 2399,
        packageOffer: true,
        packageRating: 4.9,
        packageTotalRatings: 98,
        packageImages: [
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2",
        ],
      },
      {
        packageName: "Tokyo Adventure",
        packageDescription: "Discover the perfect blend of traditional and modern Japan in vibrant Tokyo.",
        packageDestination: "Tokyo, Japan",
        packageDays: 8,
        packageNights: 7,
        packageAccommodation: "4-star hotel in Shibuya",
        packageTransportation: "Flight + JR Pass + Airport transfers",
        packageMeals: "Breakfast + Traditional Japanese dinner",
        packageActivities: "Shibuya crossing, Tokyo Skytree, Traditional tea ceremony, Shopping in Ginza",
        packagePrice: 4200,
        packageDiscountPrice: 4200,
        packageOffer: false,
        packageRating: 4.7,
        packageTotalRatings: 87,
        packageImages: [
          "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
          "https://images.unsplash.com/photo-1492571350019-22de08371fd3",
        ],
      },
      {
        packageName: "Santorini Sunset Experience",
        packageDescription: "Romantic getaway to the beautiful Greek island with stunning sunsets and white-washed buildings.",
        packageDestination: "Santorini, Greece",
        packageDays: 6,
        packageNights: 5,
        packageAccommodation: "Cave hotel with caldera view",
        packageTransportation: "Flight + Ferry + Transfers",
        packageMeals: "Breakfast + Wine tasting dinner",
        packageActivities: "Sunset cruise, Wine tasting, Ancient ruins, Beach hopping",
        packagePrice: 3200,
        packageDiscountPrice: 2799,
        packageOffer: true,
        packageRating: 4.9,
        packageTotalRatings: 156,
        packageImages: [
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
        ],
      },
      {
        packageName: "Swiss Alps Mountain Retreat",
        packageDescription: "Mountain adventures in the stunning Swiss Alps with hiking, skiing, and breathtaking views.",
        packageDestination: "Interlaken, Switzerland",
        packageDays: 9,
        packageNights: 8,
        packageAccommodation: "Mountain lodge",
        packageTransportation: "Flight + Train pass + Transfers",
        packageMeals: "Breakfast + Dinner",
        packageActivities: "Jungfraujoch, Skiing, Hiking trails, Lake cruise",
        packagePrice: 4500,
        packageDiscountPrice: 4500,
        packageOffer: false,
        packageRating: 4.6,
        packageTotalRatings: 72,
        packageImages: [
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
          "https://images.unsplash.com/photo-1464822759844-d150ad3bfd1d",
        ],
      },
      {
        packageName: "Dubai Luxury Escape",
        packageDescription: "Experience luxury and opulence in Dubai with desert safaris, skyscrapers, and world-class shopping.",
        packageDestination: "Dubai, UAE",
        packageDays: 7,
        packageNights: 6,
        packageAccommodation: "5-star beachfront hotel",
        packageTransportation: "Flight + Airport transfers + Metro card",
        packageMeals: "Breakfast + Desert dinner",
        packageActivities: "Burj Khalifa, Desert safari, Mall shopping, Palm Jumeirah",
        packagePrice: 3800,
        packageDiscountPrice: 3299,
        packageOffer: true,
        packageRating: 4.8,
        packageTotalRatings: 143,
        packageImages: [
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
          "https://images.unsplash.com/photo-1513346940221-6f673d962e97",
        ],
      },
    ];

    const insertedPackages = await Package.insertMany(packages);
    console.log(`${insertedPackages.length} packages inserted`);
    return insertedPackages;
  } catch (error) {
    console.error("Error seeding packages:", error);
    throw error;
  }
};

// Seed Bookings
const seedBookings = async (users, packages) => {
  try {
    if (!users || users.length === 0 || !packages || packages.length === 0) {
      console.log("Skipping bookings - users or packages not available");
      return [];
    }

    const bookings = [
      {
        packageDetails: packages[0]._id, // Paris package
        buyer: users[1]._id, // john_doe
        totalPrice: 5998, // 2 persons * 2999
        persons: 2,
        date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
        status: "Booked",
      },
      {
        packageDetails: packages[1]._id, // Bali package
        buyer: users[2]._id, // jane_smith
        totalPrice: 7197, // 3 persons * 2399
        persons: 3,
        date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(), // 45 days from now
        status: "Booked",
      },
      {
        packageDetails: packages[3]._id, // Santorini package
        buyer: users[3]._id, // travel_lover
        totalPrice: 5598, // 2 persons * 2799
        persons: 2,
        date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days from now
        status: "Booked",
      },
      {
        packageDetails: packages[0]._id, // Paris package
        buyer: users[2]._id, // jane_smith
        totalPrice: 2999, // 1 person
        persons: 1,
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // Past booking
        status: "Cancelled",
      },
    ];

    const insertedBookings = await Booking.insertMany(bookings);
    console.log(`${insertedBookings.length} bookings inserted`);
    return insertedBookings;
  } catch (error) {
    console.error("Error seeding bookings:", error);
    throw error;
  }
};

// Seed Ratings and Reviews
const seedRatings = async (users, packages) => {
  try {
    if (!users || users.length === 0 || !packages || packages.length === 0) {
      console.log("Skipping ratings - users or packages not available");
      return [];
    }

    const ratings = [
      {
        rating: 5,
        review: "Amazing experience! The Paris package exceeded all expectations. Highly recommended!",
        packageId: packages[0]._id.toString(),
        userRef: users[1]._id.toString(),
        username: users[1].username,
        userProfileImg: users[1].avatar,
      },
      {
        rating: 4,
        review: "Great value for money. The accommodations were comfortable and the tours were well organized.",
        packageId: packages[0]._id.toString(),
        userRef: users[2]._id.toString(),
        username: users[2].username,
        userProfileImg: users[2].avatar,
      },
      {
        rating: 5,
        review: "Bali was paradise! The resort was stunning and the activities were perfect. Will definitely book again!",
        packageId: packages[1]._id.toString(),
        userRef: users[3]._id.toString(),
        username: users[3].username,
        userProfileImg: users[3].avatar,
      },
      {
        rating: 4,
        review: "Tokyo is incredible. The package covered all the major attractions. Only wish we had more time!",
        packageId: packages[2]._id.toString(),
        userRef: users[1]._id.toString(),
        username: users[1].username,
        userProfileImg: users[1].avatar,
      },
      {
        rating: 5,
        review: "Santorini sunsets are breathtaking! This package was worth every penny. The hotel view was spectacular.",
        packageId: packages[3]._id.toString(),
        userRef: users[2]._id.toString(),
        username: users[2].username,
        userProfileImg: users[2].avatar,
      },
    ];

    const insertedRatings = await RatingReview.insertMany(ratings);
    console.log(`${insertedRatings.length} ratings inserted`);
    return insertedRatings;
  } catch (error) {
    console.error("Error seeding ratings:", error);
    throw error;
  }
};

// Main seed function
const seedDatabase = async (mongoUrl) => {
  try {
    const url = mongoUrl || getMongoUrl();
    await connectDB(url);
    
    // Uncomment the line below if you want to clear existing data
    // await clearDatabase();
    
    console.log("Starting database seeding...");
    
    const users = await seedUsers();
    const packages = await seedPackages();
    const bookings = await seedBookings(users, packages);
    const ratings = await seedRatings(users, packages);
    
    console.log("\n✅ Database seeding completed successfully!");
    console.log(`📊 Summary:
    - Users: ${users.length}
    - Packages: ${packages.length}
    - Bookings: ${bookings.length}
    - Ratings: ${ratings.length}`);
    
    await mongoose.connection.close();
    console.log("\nDatabase connection closed.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

// Run seed if called directly
if (process.argv[1] && process.argv[1].endsWith('seedData.js')) {
  const mongoUrl = getMongoUrl();
  seedDatabase(mongoUrl);
}

export default seedDatabase;
