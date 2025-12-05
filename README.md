# Todo API with Auth and Profile

A comprehensive Todo API built with NestJS, featuring authentication, user profiles, and todo management with file uploads.

## 🚀 Tech Stack

- **NestJS** - Progressive Node.js framework
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Token authentication
- **bcrypt** - Password hashing
- **class-validator** - DTO validation
- **Swagger** - API documentation

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd nest-js
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/todo_db?schema=public"

# JWT
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server
PORT=3000
```

**Note:** Replace `user`, `password`, and `todo_db` with your PostgreSQL credentials and database name.

### 4. Database Setup

Generate Prisma Client:

```bash
npm run prisma:generate
```

Run database migrations:

```bash
npm run prisma:migrate
```

This will create the necessary tables in your PostgreSQL database.

### 5. Start the Application

Development mode:

```bash
npm run start:dev
```

Production mode:

```bash
npm run build
npm run start:prod
```

The application will be available at `http://localhost:3000`

## 📚 API Documentation

Swagger documentation is available at: `http://localhost:3000/api`

## 🔐 API Endpoints

### Authentication Endpoints

#### 1. Register User

**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Validation Rules:**
- `name`: Required, string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

---

#### 2. Login

**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

#### 3. Get Profile

**GET** `/auth/profile`

Get the authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### Todo Endpoints

All Todo endpoints require authentication. Include the JWT token in the Authorization header.

**Headers:**
```
Authorization: Bearer <token>
```

---

#### 1. Create Todo

**POST** `/todos`

Create a new todo item.

**Request Body:**
```json
{
  "title": "Buy groceries",
  "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

**Note:** The `file` field is optional and should be in base64 format with data URI prefix (e.g., `data:image/png;base64,...`).

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "title": "Buy groceries",
  "isCompleted": false,
  "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "fileLink": "/files/uuid.png",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

#### 2. Get All Todos

**GET** `/todos`

Get all todos for the authenticated user.

**Query Parameters:**
- `completed` (optional): Filter by completion status
  - `completed=true` - Returns only completed todos
  - `completed=false` - Returns only pending todos
  - No parameter - Returns all todos

**Examples:**
```
GET /todos
GET /todos?completed=true
GET /todos?completed=false
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "title": "Buy groceries",
    "isCompleted": false,
    "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "fileLink": "/files/uuid.png",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

#### 3. Get Todo by ID

**GET** `/todos/:id`

Get a specific todo by ID. Only accessible if the todo belongs to the authenticated user.

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "title": "Buy groceries",
  "isCompleted": false,
  "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "fileLink": "/files/uuid.png",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `403 Forbidden` - Todo does not belong to the user
- `404 Not Found` - Todo not found

---

#### 4. Update Todo

**PATCH** `/todos/:id`

Update a todo. Only accessible if the todo belongs to the authenticated user.

**Request Body:**
```json
{
  "isCompleted": true
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "title": "Buy groceries",
  "isCompleted": true,
  "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "fileLink": "/files/uuid.png",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `403 Forbidden` - Todo does not belong to the user
- `404 Not Found` - Todo not found

---

## 📝 Example Requests

### Using cURL

#### Register User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secret123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "secret123"
  }'
```

#### Get Profile
```bash
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create Todo
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Buy groceries",
    "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
  }'
```

#### Get All Todos
```bash
curl -X GET http://localhost:3000/todos \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Get Completed Todos
```bash
curl -X GET "http://localhost:3000/todos?completed=true" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Update Todo
```bash
curl -X PATCH http://localhost:3000/todos/TODO_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "isCompleted": true
  }'
```

### Using Postman

1. Import the Swagger documentation from `http://localhost:3000/api-json`
2. Set up environment variables:
   - `baseUrl`: `http://localhost:3000`
   - `token`: Your JWT token (after login)
3. Use the Authorization tab to set Bearer token for protected endpoints

---

## 🗂️ Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data Transfer Objects
│   ├── guards/          # JWT authentication guards
│   ├── strategies/      # Passport JWT strategy
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── todos/               # Todos module
│   ├── dto/             # Data Transfer Objects
│   ├── todos.controller.ts
│   ├── todos.service.ts
│   └── todos.module.ts
├── prisma/              # Prisma module
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.module.ts        # Root module
└── main.ts              # Application entry point
prisma/
└── schema.prisma        # Prisma schema
uploads/                 # Uploaded files (created automatically)
```

---

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Protected routes with guards
- User-specific todo access control
- Input validation with class-validator
- CORS enabled

---

## 🧪 Testing

Run unit tests:
```bash
npm run test
```

Run e2e tests:
```bash
npm run test:e2e
```

---

## 📦 Scripts

- `npm run build` - Build the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:prod` - Start in production mode
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

---

## 🐛 Troubleshooting

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Verify `DATABASE_URL` in `.env` is correct
3. Check database credentials and permissions

### Migration Issues

If you encounter migration errors:
```bash
npx prisma migrate reset  # Reset database (WARNING: Deletes all data)
npm run prisma:migrate
```

### Port Already in Use

Change the `PORT` in `.env` file or kill the process using port 3000.

---

## 📄 License

ISC

---

## 👤 Author

Created as part of NestJS practice assignment.

---

## 🤝 Contributing

This is a practice project. Feel free to fork and modify as needed.

# todo-api-nestjs
