# 🏡 WanderLust – Vacation Rental Platform

WanderLust is a full-stack vacation rental web application inspired by Airbnb. It allows users to explore properties, create listings, share reviews, and discover stays through an interactive map.

## 🌐 Live Demo

**[Visit WanderLust](https://wanderlust-gamma-gilt.vercel.app/listings)**

## 📌 GitHub Repository

[https://github.com/pappujha-dev/Wanderlust](https://github.com/pappujha-dev/Wanderlust)

## ✨ Features

- **User Authentication:** Secure user registration and login using Passport.js.
- **Property Listings:** Create, view, edit, and delete property listings.
- **Image Uploads:** Upload and manage listing images using Cloudinary.
- **Reviews & Ratings:** Users can add reviews and ratings to properties.
- **Interactive Maps:** Display property locations using Mapbox.
- **Session Management:** Maintain user sessions securely.
- **Flash Messages:** Display success and error notifications.
- **Responsive Design:** Mobile-friendly interface for different screen sizes.
- **Tax Calculation:** Option to display listing prices including taxes.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, JavaScript |
| Backend | Node.js, Express.js |
| Templating | EJS, EJS-Mate |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js |
| Image Storage | Cloudinary |
| Maps | Mapbox |
| Deployment | Vercel |
| Version Control | Git & GitHub |

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
├── init/
├── models/
├── public/
│   ├── CSS/
│   └── js/
│
├── routes/
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   └── listings/
│
├── app.js
├── cloudConfig.js
├── middlewares.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/pappujha-dev/Wanderlust.git
```

### 2. Navigate to the Project Directory

```bash
cd Wanderlust
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your credentials:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token
```

### 5. Start the Application

```bash
node app.js
```

Or, if Nodemon is installed:

```bash
nodemon app.js
```

Open your browser and visit:

```text
http://localhost:8080/listings
```

## 🔐 Security

- Environment variables are used to protect sensitive credentials.
- Authentication is implemented using Passport.js.
- User sessions are maintained through session management.
- Protected routes restrict unauthorized actions.

**Important:** Never upload your `.env` file or expose API secrets in a public repository.

## 🚀 Deployment

The application is deployed on Vercel.

**Live URL:** https://wanderlust-gamma-gilt.vercel.app/listings

## 👨‍💻 Developer

**Pappu Jha**

- GitHub: [@pappujha-dev](https://github.com/pappujha-dev)
- LinkedIn: [Pappu Jha](https://linkedin.com/in/pappu-jha/)

---

**Built with ❤️ by Pappu Jha**