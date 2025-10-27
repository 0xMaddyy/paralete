# Message API Setup

This project includes a `/api/message` endpoint that handles contact form submissions and CV uploads to Supabase.

## Setup Instructions

### 1. Environment Variables
Make sure you have the following environment variables in your `.env.local` file:

```env
SUPABASE_SERVICE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_API_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

**Important**: The `SUPABASE_SERVICE_ROLE_KEY` is required for private file operations and should be kept secure (server-side only).

### 2. Supabase Database Setup
Run the SQL commands in `supabase-schema.sql` in your Supabase SQL editor to create:
- `messages` table for storing form submissions
- `cv-upload` storage bucket for CV files
- Proper indexes and Row Level Security policies

### 3. Features
- ✅ Form validation (required fields, email format, file size/type)
- ✅ **Private CV file upload** to Supabase storage (PDF, DOC, DOCX, max 10MB)
- ✅ **Signed URLs** for secure CV access (1-hour expiry)
- ✅ Data storage in Supabase messages table
- ✅ Success/error feedback to users
- ✅ Loading states and form reset on success
- ✅ **Secure file access** - CVs are not publicly accessible

### 4. API Endpoint
- **URL**: `/api/message`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`

### 5. Form Fields
- `firstName` (required)
- `lastName` (required) 
- `email` (required)
- `company` (optional)
- `inquiry` (optional)
- `subjectArea` (optional)
- `experience` (optional)
- `cv` (optional file upload)
- `message` (required)

### 6. Response Format
**Success (200)**:
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": 123,
    "cvUploaded": true
  }
}
```

**Error (400/500)**:
```json
{
  "error": "Error message"
}
```

### 7. File Upload Details
- CV files are stored in **private** Supabase storage bucket `cv-upload`
- Files are renamed with format: `cv_{firstName}_{lastName}_{timestamp}.{extension}`
- **Signed URLs** are generated (1-hour expiry) and stored in the database
- File size limit: 10MB
- Accepted formats: PDF, DOC, DOCX
- **Security**: Files are not publicly accessible - only accessible via signed URLs with service role key
