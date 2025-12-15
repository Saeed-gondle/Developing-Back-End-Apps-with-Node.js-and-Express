# Book Review Application - Back-End REST API

A complete RESTful back-end application for managing book ratings and reviews, built with Node.js and Express.js.

##  Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Start the server:**
```bash
npm start
```

3. **Test the API:**
```powershell
.\test-all-endpoints.ps1
```

The server runs on **http://localhost:5000**

##  Features

### Public Features (No Authentication)
-  Get all books
-  Search books by ISBN
-  Search books by author
-  Search books by title
-  View book reviews

### User Features (Authentication Required)
-  User registration
-  User login (JWT + Session)
-  Add book reviews
-  Modify own reviews
-  Delete own reviews

### Advanced Features
-  Concurrent user access
-  Async/await implementations
-  Promise-based operations
-  Session management
-  JWT authentication

##  Project Structure

```
 index.js              # Main Express server
 books.js              # Book database (10 preloaded books)
 router/
    auth_users.js     # Authentication & protected routes
    general.js        # Public routes & async implementations
 package.json          # Dependencies
 QUICKSTART.md         # Quick start guide
 start-server.ps1      # PowerShell server launcher
 start-server.bat      # Batch file server launcher
 test-all-endpoints.ps1 # Automated test suite
```

##  API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Get all books |
| GET | /isbn/:isbn | Get book by ISBN |
| GET | /author/:author | Get books by author |
| GET | /title/:title | Get books by title |
| GET | /review/:isbn | Get reviews for a book |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register new user |
| POST | /customer/login | Login user |

### Protected (Requires Login)

| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | /customer/auth/review/:isbn | Add/modify review |
| DELETE | /customer/auth/review/:isbn | Delete review |

### Async/Promise Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /async/books | Get all books (async/await) |
| GET | /async/isbn/:isbn | Get book by ISBN (Promise) |
| GET | /async/author/:author | Get books by author (Promise) |
| GET | /async/title/:title | Get books by title (Promise) |

##  Testing

### Automated Testing
```powershell
.\test-all-endpoints.ps1
```

### Manual Testing with PowerShell
```powershell
# Get all books
Invoke-RestMethod -Uri http://localhost:5000/ | ConvertTo-Json

# Register a user
$body = @{ username = 'alice'; password = 'pass123' } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:5000/register -Method POST -Body $body -ContentType 'application/json'
```

##  Sample Books

- **9780143127550** - Things Fall Apart (Chinua Achebe)
- **9780140449266** - Fairy tales (Hans Christian Andersen)
- **9780451524935** - The Divine Comedy (Dante Alighieri)
- **9780140447071** - Pride and Prejudice (Jane Austen)
- **9780802130303** - Molloy, Malone Dies, The Unnamable (Samuel Beckett)

##  Technologies

- **Node.js** - Runtime environment
- **Express.js 4.18.2** - Web framework
- **jsonwebtoken 9.0.2** - JWT authentication
- **express-session 1.17.3** - Session management
- **axios 1.6.2** - HTTP client
- **body-parser 1.20.2** - Request parsing

##  Security

This is an educational project. For production:
- Hash passwords (use bcrypt)
- Use a real database
- Store secrets in environment variables
- Enable HTTPS
- Add rate limiting
- Implement CORS properly

##  License

ISC
