# Database INSERT Queries Documentation

This document contains all the INSERT queries for the Travel and Tourism Management System models.

## Models Overview

1. **User** - User accounts (admin and regular users)
2. **Package** - Travel packages
3. **Booking** - User bookings for packages
4. **RatingReview** - Ratings and reviews for packages

---

## 1. User Model INSERT Queries

### Model Structure
```javascript
{
  username: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  address: String (required),
  phone: String (required),
  avatar: String (default),
  user_role: Number (default: 0, 0=user, 1=admin),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### INSERT Queries (MongoDB/Mongoose)

#### Insert Admin User
```javascript
const bcryptjs = require('bcryptjs');
const hashedPassword = bcryptjs.hashSync('admin123', 10);

await User.create({
  username: "admin",
  email: "admin@traveltourism.com",
  password: hashedPassword,
  address: "123 Admin Street, City, Country",
  phone: "+1234567890",
  avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
  user_role: 1
});
```

#### Insert Regular User
```javascript
const hashedPassword = bcryptjs.hashSync('password123', 10);

await User.create({
  username: "john_doe",
  email: "john.doe@example.com",
  password: hashedPassword,
  address: "456 Main Street, New York, USA",
  phone: "+1987654321",
  avatar: "https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c",
  user_role: 0
});
```

#### Bulk Insert Users
```javascript
const users = [
  {
    username: "admin",
    email: "admin@traveltourism.com",
    password: hashPassword("admin123"),
    address: "123 Admin Street, City, Country",
    phone: "+1234567890",
    user_role: 1
  },
  {
    username: "john_doe",
    email: "john.doe@example.com",
    password: hashPassword("password123"),
    address: "456 Main Street, New York, USA",
    phone: "+1987654321",
    user_role: 0
  }
];

await User.insertMany(users);
```

---

## 2. Package Model INSERT Queries

### Model Structure
```javascript
{
  packageName: String (required),
  packageDescription: String (required),
  packageDestination: String (required),
  packageDays: Number (required),
  packageNights: Number (required),
  packageAccommodation: String (required),
  packageTransportation: String (required),
  packageMeals: String (required),
  packageActivities: String (required),
  packagePrice: Number (required),
  packageDiscountPrice: Number (required),
  packageOffer: Boolean (required),
  packageRating: Number (default: 0),
  packageTotalRatings: Number (default: 0),
  packageImages: Array (required),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### INSERT Queries (MongoDB/Mongoose)

#### Insert Single Package
```javascript
await Package.create({
  packageName: "Paris Dream Vacation",
  packageDescription: "Experience the romance and charm of Paris with our exclusive 7-day package.",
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
    "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f"
  ]
});
```

#### Bulk Insert Packages
```javascript
const packages = [
  {
    packageName: "Tropical Paradise in Bali",
    packageDescription: "Relax on pristine beaches, explore ancient temples, and indulge in spa treatments.",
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
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2"
    ]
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
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3"
    ]
  }
];

await Package.insertMany(packages);
```

---

## 3. Booking Model INSERT Queries

### Model Structure
```javascript
{
  packageDetails: ObjectId (required, ref: "Package"),
  buyer: ObjectId (required, ref: "User"),
  totalPrice: Number (required),
  persons: Number (required),
  date: String (required, ISO date string),
  status: String (default: "Booked"),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### INSERT Queries (MongoDB/Mongoose)

**Note:** Requires valid User and Package ObjectIds from previous inserts.

#### Insert Single Booking
```javascript
// Assuming you have userId and packageId from previous inserts
const userId = "507f1f77bcf86cd799439011"; // Replace with actual User _id
const packageId = "507f191e810c19729de860ea"; // Replace with actual Package _id

await Booking.create({
  packageDetails: packageId,
  buyer: userId,
  totalPrice: 5998, // persons * packageDiscountPrice
  persons: 2,
  date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
  status: "Booked"
});
```

#### Bulk Insert Bookings
```javascript
// First, get users and packages
const users = await User.find();
const packages = await Package.find();

const bookings = [
  {
    packageDetails: packages[0]._id,
    buyer: users[1]._id,
    totalPrice: 5998,
    persons: 2,
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: "Booked"
  },
  {
    packageDetails: packages[1]._id,
    buyer: users[2]._id,
    totalPrice: 7197,
    persons: 3,
    date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: "Booked"
  }
];

await Booking.insertMany(bookings);
```

---

## 4. RatingReview Model INSERT Queries

### Model Structure
```javascript
{
  rating: Number,
  review: String,
  packageId: String (required),
  userRef: String (required),
  username: String (required),
  userProfileImg: String (default),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### INSERT Queries (MongoDB/Mongoose)

#### Insert Single Rating/Review
```javascript
// Assuming you have userId and packageId from previous inserts
const userId = "507f1f77bcf86cd799439011"; // Replace with actual User _id
const packageId = "507f191e810c19729de860ea"; // Replace with actual Package _id
const user = await User.findById(userId);

await RatingReview.create({
  rating: 5,
  review: "Amazing experience! The package exceeded all expectations. Highly recommended!",
  packageId: packageId.toString(),
  userRef: userId.toString(),
  username: user.username,
  userProfileImg: user.avatar
});
```

#### Bulk Insert Ratings/Reviews
```javascript
// First, get users and packages
const users = await User.find();
const packages = await Package.find();

const ratings = [
  {
    rating: 5,
    review: "Amazing experience! Highly recommended!",
    packageId: packages[0]._id.toString(),
    userRef: users[1]._id.toString(),
    username: users[1].username,
    userProfileImg: users[1].avatar
  },
  {
    rating: 4,
    review: "Great value for money. Well organized tours.",
    packageId: packages[0]._id.toString(),
    userRef: users[2]._id.toString(),
    username: users[2].username,
    userProfileImg: users[2].avatar
  }
];

await RatingReview.insertMany(ratings);
```

---

## Usage Instructions

### Using the Seed File

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Set up environment variables** in `.env`:
   ```
   MONGO_URL=your_mongodb_connection_string
   ```

3. **Run the seed script**:
   ```bash
   node backend/seed/seedData.js
   ```

   Or using nodemon:
   ```bash
   nodemon backend/seed/seedData.js
   ```

### Using Individual Queries

You can also use these queries individually in your application code or through MongoDB Compass/Studio 3T.

---

## Important Notes

1. **Password Hashing**: User passwords must be hashed using bcryptjs before insertion.
2. **ObjectId References**: Bookings require valid User and Package ObjectIds.
3. **Date Format**: Booking dates should be in ISO string format.
4. **Dependencies**: 
   - Users should be created before Bookings and Ratings
   - Packages should be created before Bookings and Ratings
5. **Timestamps**: `createdAt` and `updatedAt` are automatically managed by Mongoose when `timestamps: true` is set in the schema.

---

## Sample Data Summary

The seed file includes:
- **4 Users** (1 admin + 3 regular users)
- **6 Packages** (various destinations)
- **4 Bookings** (mix of current and past bookings)
- **5 Ratings/Reviews** (various ratings for different packages)
