# School Management System

A full-stack web application for managing school organizations with multiple branches and document storage.

## Features

### Admin Features
- Secure login with JWT authentication
- Dashboard showing all branches, schools, and document statistics
- Create, edit, and delete branches
- Create, edit, and delete school accounts
- View all documents uploaded by schools
- Download uploaded PDFs

### School User Features
- Secure login with role-based access
- View school profile and branch information
- Upload PDF documents (max 10MB)
- View and manage previously uploaded documents
- Delete or replace documents

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Lucide React (icons)

### Backend
- Next.js API Routes
- Node.js
- JWT Authentication
- bcryptjs (password hashing)

### Database
- PostgreSQL (via Prisma ORM)

### Cloud Services
- AWS S3 (document storage with signed URLs)

## Project Structure

```
school-mgmt-app/
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication
│   │   │   ├── branches/  # Branch management
│   │   │   ├── schools/   # School management
│   │   │   ├── documents/ # Document management
│   │   │   └── upload/    # File upload (S3)
│   │   ├── admin/         # Admin dashboard
│   │   ├── school/        # School user dashboard
│   │   ├── login/         # Login page
│   │   ├── layout.tsx     # Root layout
│   │   └── globals.css    # Global styles
│   ├── components/        # Reusable components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and configs
│   ├── types/            # TypeScript types
│   └── utils/            # Helper functions
├── prisma/
│   └── schema.prisma     # Database schema
├── scripts/
│   └── seed.js           # Database seeding
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL database (local or AWS RDS)
- AWS S3 bucket

### 1. Install Dependencies
```bash
cd school-mgmt-app
npm install
```

### 2. Configure Environment Variables
Create `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/school_mgmt_db?schema=public"

# AWS S3
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key-id"
AWS_SECRET_ACCESS_KEY="your-secret-access-key"
AWS_S3_BUCKET_NAME="your-bucket-name"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Setup Database
```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with initial data
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Default Login Credentials

After seeding the database:

- **Admin**: admin@example.com / admin123
- **School**: school@example.com / school123

## API Endpoints

### Authentication
- `POST /api/auth` - Login or register

### Branches (Admin only)
- `GET /api/branches` - List all branches
- `POST /api/branches` - Create branch
- `PUT /api/branches/:id` - Update branch
- `DELETE /api/branches/:id` - Delete branch

### Schools
- `GET /api/schools` - List schools (admin) or own school
- `POST /api/schools` - Create school (admin only)
- `PUT /api/schools/:id` - Update school
- `DELETE /api/schools/:id` - Delete school (admin only)

### Documents
- `GET /api/documents` - List documents
- `DELETE /api/documents?id=:id` - Delete document

### Upload
- `POST /api/upload` - Get S3 upload URL
- `PUT /api/upload` - Save document metadata after upload

## Security Features

- JWT-based authentication
- bcrypt password hashing
- Role-based access control (RBAC)
- AWS S3 signed URLs for secure file operations
- PDF file type validation
- 10MB file size limit

## Deployment

### AWS Setup
1. Create S3 bucket with appropriate CORS configuration
2. Set up IAM user with S3 access permissions
3. Configure bucket policy for secure access
4. Use AWS RDS for PostgreSQL (optional)

### Build for Production
```bash
npm run build
npm start
```

## Environment Variables for Production

Ensure all sensitive values are properly secured:
- Use strong JWT_SECRET (minimum 32 characters)
- Store AWS credentials securely
- Use HTTPS in production
- Configure proper CORS settings for S3

## License

MIT License
