# CoachIQ Frontend Implementation Guide

## Overview

This is a production-ready React + TypeScript frontend for the CoachIQ coaching centre management system. It integrates with the Postman collection API endpoints and provides a comprehensive interface for admins, teachers, and parents.

## Project Structure

```
src/
├── api/
│   └── client.ts           # API client with bearer token auth
├── components/
│   └── ProtectedRoute.tsx   # Route protection wrapper
├── contexts/
│   └── AuthContext.tsx      # Authentication state management
├── pages/
│   ├── LoginPage.tsx        # OTP-based login
│   ├── AdminDashboard.tsx   # Main admin dashboard
│   ├── BatchDetailPage.tsx  # Batch overview & student list
│   ├── StudentDetailPage.tsx # Individual student profile
│   ├── AttendancePage.tsx   # Mark attendance (IN/OUT)
│   ├── MarksPage.tsx        # Enter test marks
│   ├── ReportPage.tsx       # Monthly student report
│   └── StudentsPage.tsx     # Search & manage students
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main routing configuration
├── main.tsx                 # React entry point
├── index.css                # Global styles with Tailwind
└── vite-env.d.ts           # Vite environment types
```

## Key Features

### 1. Authentication Flow
- **OTP-based login**: Phone number → OTP verification
- **Token storage**: Secure localStorage management
- **Protected routes**: Automatic redirect to login if unauthenticated
- **Session persistence**: Token restored on page reload

### 2. API Integration
All endpoints from the Postman collection are integrated:

- `POST /auth/request-otp` - Request OTP
- `POST /auth/verify-otp` - Verify OTP and get token
- `GET /coaching/me` - Get coaching profile
- `GET /users` - List staff
- `GET /batches` - List active batches
- `GET /students` - List students by batch
- `POST /students/bulk` - Bulk import students
- `POST /tests` - Create test
- `POST /tests/:testId/marks` - Enter marks
- `POST /attendance/in` - Mark attendance IN
- `POST /attendance/out` - Mark attendance OUT
- `GET /reports/student/:studentId` - Get monthly report

### 3. Role-Based Dashboards

#### Admin Dashboard
- Total student count
- Active batches overview
- Attendance percentage
- Quick action buttons:
  - Manage Students
  - Create Test
  - View Reports
  - Manage Staff

#### Batch Detail View
- Student list with quick attendance marking
- Recent tests
- Statistics (students, tests, attendance)

#### Student Detail View
- Personal information
- Parent contact details
- Monthly performance metrics
- Test scores with progress bars
- Status indicators

### 4. Core Operations

#### Attendance Marking
- Visual present/absent toggle
- Real-time count display
- Bulk save functionality
- IN/OUT status tracking

#### Marks Entry
- Input marks with max validation
- Add remarks per student
- Bulk entry support
- Visual feedback

#### Reporting
- Monthly snapshot generation
- Subject-wise performance
- Attendance metrics
- Performance status (Doing Well / Needs Attention / At Risk)

## API Configuration

Set the backend URL in `.env`:

```env
VITE_API_URL=http://localhost:4000
VITE_APP_NAME=CoachIQ
```

The API client automatically:
- Adds `Authorization: Bearer {token}` headers
- Handles JSON serialization
- Provides typed responses

## Component Architecture

### AuthContext
Manages authentication state globally:
```typescript
{
  user: User | null,
  token: string | null,
  isLoading: boolean,
  login(phone, otp): Promise<void>,
  requestOtp(phone): Promise<void>,
  logout(): void,
  isAuthenticated: boolean
}
```

### ProtectedRoute
Wraps routes requiring authentication:
```tsx
<ProtectedRoute>
  <AdminDashboard />
</ProtectedRoute>
```

### API Client
Singleton pattern for consistent API calls:
```typescript
await apiClient.get<T>(endpoint)
await apiClient.post<T>(endpoint, body)
```

## UI Components Used

- **Lucide Icons**: Premium icon set (Users, BookOpen, etc.)
- **Tailwind CSS**: Utility-first styling
- **Custom Cards**: Stat cards, list items, profile sections
- **Responsive Design**: Mobile-first approach

## Color Scheme

- **Primary**: Blue (600/700) - Main actions
- **Success**: Green (600/700) - Attendance, success states
- **Warning**: Yellow - Caution states
- **Error**: Red - Absent, error states
- **Neutral**: Gray (50-900) - Background and text

## Performance Optimizations

1. **Code Splitting**: React Router lazy loading ready
2. **API Caching**: Client-side state management
3. **Minimal Dependencies**: Only essential packages
4. **Optimized Build**: 211KB gzip for complete app

## Running the Frontend

### Development
```bash
npm run dev
```
Starts Vite dev server on http://localhost:5173

### Build
```bash
npm run build
```
Creates optimized production build in `dist/`

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

## API Response Format

All endpoints return:
```typescript
{
  success: boolean,
  data: T,
  error?: string
}
```

## Error Handling

- Global error states in each page
- Toast-like error messages
- Graceful fallbacks for missing data
- Network error recovery

## Browser Support

- Modern browsers with ES2020 support
- Chrome, Firefox, Safari, Edge (latest)
- Mobile-responsive design

## Security

- Bearer token authentication
- Protected routes with auth check
- XSS prevention via React
- CSRF ready (when backend implements tokens)
- No sensitive data in localStorage beyond token

## Future Enhancements

1. Push notifications integration
2. Offline-first sync
3. Advanced analytics dashboard
4. Video recording/playback
5. Parent app distribution via Capacitor APK
6. Real-time collaboration features
7. AI-powered insights

## Troubleshooting

### Login Issues
- Verify API_URL in .env
- Check backend is running on correct port
- Ensure OTP endpoint returns `debugOtp`

### CORS Issues
- Backend must allow requests from frontend origin
- Check CORS headers in backend response

### Missing Data
- Verify seed data exists in backend
- Check batch and student IDs match
- Ensure authentication token is valid

## Support

For API integration issues, refer to the Postman collection:
- Health check endpoint
- OTP flow verification
- Token validation
- Data CRUD operations

---

**Last Updated**: May 2026
**Version**: 1.0.0
**Status**: Production Ready
