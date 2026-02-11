# Calendar-Booking

# Calendar Booking Backend

A backend service for **scheduling meetings** while preventing overlapping time slots. Built with **Node.js, Express, Sequelize, and MySQL**.

---

## Features

- **User Management**
  - Create users with **hashed passwords**
  - Get user by ID (password excluded)

- **Meeting Management**
  - Create meetings with **conflict prevention**
  - List meetings (optional filters: user, date range)
  - Update and delete meetings

- **Validation & Error Handling**
  - Ensures required fields, valid times, and proper HTTP status codes
  - Returns meaningful error messages

- **Database**
  - MySQL + Sequelize ORM
  - One-to-many relationship: **User → Meetings**

---

## Tech Stack

- Node.js
- Express
- Sequelize ORM
- MySQL
- bcrypt (password hashing)
- dotenv (environment variables)

---

## Project Structure

```
src/
  config/
    database.js
  middlewares/
    errorHandler.js
  modules/
    user/
      model/user.model.js
      service/user.service.js
      interface/user.controller.js
      routes/user.routes.js
    meeting/
      model/meeting.model.js
      service/meeting.service.js
      interface/meeting.controller.js
      routes/meeting.routes.js
  app.js
server.js
.env
```

---

## Setup & Installation

1. **Clone the repository**

```bash
git clone <repo_url>
cd calendar-backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Create MySQL database**

```sql
CREATE DATABASE calendar_db;
```

4. **Set environment variables** in `.env`:

```env
PORT=3000
DB_NAME=calendar_db
DB_USER=root
DB_PASSWORD=yourpassword
DB_HOST=localhost
```

5. **Start the server**

```bash
node server.js
```

- You should see:

```
DB Connected
Server running on port 3000
```

---

## API Endpoints

### Users

| Method | Endpoint   | Description       |
| ------ | ---------- | ----------------- |
| POST   | /users     | Create a new user |
| GET    | /users/:id | Get user by ID    |

**POST /users example:**

```json
{
  "name": "Preetham",
  "email": "preetham@example.com",
  "password": "strongpassword"
}
```

---

### Meetings

| Method | Endpoint      | Description                      |
| ------ | ------------- | -------------------------------- |
| POST   | /meetings     | Create a new meeting             |
| GET    | /meetings     | List meetings (optional filters) |
| PUT    | /meetings/:id | Update a meeting                 |
| DELETE | /meetings/:id | Delete a meeting                 |

**POST /meetings example:**

```json
{
  "userId": 1,
  "title": "Team Meeting",
  "startTime": "2026-02-11T10:00:00.000Z",
  "endTime": "2026-02-11T10:30:00.000Z"
}
```

**Conflict prevention:**

- If a new meeting overlaps with an existing one for the same user:

```json
{
  "message": "Time slot already booked"
}
```

---

## Testing

- Use **Postman**, **Thunder Client**, or **curl** to test endpoints.
- Example flow:
  1. Create a user
  2. Schedule a meeting
  3. Attempt an overlapping meeting (should fail)
  4. List, update, and delete meetings

---

## Notes

- Passwords are securely hashed using **bcrypt**.
- Conflict checking is enforced **per user**.
- Timestamps are stored in **UTC**.

---

## License

This project is for **educational purposes** / Kraftshala assignment.
# Calendar-Booking
