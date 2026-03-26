# SQL-Style INSERT Queries Reference

**Note:** This project uses MongoDB/Mongoose. The queries below are provided as SQL-style reference for understanding the data structure. For actual implementation, use the MongoDB/Mongoose queries in `INSERT_QUERIES.md`.

## Database Schema Reference (SQL-style)

### 1. Users Table

```sql
CREATE TABLE users (
  _id VARCHAR(24) PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- Hashed with bcryptjs
  address VARCHAR(500) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  avatar VARCHAR(500),
  user_role INT DEFAULT 0, -- 0 = user, 1 = admin
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### INSERT Queries (SQL-style)

```sql
-- Insert Admin User
INSERT INTO users (username, email, password, address, phone, avatar, user_role, createdAt, updatedAt)
VALUES (
  'admin',
  'admin@traveltourism.com',
  '$2a$10$hashed_password_here', -- Use bcryptjs.hashSync('admin123', 10)
  '123 Admin Street, City, Country',
  '+1234567890',
  'https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c',
  1,
  NOW(),
  NOW()
);

-- Insert Regular User
INSERT INTO users (username, email, password, address, phone, avatar, user_role, createdAt, updatedAt)
VALUES (
  'john_doe',
  'john.doe@example.com',
  '$2a$10$hashed_password_here', -- Use bcryptjs.hashSync('password123', 10)
  '456 Main Street, New York, USA',
  '+1987654321',
  'https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c',
  0,
  NOW(),
  NOW()
);
```

---

### 2. Packages Table

```sql
CREATE TABLE packages (
  _id VARCHAR(24) PRIMARY KEY,
  packageName VARCHAR(255) NOT NULL,
  packageDescription TEXT NOT NULL,
  packageDestination VARCHAR(255) NOT NULL,
  packageDays INT NOT NULL,
  packageNights INT NOT NULL,
  packageAccommodation VARCHAR(500) NOT NULL,
  packageTransportation VARCHAR(500) NOT NULL,
  packageMeals VARCHAR(500) NOT NULL,
  packageActivities TEXT NOT NULL,
  packagePrice DECIMAL(10, 2) NOT NULL,
  packageDiscountPrice DECIMAL(10, 2) NOT NULL,
  packageOffer BOOLEAN NOT NULL,
  packageRating DECIMAL(3, 2) DEFAULT 0,
  packageTotalRatings INT DEFAULT 0,
  packageImages JSON, -- Array of image URLs
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### INSERT Queries (SQL-style)

```sql
-- Insert Package
INSERT INTO packages (
  packageName, packageDescription, packageDestination, packageDays, packageNights,
  packageAccommodation, packageTransportation, packageMeals, packageActivities,
  packagePrice, packageDiscountPrice, packageOffer, packageRating, packageTotalRatings,
  packageImages, createdAt, updatedAt
)
VALUES (
  'Paris Dream Vacation',
  'Experience the romance and charm of Paris with our exclusive 7-day package. Visit the Eiffel Tower, Louvre Museum, and enjoy French cuisine.',
  'Paris, France',
  7,
  6,
  '5-star hotel in city center',
  'Flight + Airport transfers + Metro pass',
  'Breakfast + 3 gourmet dinners',
  'Eiffel Tower tour, Louvre Museum, Seine River cruise, Montmartre visit',
  3500.00,
  2999.00,
  TRUE,
  4.8,
  125,
  '["https://images.unsplash.com/photo-1502602898657-3e91760cbb34", "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f"]',
  NOW(),
  NOW()
);

-- Insert Another Package
INSERT INTO packages (
  packageName, packageDescription, packageDestination, packageDays, packageNights,
  packageAccommodation, packageTransportation, packageMeals, packageActivities,
  packagePrice, packageDiscountPrice, packageOffer, packageRating, packageTotalRatings,
  packageImages, createdAt, updatedAt
)
VALUES (
  'Tropical Paradise in Bali',
  'Relax on pristine beaches, explore ancient temples, and indulge in spa treatments in beautiful Bali.',
  'Bali, Indonesia',
  10,
  9,
  'Beachfront resort with private pool',
  'Flight + Airport transfers + Private driver',
  'All-inclusive',
  'Temple tours, Beach activities, Spa treatments, Water sports',
  2800.00,
  2399.00,
  TRUE,
  4.9,
  98,
  '["https://images.unsplash.com/photo-1537996194471-e657df975ab4", "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2"]',
  NOW(),
  NOW()
);
```

---

### 3. Bookings Table

```sql
CREATE TABLE bookings (
  _id VARCHAR(24) PRIMARY KEY,
  packageDetails VARCHAR(24) NOT NULL REFERENCES packages(_id),
  buyer VARCHAR(24) NOT NULL REFERENCES users(_id),
  totalPrice DECIMAL(10, 2) NOT NULL,
  persons INT NOT NULL,
  date VARCHAR(50) NOT NULL, -- ISO date string
  status VARCHAR(50) DEFAULT 'Booked',
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### INSERT Queries (SQL-style)

```sql
-- Insert Booking (requires valid packageDetails and buyer IDs from previous inserts)
INSERT INTO bookings (
  packageDetails, buyer, totalPrice, persons, date, status, createdAt, updatedAt
)
VALUES (
  '507f191e810c19729de860ea', -- Replace with actual Package _id
  '507f1f77bcf86cd799439011', -- Replace with actual User _id
  5998.00,
  2,
  '2024-12-01T00:00:00.000Z', -- ISO date string
  'Booked',
  NOW(),
  NOW()
);

-- Insert Cancelled Booking
INSERT INTO bookings (
  packageDetails, buyer, totalPrice, persons, date, status, createdAt, updatedAt
)
VALUES (
  '507f191e810c19729de860ea', -- Replace with actual Package _id
  '507f1f77bcf86cd799439011', -- Replace with actual User _id
  2999.00,
  1,
  '2024-01-15T00:00:00.000Z', -- Past date
  'Cancelled',
  NOW(),
  NOW()
);
```

---

### 4. Ratings Reviews Table

```sql
CREATE TABLE ratingreviews (
  _id VARCHAR(24) PRIMARY KEY,
  rating INT,
  review TEXT,
  packageId VARCHAR(24) NOT NULL, -- Reference to package (stored as string)
  userRef VARCHAR(24) NOT NULL, -- Reference to user (stored as string)
  username VARCHAR(255) NOT NULL,
  userProfileImg VARCHAR(500),
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### INSERT Queries (SQL-style)

```sql
-- Insert Rating/Review
INSERT INTO ratingreviews (
  rating, review, packageId, userRef, username, userProfileImg, createdAt, updatedAt
)
VALUES (
  5,
  'Amazing experience! The package exceeded all expectations. Highly recommended!',
  '507f191e810c19729de860ea', -- Replace with actual Package _id
  '507f1f77bcf86cd799439011', -- Replace with actual User _id
  'john_doe',
  'https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c',
  NOW(),
  NOW()
);

-- Insert Another Rating/Review
INSERT INTO ratingreviews (
  rating, review, packageId, userRef, username, userProfileImg, createdAt, updatedAt
)
VALUES (
  4,
  'Great value for money. The accommodations were comfortable and the tours were well organized.',
  '507f191e810c19729de860ea', -- Replace with actual Package _id
  '507f1f77bcf86cd799439012', -- Replace with actual User _id
  'jane_smith',
  'https://firebasestorage.googleapis.com/v0/b/mern-travel-tourism.appspot.com/o/profile-photos%2F1706415975072defaultProfileImgttms125.png?alt=media&token=7f309b9e-7ccf-4a15-ba5c-829c9952a85c',
  NOW(),
  NOW()
);
```

---

## Important Notes

1. **This is MongoDB, not SQL**: The queries above are SQL-style references. The actual database is MongoDB which uses a different query syntax.

2. **ObjectId Format**: MongoDB uses ObjectIds (24-character hex strings) instead of auto-incrementing integers.

3. **Password Hashing**: Passwords must be hashed using bcryptjs (10 rounds) before insertion.

4. **Arrays**: Package images are stored as arrays in MongoDB, but as JSON strings in SQL.

5. **Relationships**: MongoDB uses references (ObjectId) rather than foreign keys. The relationship is maintained at the application level.

6. **Timestamps**: Mongoose automatically manages `createdAt` and `updatedAt` when `timestamps: true` is set.

7. **For actual usage**: Use the MongoDB/Mongoose queries provided in `INSERT_QUERIES.md` or run the `seedData.js` file.

---

## Execution Order

When inserting data, follow this order due to foreign key dependencies:

1. **Users** (no dependencies)
2. **Packages** (no dependencies)
3. **Bookings** (requires Users and Packages)
4. **RatingReviews** (requires Users and Packages)
