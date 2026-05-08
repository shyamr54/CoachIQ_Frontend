# CoachIQ Frontend - Quick Setup Guide

## Prerequisites

- Node.js 16+ and npm installed
- Backend API running on `http://localhost:4000`
- Postman collection or backend endpoints accessible

## Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment**

Create or edit `.env` file:
```env
VITE_API_URL=http://localhost:4000
VITE_APP_NAME=CoachIQ
```

3. **Start Development Server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Testing the Application

### 1. Login Flow
1. Navigate to http://localhost:5173/login
2. Enter a phone number (10 digits)
3. Click "Request OTP"
4. Enter the debug OTP from backend response (check backend logs/Postman)
5. Click "Verify OTP"
6. You'll be redirected to dashboard

### 2. Dashboard Features
- View total students, batches, and attendance %
- Click on batches to view details
- Use quick action buttons to navigate

### 3. Attendance Marking
1. From dashboard, click a batch
2. Click "Mark Attendance"
3. Toggle students present/absent
4. Click "Save Attendance"

### 4. Marks Entry
1. From batch view, click on a test
2. Enter marks for students
3. Add optional remarks
4. Click "Save Marks"

### 5. Student Reports
1. Click on a student
2. View their profile and performance metrics
3. Click "View Full Report" for monthly details

## API Endpoints Reference

All endpoints require `Authorization: Bearer {token}` header

### Authentication
```
POST /auth/request-otp
POST /auth/verify-otp
```

### Coaching
```
GET /coaching/me
```

### Batches
```
GET /batches?isActive=true
GET /batches?isActive=true (filtered)
```

### Students
```
GET /students?batchId={id}
POST /students/bulk
```

### Tests
```
POST /tests
GET /tests?batchId={id}
```

### Marks
```
POST /tests/{testId}/marks
```

### Attendance
```
POST /attendance/in
POST /attendance/out
```

### Reports
```
GET /reports/student/{studentId}?month={m}&year={y}
```

## Build for Production

```bash
npm run build
```

Output: `dist/` folder containing optimized static files

## Deployment Options

### Static Hosting (Netlify, Vercel, GitHub Pages)
1. Run `npm run build`
2. Deploy `dist/` folder
3. Ensure backend API is accessible

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Common Issues

### "Cannot find module" errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS errors
- Backend must be running
- Check VITE_API_URL matches backend URL
- Verify backend has CORS enabled

### API token errors
- Ensure OTP verification succeeded
- Check token is being saved in localStorage
- Verify backend token endpoint response

### Port already in use
```bash
# Use different port
npm run dev -- --port 3000
```

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| VITE_API_URL | http://localhost:4000 | Backend API URL |
| VITE_APP_NAME | CoachIQ | Application name |

## Debugging

### Enable Browser DevTools
- Press F12 or Cmd+Option+I
- Check Network tab for API calls
- View Console for errors

### Check Local Storage
In DevTools Console:
```javascript
localStorage.getItem('authToken')
localStorage.getItem('user')
```

### API Response Inspection
All network requests are visible in Network tab
Click request to see:
- Request headers (Authorization)
- Response body
- Status code

## Development Commands

```bash
npm run dev         # Start dev server
npm run build       # Production build
npm run preview     # Preview build locally
npm run typecheck   # TypeScript type checking
npm run lint        # ESLint check
```

## Project Structure Overview

```
src/
├── api/              # API client & network layer
├── components/       # Reusable React components
├── contexts/         # Global state (auth)
├── pages/            # Page components
├── types/            # TypeScript definitions
├── App.tsx          # Route definitions
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Next Steps

1. Configure backend URL if different from default
2. Test login flow with Postman data
3. Verify all API endpoints are accessible
4. Test attendance and marks workflows
5. Deploy to production environment

## Support & Documentation

- **Postman Collection**: Import from provided JSON
- **API Docs**: See IMPLEMENTATION_GUIDE.md
- **Backend Setup**: Refer to backend README

---

**Ready to use!** Start with `npm run dev`
