
# Event Booking System (MERN Stack)

## Overview
This is a full-stack Event Booking System built using the MERN stack.  
The application allows users to browse available events and book tickets, while administrators can manage event details such as availability, pricing, and dates.

The project demonstrates core backend and frontend concepts including authentication, booking logic, availability checks, and role-based access.

---

## Tech Stack
- **Frontend:** React (Vite)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **API Communication:** REST APIs

---

## Key Features

### User Features
- User registration and login
- Browse available events (concerts, conferences, etc.)
- View event details
- Book event tickets
- Booking confirmation notification

### Admin Features
- Admin authentication
- Create and manage events
- Set event pricing and seat availability
- Control event dates and details

### Core Functionalities
- Availability checks before booking
- Seat count update after successful booking
- Responsive user interface
- Secure API access using JWT

---

## Payment & Notifications (Note)
- The payment flow is **simulated** to demonstrate the booking process.
- The system is structured in a way that allows easy integration of payment gateways such as **Stripe or PayPal**.
- Event notifications are implemented as **UI-based confirmation alerts** for booking success.

---

## Real-World Relevance
The application follows a real-world event booking flow similar to platforms like **Eventbrite** and **Ticketmaster**, covering browsing, booking, and event management functionality.

---

## Setup Instructions

### Prerequisites
- Node.js v18 or above
- MongoDB (local installation)

---

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Database

* MongoDB runs locally
* Database name: `eventdb`
* Collections:

  * users
  * events
  * bookings

---

## Screenshots

Screenshots of the following pages are included in the submission email:

* Login page
* Registration page
* Events listing page
* Admin event management page
* Booking confirmation page

---

## Conclusion

This project focuses on clean architecture, core booking logic, and real-world usability while keeping the implementation simple and scalable. It fulfills all the required assignment criteria and demonstrates practical MERN stack development skills.

```

---

