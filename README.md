# User APIs (Node.js + Express + MongoDB)

A RESTful API project built using **Node.js**, **Express**, and **MongoDB** to manage user data.
This project also demonstrates **logging using Morgan and Winston** for better debugging and monitoring.


##  Features

* Create User
* Update User by ID
* Delete User by ID
* Get All Users
* Get User by ID
* Logging using Morgan & Winston
* Clean and modular folder structure

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Postman (for API testing)
* Morgan (HTTP request logger)
* Winston (custom logger)

---

## Project Structure

User_api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controller/
│   │   └── userController.js
│   │
│   ├── logger/
│   │   └── logger.js
│   │
│   ├── model/
│   │   ├── userModel.js
│   │   └── auditlog.js
│   │
│   ├── routes/
│   │   └── userRoutes.js
│   │
│   ├── service/
│   │   └── auditServices.js
│   │
│   └── app.js
│
├── index.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md


---

##  API Endpoints

| Method | Endpoint                   | Description       |
| ------ | -------------------------- | ----------------- |
| POST   | `/api/user/createUser`     | Create a new user |
| PUT    | `/api/user/updateUser/:id` | Update user by ID |
| DELETE | `/api/user/deleteUser/:id` | Delete user by ID |
| GET    | `/api/user/getAllUsers`    | Get all users     |
| GET    | `/api/user/getUser/:id`    | Get user by ID    |

---

##  Installation & Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

4. Run the server:

```bash
npm start
```

---

## Logging

### 🔹 Morgan

Morgan is used as an **HTTP request logger middleware**.
It automatically logs:

* Request method
* URL
* Status code
* Response time

 Helps in tracking incoming requests during development.

---

### 🔹 Winston

Winston is a **powerful logging library** used for:

* Logging errors
* Custom messages
* Saving logs to files
* Structured logging

 Useful for production-level logging and debugging.

---

##  Testing

All APIs are tested using **Postman**.
You can import endpoints and test CRUD operations easily.

---

##  Future Improvements

* Add authentication (JWT)
* Add validation (Joi / express-validator)
* Improve error handling
* Deploy to cloud (Render / AWS)

---

##  Author

Developed by **lavisha gehlot**

---

##  License

This project is licensed under the MIT License.
