# WanderLust

An Airbnb-style web app for browsing, listing and reviewing places to stay.

**Live demo:** `https://<your-app>.onrender.com`

## Features

- Create, view, edit and delete listings
- Image uploads stored on Cloudinary
- Sign up, log in and log out (Passport.js)
- Only a listing's owner can edit or delete it
- Reviews with 1 to 5 star ratings, removable by their author
- Search by title, location, country or description
- Toggle to show the 18% GST note on prices
- Server-side validation (Joi), flash messages and an error page

## Tech Stack

| Layer | Tools |
|---|---|
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Views | EJS, ejs-mate, Bootstrap |
| Auth and sessions | Passport, express-session, connect-mongo |
| Uploads | Multer, Cloudinary |
| Hosting | Render |

## Project Structure

```
├── app.js            # Entry point
├── cloudConfig.js    # Cloudinary setup
├── middleware.js     # Auth and validation checks
├── schema.js         # Joi schemas
├── controller/       # Route logic
├── routes/           # Express routers
├── models/           # Mongoose models
├── views/            # EJS templates
├── public/           # CSS and client-side JS
├── init/             # Sample data seeder
└── utils/            # Error helpers
```

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/<username>/<repo>.git
cd <repo>
npm install
```

### 2. Create a `.env` file

```env
CLOUD_NAME=your_cloud_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret
MONGO_URL=your_mongodb_connection_string
SECRET=your_long_random_string
```

Never commit this file.

### 3. Run

```bash
node app.js
```

Open `http://localhost:8080/listings` and sign up.

### 4. Add sample data (optional)

After creating an account:

```bash
node init/index.js
```

**Warning:** this deletes all existing listings before adding the samples.

## Main Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/listings` | All listings and search |
| POST | `/listings` | Create a listing |
| GET | `/listings/new` | New listing form |
| GET | `/listings/:id` | Listing details |
| GET | `/listings/:id/edit` | Edit form |
| PUT | `/listings/:id` | Update a listing |
| DELETE | `/listings/:id` | Delete a listing |
| POST | `/listings/:id/reviews` | Add a review |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review |
| GET, POST | `/signup`, `/login` | Authentication |
| GET | `/logout` | Log out |

## Deployment (Render)

- Build command: `npm install`
- Start command: `node app.js`
- Add all `.env` variables, plus `NODE_ENV=production`
- Allow Render to connect under Atlas **Network Access**

## Author

Dhanvi Bhut