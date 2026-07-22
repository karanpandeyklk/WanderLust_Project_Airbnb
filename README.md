# 🏡 WanderLust - Airbnb Clone

WanderLust is a full-stack web application inspired by Airbnb that allows users to explore, create, update, and review property listings. Users can register, log in, add their own listings, upload images, and share reviews with other travelers.

The project is built using the MERN-like stack with **Node.js, Express.js, MongoDB, and EJS**, following MVC architecture.

---

## 🚀 Live Demo

🔗 Live Website: https://wanderlust-4h94.onrender.com

---

## 📌 Features

### User Authentication
- User registration and login
- Secure password hashing using Passport.js
- Session-based authentication
- Authorization for protected routes

### Listings
- View all available properties
- Create new listings
- Edit existing listings
- Delete listings
- Add property details:
  - Title
  - Description
  - Price
  - Location
  - Country
  - Images

### Reviews
- Users can add reviews to listings
- Rating system (1-5 stars)
- Delete reviews
- Review author tracking

### Image Management
- Image upload using Cloudinary
- Image storage and retrieval

### Responsive Design
- Mobile-friendly UI
- Bootstrap based styling

---

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- Bootstrap
- JavaScript
- EJS Templates

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose ODM

### Authentication
- Passport.js
- Express Session
- Connect Flash

### Other Tools
- Cloudinary (Image Storage)
- Render (Deployment)
- Git & GitHub

---

## 📂 Project Structure

```
WanderLust
│
├── controllers
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views
│   ├── listings
│   ├── users
│   └── layouts
│
├── public
│   ├── css
│   └── javascript
│
├── init
│
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/WanderLust.git
```

### 2. Navigate to project folder

```bash
cd WanderLust
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create `.env` file

Add the following variables:

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_secret
```

### 5. Start the server

For development:

```bash
npm run dev
```

or

```bash
node app.js
```

The application will run on:

```
http://localhost:8080
```

---

## 🔐 Authentication Flow

1. User registers an account
2. Password is hashed using Passport Local Strategy
3. User session is created after login
4. Protected routes check authentication
5. Only listing owners can edit/delete their listings

---

## 🗄️ Database Models

### User Model

Stores:
- Username
- Email
- Password hash

### Listing Model

Stores:
- Title
- Description
- Image
- Price
- Location
- Country
- Owner reference
- Reviews reference

### Review Model

Stores:
- Comment
- Rating
- Author reference
- Created date

---

## 📸 Screenshots

(Add screenshots of your project here)

Example:

```
![Home Page](screenshots/home.png)

![Listing Page](screenshots/listing.png)
```

---

## 🌟 Future Improvements

- Payment gateway integration
- Google Maps location support
- Wishlist feature
- Advanced search filters
- Booking system
- User profile dashboard

---

## 👨‍💻 Author

**Karan Pandey**

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourprofile

---

## 📄 License

This project is created for learning and educational purposes.
