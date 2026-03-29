# Mini Event Management System (Backend)

A Node.js & MySQL based RESTful API for event management and ticket booking.


- **Event Management**: Create and list upcoming events.
- [cite_start]**Atomic Bookings**: Uses MySQL transactions to prevent race conditions during ticket booking[cite: 14].
- [cite_start]**Attendance Tracking**: Verify entry using unique booking codes[cite: 14].
- [cite_start]**API Documentation**: Full OpenAPI 3.0 specification included[cite: 19].

## 🛠️ Tech Stack
- [cite_start]**Backend**: Node.js, Express.js [cite: 12]
- [cite_start]**Database**: MySQL [cite: 4]
- [cite_start]**Documentation**: Swagger/OpenAPI [cite: 4]
- [cite_start]**DevOps**: Docker & Docker Compose (Optional Extra) 

## 📋 Setup Instructions

### Prerequisites
- Node.js (v18+)
- MySQL Server

### 1. Database Configuration
Import the `schema.sql` file into your MySQL instance:
```sql
source schema.sql;