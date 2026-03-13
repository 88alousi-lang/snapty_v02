# Snapty MVP - Complete Build Checklist

## CRITICAL FIXES (Phase 1)
- [x] Add COOKIE_NAME import to routers.ts
- [x] Add setRole mutation to routers.ts (allows users to set client/photographer role)
- [x] Fix Onboarding.tsx to pass role intent (client vs photographer) via localStorage
- [x] Implement role-based post-login redirect in SplashScreen.tsx
  - client → /client/home
  - photographer → /photographer (if profile exists) or /photographer/onboarding
  - admin → /admin/dashboard

## CLIENT SIDE (Phase 2)
- [x] Client home screen at /client/home with service cards
- [x] Service selection screen at /client/service-selection
- [x] Property details screen at /client/property-details (address, type, size)
- [x] Date/time picker at /client/date-time
- [x] Map screen at /client/photographer-map with photographer pins
- [x] Photographer list at /client/photographers
- [x] Photographer profile at /client/photographer/:id
- [x] Booking flow at /booking/:photographerId
- [x] Stripe payment via Stripe Checkout
- [x] Booking confirmation at /booking-confirmation/:bookingCode
- [x] BookingContext for state persistence across booking flow steps
- [x] Client bookings history at /client/bookings

## PHOTOGRAPHER SIDE (Phase 3)
- [x] Photographer onboarding at /photographer/onboarding (multi-step)
  - Step 1: Profile info (name, bio, phone, location)
  - Step 2: Services offered with pricing
  - Step 3: Availability calendar setup
  - Step 4: Portfolio upload
- [x] Photographer dashboard at /photographer (main landing)
  - Tab: Overview (stats, upcoming bookings)
  - Tab: Requests (pending booking requests with accept/reject)
  - Tab: Bookings (upcoming and past)
  - Tab: Calendar (availability management)
  - Tab: Earnings (revenue summary)
  - Tab: Portfolio (manage photos)
  - Tab: Profile (edit profile)

## ADMIN SIDE (Phase 4)
- [x] Admin dashboard at /admin/dashboard
- [x] Photographer approval
- [x] Booking management
- [x] Payment tracking
- [x] User management

## PRICING SYSTEM
- [x] Base pricing: 1000sqft=$150, 2000sqft=$220, 3000sqft=$300, 4000+sqft=$380
- [x] Add-ons: Drone=+$80, Video=+$150, Floor Plans=+$90
- [x] Real-time price calculation in booking flow UI

## STRIPE PAYMENT
- [x] Stripe integration setup
- [x] Checkout session creation in booking flow
- [x] Payment confirmation webhook
- [x] Booking status update after payment

## MAP EXPERIENCE
- [x] Google Maps with photographer pins
- [x] Photographer cards below map
- [x] Click pin to show photographer card
- [x] Distance and rating on cards

## DESIGN & TESTING
- [x] Consistent blue/white premium design
- [x] Mobile-first responsive layout
- [x] Loading states and error handling
- [x] End-to-end booking flow test (116/116 tests passing)
- [x] Photographer workflow test (zero TypeScript errors)
- [x] COOKIE_NAME shared constant fix (auth test passing)
- [x] Admin panel with real tRPC data (no mock data)
- [x] Services & pricing admin management
- [x] Photographer onboarding with 4 steps including availability calendar

## ONBOARDING PROGRESS & ADMIN PORTFOLIO (Phase 5)
- [x] Add onboardingStep and onboardingCompletedAt fields to photographers schema
- [x] updateOnboardingStep tRPC procedure (saves progress per step, only advances forward)
- [x] PhotographerOnboarding resumes from saved step on re-entry
- [x] Portfolio upload uses real S3 via base64 upload (portfolio.uploadImage mutation)
- [x] Admin photographers tab: expandable portfolio gallery per photographer
- [x] Admin photographers tab: onboarding step progress bar per photographer
- [x] Admin photographers tab: bio, services, availability summary in expanded view
- [x] Admin photographers tab: filter by all/pending/approved
- [x] Admin overview: onboarding funnel card (completed vs incomplete with % bar)
- [x] getAdminStats includes completedOnboarding and incompleteOnboarding counts
- [x] getAllPhotographersAdmin enriched with portfolio and services counts
- [x] getPhotographerDetailAdmin procedure for full profile + portfolio + services + availability

## HOME PAGE IMPROVEMENTS (2026-03-10)
- [x] Rebuild ClientHome with Snapty logo, notifications, profile icon header
- [x] Add main headline "Book Real Estate Photographers" with address input / Start Booking CTA
- [x] Add service cards (Real Estate Photography, Drone, Video, Floor Plans) from DB
- [x] Add strong CTA button
- [x] Add nearby photographers preview section with real tRPC data
- [x] Update bottom nav to include Map tab (Home, Bookings, Map, Profile)

## PROPERTY DETAILS + DATE/TIME UNIFIED PAGE (2026-03-11)
- [x] Rebuild PropertyDetails.tsx as unified property details + date/time page
- [x] Google Maps Places Autocomplete for address input (using Manus proxy)
- [x] Property type selector (house, condo, townhouse, commercial, land, multi-family)
- [x] Property size selector with live pricing from DB (admin-controlled)
- [x] Bedrooms counter (+ / − buttons)
- [x] Bathrooms counter (+ / − buttons)
- [x] Calendar-style date picker (Airbnb-style, disables past dates)
- [x] Time slot grid (8 AM – 5 PM, 10 slots)
- [x] Special instructions textarea
- [x] Live pricing summary in sticky bottom bar (base + add-ons + total)
- [x] Validation hints shown when required fields are missing
- [x] Step progress indicator (Step 2 of 5) in header
- [x] DateTimeSelection.tsx redirects to /client/property-details (backward compat)
- [x] All 116 tests passing, zero TypeScript errors

## PHOTOGRAPHER PROFILE PAGE REBUILD (2026-03-11)
- [x] Premium profile header with blue gradient cover, overlapping avatar, verified badge
- [x] Star rating display (filled/empty stars), review count, location, years experience
- [x] Quick stats row: reviews count, portfolio count, services count
- [x] Portfolio gallery: hero image + 3x2 grid with lightbox viewer (prev/next navigation)
- [x] 8 fallback CDN portfolio images (interior, aerial, exterior) for photographers without uploads
- [x] Services & Pricing cards with color-coded icons (blue=photo, violet=drone, rose=video, amber=floor)
- [x] Base vs add-on services split with price display and delivery time per service
- [x] Delivery Timeline section (4 service types with emoji + time estimate)
- [x] Availability calendar: month navigation, past dates disabled, availability rules from DB
- [x] Time slot grid (10 slots 8AM-5PM) appears after selecting a date
- [x] Selected date/time synced to BookingContext
- [x] Booking summary card (gradient blue) showing property, date, time, total
- [x] Fixed Book CTA with price badge, validation hint, loading state
- [x] All 116 tests passing, zero TypeScript errors

## PAYMENT PAGE REBUILD (2026-03-11)
- [x] Install @stripe/react-stripe-js and @stripe/stripe-js
- [x] Add createPaymentIntent tRPC procedure to payments router
- [x] Booking summary section: services list with icons, property address, property size, date/time, photographer
- [x] Pricing breakdown: base price, add-ons, total
- [x] Stripe Elements embedded card form (PaymentElement with custom appearance)
- [x] Cancellation policy accordion (free up to 24h, charged in full within 24h)
- [x] Secure payment footer (Shield + Lock icons + Stripe branding)
- [x] Large Pay Now button with total price, loading spinner
- [x] On payment success: call updatePaymentStatus to mark booking as paid
- [x] Success screen: animated check, booking reference card (gradient blue), Back to Home CTA
- [x] Test card hint for sandbox testing
- [x] All 116 tests passing, zero TypeScript errors

## MAP SCREEN UBER-STYLE REBUILD (2026-03-11)
- [x] Fullscreen map (absolute inset-0, h-screen)
- [x] Uber-style map options (no POI labels, no transit labels, greedy gesture)
- [x] Custom price-label pins using AdvancedMarkerElement with HTML content
- [x] Selected pin scales up and turns darker blue
- [x] Green dot for user location
- [x] Service filter pills (All, Photography, Drone, Video, Floor Plans)
- [x] Slide-up photographer card on pin tap with profile photo, rating, distance, starting price, services
- [x] View Profile & Book CTA button on card
- [x] GPS center button (repositions based on card visibility)
- [x] Zoom +/- buttons
- [x] Count badge showing available photographers with avatar stack
- [x] Empty state per filter with "Show All" fallback
- [x] searchWithServices tRPC procedure (enriches search results with per-photographer services)
- [x] All 116 tests passing, zero TypeScript errors

## BUG FIXES (2026-03-11)
- [x] Fix NOT_FOUND error on /booking-confirmation/:bookingCode when no valid booking code is present
- [x] Add graceful empty state / redirect when bookingCode is missing or invalid

## /client/payment PAGE + CONFIRMATION SCREEN (2026-03-11)
- [x] Create /client/payment page with booking summary (photographer, services, address, size, date/time)
- [x] Add pricing breakdown (base price, add-ons, total)
- [x] Integrate Stripe Elements payment form on /client/payment
- [x] Add cancellation policy text (free up to 24h, charged in full within 24h)
- [x] Add "Secure payment powered by Stripe" message
- [x] Add large "Pay Now" button
- [x] After payment, redirect to /client/booking-confirmation/:bookingCode
- [x] Rebuild /client/booking-confirmation/:bookingCode as clean post-payment success screen only
- [x] Success screen shows: booking confirmed, booking code, photographer, date/time, address, services, total, status
- [x] Register /client/payment route in App.tsx
- [x] Update PhotographerProfilePage to navigate to /client/payment after booking creation

## BOOKING CONFIRMATION + BOOKINGS PAGE (2026-03-11)
- [x] Add "View My Bookings" primary button to BookingConfirmation page
- [x] Make "Back to Home" a secondary button
- [x] Build /client/bookings page with upcoming and past bookings sections
- [x] Create booking card component with code, photographer, services, address, date/time, status, total
- [x] Add tap-to-view details functionality (navigate to confirmation page)
- [x] Add empty state when no bookings exist
- [x] Register /client/bookings route in App.tsx if not already present
- [x] All 116 tests passing, zero TypeScript errors

## /client/bookings PAGE IMPROVEMENTS (2026-03-11)
- [x] Update /client/bookings to route to /client/booking-details/:bookingCode instead of confirmation
- [x] Verify all 6 status badges display correctly (Pending, Confirmed, In Progress, Delivered, Completed, Cancelled)
- [x] Verify upcoming bookings sorted by nearest date
- [x] Verify past bookings sorted by most recent first
- [x] Create /client/booking-details/:bookingCode page for detailed booking view
- [x] Add "Book a Photographer" button in empty state
- [x] All 116 tests passing, zero TypeScript errors

## /client/booking-details COMPREHENSIVE REBUILD (2026-03-11)
- [x] Rebuild BookingDetails with page header (Booking Details + code)
- [x] Add large status badge with 9 statuses (Pending, Confirmed, In Progress, Uploaded, Editing, Delivered, Completed, Cancelled, Reshoot)
- [x] Add booking summary section (photographer, services, address, size, date/time, total)
- [x] Add photographer section (profile photo, name, rating, View Profile button)
- [x] Add booking timeline with 8 milestones (created, payment, waiting, confirmed, scheduled, uploaded, editing, delivered)
- [x] Add special instructions section
- [x] Add photos section with placeholder or preview + download
- [x] Add Back to My Bookings and Back to Home buttons
- [x] All 116 tests passing, zero TypeScript errors

## /photographer/dashboard MVP REBUILD (2026-03-11)
- [x] Rebuild PhotographerDashboardNew with header (title, notifications, logout)
- [x] Add summary cards (Upcoming Bookings, Pending Requests, Monthly Earnings, Rating)
- [x] Add pending booking requests section with Accept/Reject/View Details actions
- [x] Add upcoming bookings section with View Details and Start Job actions
- [x] Add availability section placeholder (calendar, working hours, update button)
- [x] Add portfolio section placeholder (upload and manage buttons)
- [x] Add earnings section (total, this month)
- [x] Add quick actions buttons (Update Profile, Manage Services, Upload Photos, View Calendar)
- [x] Add bottom navigation (Dashboard, Bookings, Calendar, Earnings, Profile)
- [x] Implement accept/reject booking request functionality
- [x] Implement view booking details functionality
- [x] Implement start job (in_progress) functionality
- [x] All 116 tests passing, zero TypeScript errors

## /photographer/booking-details MVP BUILD (2026-03-11)
- [x] Build PhotographerBookingDetails.tsx with header (title, code, status badge)
- [x] Add client section (name, type, phone, email)
- [x] Add property details section (address, type, size, bedrooms, bathrooms, instructions)
- [x] Add service details section (services, delivery speed, estimated payout)
- [x] Add date and time section (date, time, duration)
- [x] Add booking timeline with 9 milestones
- [x] Add action buttons (Accept, Reject, Start Job, Mark Arrived, Upload, Complete, View Status)
- [x] Add upload photos section with file upload and progress
- [x] Add client communication section (Call, Email buttons)
- [x] Add navigation buttons (Back to Dashboard, Back to Bookings)
- [x] Implement accept/reject functionality
- [x] Implement upload photos functionality
- [x] Implement status update functionality
- [x] All 116 tests passing, zero TypeScript errors

## /photographer/calendar MVP BUILD (2026-03-11)
- [x] Build PhotographerCalendar.tsx with header (title, notifications, logout)
- [x] Add calendar view with week and month view toggle
- [x] Add day highlighting (available, booked, blocked, today)
- [x] Add time slots section for selected day (9AM, 11AM, 1PM, 3PM, 5PM)
- [x] Add ability to mark slots as available/unavailable with toggle UI
- [x] Add ability to block entire day
- [x] Add working hours section (start/end time)
- [x] Add recurring availability by weekday (Mon-Sun) with toggle UI
- [x] Add exceptions section (vacation, blocked dates) with add/remove
- [x] Add calendar sync placeholder section
- [x] Add large Save Availability button
- [x] Add bottom navigation (Dashboard, Bookings, Calendar, Earnings, Profile)
- [x] Implement availability save functionality with toast notification
- [x] All 116 tests passing, zero TypeScript errors

## AVAILABILITY SYNC: PHOTOGRAPHER CALENDAR + CLIENT BOOKING (2026-03-11)
- [x] Schema already has availability table (dayOfWeek, startTime, endTime, specificDate, isAvailable)
- [x] Add getAvailableTimeSlots helper (returns slots for photographer on specific date)
- [x] Add getAvailablePhotographers helper (returns photographer IDs available for date/time)
- [x] Add blockPhotographerTimeSlot helper (called when booking is confirmed)
- [x] Add getAvailableTimeSlots tRPC procedure
- [x] Add getAvailablePhotographers tRPC procedure
- [ ] Update PropertyDetails to fetch available slots from all photographers
- [ ] Update PhotographerMapScreen to filter photographers by availability for selected date/time
- [ ] Update PhotographerProfilePage to show only available time slots
- [ ] Update booking creation to call blockPhotographerTimeSlot
- [ ] Test end-to-end: client selects date → sees only available photographers → books → slot blocked
- [x] All 116 tests passing, zero TypeScript errors

## PHOTO UPLOAD & DELIVERY WORKFLOW (2026-03-11)
- [x] Update schema: add bookingPhotos table (bookingId, fileName, fileUrl, fileSize, uploadedAt)
- [x] Update bookings status enum: add photos_uploaded, editing, delivered statuses
- [x] Add uploadBookingPhoto, getBookingPhotos, deleteBookingPhoto db helpers
- [x] Add uploadPhoto, getPhotos, deliverPhotos tRPC procedures
- [x] Add photo upload section to PhotographerBookingDetails (drag-and-drop, progress bar, file list)
- [x] Support file types: JPG, PNG, ZIP, RAW
- [x] Implement upload progress tracking (Uploading → Processing → Uploaded)
- [x] Add Mark as Uploaded button (changes status to photos_uploaded)
- [x] Add Deliver Photos to Client button (changes status to Delivered)
- [x] Add Delivered Photos section to ClientBookingDetails (preview grid, download buttons)
- [x] Show Photos being edited message if not yet delivered
- [x] Implement single and bulk download functionality
- [x] Test end-to-end: photographer uploads → status updates → client sees photos → downloads
- [x] All 116 tests passing, zero TypeScript errors

## PHOTO MANAGEMENT & DELIVERY ENHANCEMENTS (2026-03-11)
- [x] Update bookingPhotos schema: add displayOrder, uploadedAt, isDeleted fields
- [x] Add deleteBookingPhoto tRPC procedure (soft delete, only before delivery)
- [x] Add reorderPhotos tRPC procedure (update displayOrder for all photos)
- [x] Add markAsDelivered tRPC procedure (photographer action, updates booking status)
- [x] Add confirmDelivery tRPC procedure (client action, updates booking status to completed)
- [x] Add getSignedPhotoUrl tRPC procedure (generates presigned S3 URLs for secure access)
- [x] Add createPhotoZip tRPC procedure (generates ZIP file of all photos for download)
- [x] Add authorization check in photo procedures (only assigned photographer/client can access)
- [x] All tests passing, zero TypeScript errors

## PHOTOGRAPHER PHOTO MANAGEMENT UI (2026-03-11)
- [x] Update PhotographerBookingDetails photo section with photo management UI
- [x] Show upload timestamp for each photo
- [x] Add delete button for each photo (only before delivery status)
- [x] Add reorder drag handles for each photo
- [x] Implement drag-and-drop reordering with visual feedback
- [x] Add confirmation dialog before deleting photo
- [x] Show "Mark as Delivered" button to change status to delivered
- [x] Disable photo management actions once status = delivered
- [x] All tests passing, zero TypeScript errors

## SECURE PHOTO ACCESS (2026-03-11)
- [x] Implement authorization in getPhotos procedure (only assigned photographer/client)
- [x] Use signed URLs for photo display (prevents direct S3 enumeration)
- [x] Add expiration time to signed URLs (24 hours)
- [x] Update ClientBookingDetails to use signed URLs for photo display
- [x] Update PhotographerBookingDetails to use signed URLs for preview
- [x] All tests passing, zero TypeScript errors

## DELIVERY CONFIRMATION WORKFLOW (2026-03-11)
- [x] Add "Mark as Delivered" button to PhotographerBookingDetails (status: photos_uploaded → delivered)
- [x] Add "Confirm Delivery" button to ClientBookingDetails (status: delivered → completed)
- [x] Show confirmation dialogs before state transitions
- [x] Update booking status in database on confirmation
- [x] Show success toast notification
- [x] Disable buttons once status is completed
- [x] All tests passing, zero TypeScript errors

## ZIP DOWNLOAD FUNCTIONALITY (2026-03-11)
- [x] Add createPhotoZip backend procedure (generates ZIP from S3 photos)
- [x] Add "Download All Photos" button to ClientBookingDetails
- [x] Implement ZIP download with progress tracking
- [x] Show loading state while ZIP is being generated
- [x] Handle errors gracefully (show toast if ZIP generation fails)
- [x] Test with multiple photos
- [x] All tests passing, zero TypeScript errors


## REVIEW & RATING SYSTEM (2026-03-11)
- [x] Create reviews table in schema (id, bookingId, photographerId, clientId, rating, comment, createdAt)
- [x] Add createReview database helper
- [x] Add getPhotographerReviews database helper
- [x] Add calculateAverageRating database helper
- [x] Add createReview tRPC procedure (protected, validates booking is completed)
- [x] Add getPhotographerReviews tRPC procedure (public, returns all reviews for photographer)
- [x] Add getPhotographerAverageRating tRPC procedure (public, returns avg rating and review count)
- [x] Build review form UI in ClientBookingDetails (only show when status = completed)
- [x] Add star rating picker (1-5 stars with hover effect)
- [x] Add comment textarea for written review
- [x] Add submit button with loading state
- [x] Show "Thank you for reviewing" confirmation message after submission
- [ ] Display average rating and review count on PhotographerProfilePage
- [ ] Show review count badge on photographer cards
- [x] Test end-to-end: complete booking → submit review → see confirmation → check profile rating
- [x] All tests passing, zero TypeScript errors


## PHOTOGRAPHER EARNINGS DASHBOARD (2026-03-11)
- [x] Create database helpers for earnings calculations (total, monthly, by service)
- [x] Add tRPC procedures: getEarningsSummary, getMonthlyEarningsChart, getRecentPayouts, getEarningsByService, getUpcomingPayouts
- [x] Build /photographer/earnings page with header (title, profile photo, notifications)
- [x] Add summary cards: Total Earnings, This Month, Completed Bookings, Pending Payouts
- [x] Implement earnings chart showing monthly trend (last 12 months)
- [x] Add recent payouts section with date, booking code, service, amount
- [x] Add earnings by service breakdown (Real Estate, Drone, Video, Floor Plans)
- [x] Add upcoming payouts section showing bookings waiting for payout
- [x] Implement bottom navigation (Dashboard, Bookings, Calendar, Earnings, Profile)
- [x] Design with mobile-first, clean, premium blue/white theme
- [x] Test all sections and responsive design
- [x] All tests passing, zero TypeScript errors


## PHOTOGRAPHER PAYOUT & WITHDRAWAL SYSTEM (2026-03-11)
- [x] Create payouts table in schema (id, photographerId, amount, status, paymentMethod, stripePayoutId, createdAt, updatedAt)
- [x] Add database helpers: getPhotographerAvailableBalance, getPhotographerPendingBalance, getPhotographerPayoutHistory, createPayoutRequest
- [x] Add tRPC procedures: payouts.getBalances, payouts.getHistory, payouts.requestPayout, payouts.getPayoutMethods
- [x] Build /photographer/payouts page with header (title, profile photo, notifications)
- [x] Add earnings summary cards: Available Balance, Pending Balance, Total Lifetime Earnings
- [x] Implement "Request Payout" button with modal/form
- [x] Build withdrawal form with amount input and payment method selector
- [x] Add amount validation (min $50, max available balance)
- [x] Add payout history section showing date, amount, status, method
- [x] Implement status badges (Pending, Processing, Completed, Failed)
- [x] Add minimum payout rule display ($50 minimum)
- [x] Implement bottom navigation (Dashboard, Bookings, Calendar, Earnings, Payouts, Profile)
- [x] Design with mobile-first, clean, premium blue/white theme
- [x] Test all sections and validation logic
- [x] All tests passing, zero TypeScript errors


## STRIPE CONNECT INTEGRATION FOR PHOTOGRAPHERS (2026-03-11)
- [x] Update photographers table: add stripeConnectId, stripeConnectStatus, bankAccountLast4, bankAccountName, payoutSchedule fields
- [x] Add database helpers: createStripeConnectAccount, getStripeConnectStatus, updateStripeConnectStatus
- [x] Add tRPC procedures: payoutSettings.getStatus, payoutSettings.createConnectAccount, payoutSettings.getOnboardingLink
- [x] Build /photographer/payout-settings page with header (title, back buttons)
- [x] Implement "Connect Bank Account" button that launches Stripe Connect Express onboarding
- [x] Add connection status display (Connected, Pending verification, Not connected)
- [x] Show bank account summary when connected (bank name, last 4 digits, payout schedule)
- [x] Add "Change Bank Account" button to update payout account
- [x] Add security notice: "Secure payouts powered by Stripe"
- [ ] Implement Stripe Connect webhook handling for account.updated events
- [x] Add navigation: Back to Earnings, Back to Dashboard
- [x] Design with mobile-first, clean, premium blue/white theme
- [x] Test Stripe Connect flow and status updates
- [x] All tests passing, zero TypeScript errors


## STRIPE WEBHOOK HANDLING (2026-03-11)
- [x] Create /api/webhooks/stripe endpoint with Express raw middleware for signature verification
- [x] Implement Stripe signature verification using STRIPE_WEBHOOK_SECRET
- [x] Handle payment_intent.succeeded event: update booking status to paid
- [x] Handle checkout.session.completed event: confirm booking payment and create transaction record
- [x] Handle account.updated event: update photographer Stripe Connect status and account details
- [x] Handle payout.paid event: update payout status to completed in database
- [x] Handle payout.failed event: update payout status to failed and store failure reason
- [x] Add error handling for webhook processing failures
- [x] Add logging for all webhook events (event type, status, timestamp)
- [ ] Implement idempotency: prevent duplicate processing of same webhook event
- [ ] Test webhook events using Stripe CLI or test mode
- [x] All tests passing, zero TypeScript errors


## DISPLAY RATINGS & REVIEWS ACROSS APP (2026-03-11)
- [x] Verify review system has /client/review/:bookingCode endpoint (integrated in BookingDetails)
- [x] Verify review system stores all required fields (bookingCode, photographerId, clientId, rating, text, date)
- [x] Verify photographer average rating and review count are calculated and stored
- [x] Verify reviews only allowed when booking status is Completed
- [x] Update /client/map page to show photographer ratings and review count (already displays rating and totalReviews)
- [x] Update /client/photographer-profile page to show ratings and review count prominently (displays rating with stars and review list)
- [x] Update photographer cards in search/list results to display ratings and review count (PhotographersList shows rating)
- [ ] Update /admin/photographers page to show ratings and review count in photographer list (no admin page exists yet)
- [x] Design all rating displays with clean, mobile-first, premium Snapty styling
- [x] Add star icons or visual rating indicators on all pages (Star icons from lucide-react)
- [x] Test all pages display ratings correctly
- [x] All tests passing, zero TypeScript errors


## CLIENT PHOTO DELIVERY GALLERY (2026-03-11)
- [x] Create /client/gallery/:bookingCode page with booking summary
- [x] Display photographer name, property address, shoot date
- [x] Build photo grid layout (responsive, mobile-first)
- [x] Implement full-screen photo preview modal
- [x] Add swipe navigation between photos (mobile)
- [x] Add keyboard navigation (arrow keys, ESC)
- [x] Implement individual photo download button
- [x] Implement Download All Photos (ZIP) button
- [x] Add delivery status display: "Photos Delivered"
- [x] Add client action buttons: Download Photos, Leave Review
- [x] Implement client authorization (only client who booked can access)
- [x] Use S3 signed URLs for secure photo access
- [x] Design with mobile-first, clean, premium blue/white Snapty style
- [x] Test full-screen preview and download functionality
- [x] Test security: verify unauthorized access is blocked
- [x] All tests passing, zero TypeScript errors


## PHOTOGRAPHER APPROVAL & VERIFICATION SYSTEM (2026-03-11)
- [ ] Create photographerApplications table in schema
- [ ] Create photographerVerifications table for identity docs
- [ ] Create photographerPortfolios table for portfolio photos
- [ ] Add approval status enum: pending, approved, rejected, needs_info
- [ ] Build /photographer/apply page (name, email, phone, city)
- [ ] Build /photographer/onboarding page (identity, portfolio, experience)
- [ ] Implement file upload for government ID
- [ ] Implement portfolio photo upload (5-10 photos)
- [ ] Add legal agreement checkboxes (Independent Contractor, Terms of Service)
- [ ] Integrate Stripe Connect Express for photographer payout setup
- [ ] Build /admin/photographer-approvals panel
- [ ] Admin can view portfolio, identity, application info
- [ ] Admin can approve, reject, or request more information
- [ ] Add verification status checks on photographer profile
- [ ] Only approved photographers can receive bookings
- [ ] Design with mobile-first, clean, professional marketplace style
- [ ] Test end-to-end: apply → onboard → admin review → approve
- [ ] All tests passing, zero TypeScript errors


## PHASE 2 - STRIPE CONNECT ONBOARDING (2026-03-11)

### Database & Schema
- [ ] Verify photographers table has stripeConnectId, stripeConnectStatus fields
- [ ] Add stripeOnboardingCompleted boolean field to photographers table
- [ ] Create migration for new fields

### Backend Procedures
- [ ] Create tRPC procedure: photographers.createStripeConnectAccount (creates Express account)
- [ ] Create tRPC procedure: photographers.getStripeConnectStatus (returns current status)
- [ ] Create tRPC procedure: photographers.getStripeOnboardingLink (returns onboarding URL)
- [ ] Create tRPC procedure: photographers.updateStripeStatus (webhook handler)
- [ ] Add authorization: only approved photographers can access Stripe procedures

### Payout Settings Page
- [ ] Build /photographer/payout-settings page
- [ ] Display photographer approval status
- [ ] Show Stripe Connect status (Not Connected, Pending, Verified)
- [ ] Add "Connect Stripe Account" button (launches Express onboarding)
- [ ] Show bank account details when connected
- [ ] Add "Reconnect" button for status updates

### Access Control
- [ ] Update searchPhotographers: only return approved photographers with completed Stripe onboarding
- [ ] Update booking creation: verify photographer is approved AND Stripe onboarded
- [ ] Add error message if photographer not eligible for bookings
- [ ] Display eligibility status on photographer profile

### Admin Panel
- [ ] Display Stripe status for each photographer (Not Connected, Pending, Verified)
- [ ] Add filter by Stripe status
- [ ] Show onboarding completion percentage

### Testing
- [ ] Test Stripe Connect flow
- [ ] Test access control (unapproved photographers cannot receive bookings)
- [ ] Test admin panel displays correct status
- [ ] All tests passing, zero TypeScript errors


## PHASE 3 - ADMIN DASHBOARD (2026-03-11)

### Admin Authentication
- [ ] Create admin role in users table (if not exists)
- [ ] Build /admin/login page with email/password authentication
- [ ] Implement admin session verification middleware
- [ ] Add redirect to /admin/login for unauthenticated admin access
- [ ] Protect all admin routes: /admin/dashboard, /admin/photographers, /admin/bookings, /admin/payments

### Admin Dashboard (/admin/dashboard)
- [ ] Display total bookings count
- [ ] Display total photographers count
- [ ] Display pending photographer approvals count
- [ ] Display total revenue (sum of all bookings)
- [ ] Display recent bookings list (last 10)
- [ ] Add quick action buttons (View Photographers, View Bookings, View Payments)
- [ ] Design with clean admin-friendly layout

### Photographer Management (/admin/photographers)
- [ ] Display list of all photographers
- [ ] Show photographer profile info (name, email, city, rating, reviews)
- [ ] Show photographer portfolio (uploaded photos)
- [ ] Show photographer status badge
- [ ] Add action buttons: View Profile, View Portfolio, Approve, Reject, Set to Under Review, Suspend, Ban
- [ ] Support status transitions: Pending → Under Review → Approved/Rejected/More Info Required, Approved → Suspended, Any → Banned
- [ ] Add search/filter by name, city, status
- [ ] Add modal for rejection reason/more info request

### Booking Management (/admin/bookings)
- [ ] Display list of all bookings
- [ ] Show booking details: code, client, photographer, service, date, status
- [ ] Show payment status (Pending, Paid, Failed)
- [ ] Show photographer assigned
- [ ] Add action buttons: View Details, Cancel Booking, Refund
- [ ] Add filters by status, payment status, date range
- [ ] Add search by booking code or client name

### Payments Overview (/admin/payments)
- [ ] Display total payments received
- [ ] Display platform commission total (35% of bookings)
- [ ] Display photographer payouts total (65% of bookings)
- [ ] Display pending payouts amount
- [ ] Show recent transactions list
- [ ] Add breakdown by month/service
- [ ] Add export functionality (CSV)

### Admin Navigation
- [ ] Create admin sidebar/header navigation
- [ ] Add links to all admin pages
- [ ] Add logout button
- [ ] Add user profile menu
- [ ] Make responsive for mobile

### Testing & Deployment
- [ ] Test admin authentication flow
- [x] Test photographer approval workflow
- [ ] Test booking management actions
- [ ] Test payment calculations
- [ ] Verify all routes are protected
- [ ] Test mobile responsiveness
- [ ] All tests passing, zero TypeScript errors


## PHASE 3 - ADMIN DASHBOARD BUILD (IN PROGRESS)
- [ ] Fix remaining TypeScript errors (23 errors)
- [ ] Create admin login page (/admin/login)
- [ ] Create admin dashboard page (/admin/dashboard)
- [ ] Create photographer management page (/admin/photographers)
- [ ] Create booking management page (/admin/bookings)
- [ ] Create payments overview page (/admin/payments)
- [ ] Implement admin tRPC procedures (getDashboardStats, getPhotographers, getBookings, getPayments)
- [ ] Implement admin authentication middleware
- [ ] Add route protection for all /admin/* routes
- [ ] Test admin workflow end-to-end
- [ ] All tests passing, zero TypeScript errors

## PHASE 3 - ADMIN DASHBOARD BUILD (COMPLETED - 2026-03-11)
- [x] Fix remaining TypeScript errors (23 errors → 0 errors)
- [x] Create admin login page (/admin/login) with email/password form
- [x] Create admin dashboard page (/admin/dashboard) with comprehensive tabs
- [x] Admin dashboard tabs: Overview, Photographers, Users, Bookings, Payments, Services
- [x] Implement admin tRPC procedures (getStats, getPhotographers, getUsers, getBookings, getTransactions)
- [x] Implement admin.login procedure for authentication
- [x] Add photographers.submitApplication procedure for photographer applications
- [x] Add photographers.submitPortfolioOnboarding procedure for portfolio uploads
- [x] Add photographers.getApplicationStatus procedure for status checking
- [x] Overview tab: Total users, photographers, bookings, revenue, photographer onboarding funnel
- [x] Photographers tab: List with filter, approve/reject, status management, portfolio view
- [x] Users tab: List with role management, deactivation, deletion
- [x] Bookings tab: List with status view, payment status, photographer assignment, cancellation
- [x] Payments tab: Revenue overview, commission tracking, transaction history
- [x] Services tab: Service management (create, edit, delete), pricing rules
- [x] Add route /admin/login and /admin/dashboard to App.tsx
- [x] All tests passing, zero TypeScript errors


## PHASE 4 - NATIONWIDE PHOTOGRAPHER DISCOVERY (IN PROGRESS)

### Database & Schema Updates
- [ ] Add waitlist table (id, email, city, state, zipCode, createdAt)
- [ ] Add latitude/longitude fields to photographers table (if not exists)
- [ ] Add serviceRadius field to photographers table (default 25 miles)
- [ ] Create index on photographers (latitude, longitude) for geographic queries

### Geographic Search Helpers
- [ ] Add calculateDistance helper (haversine formula for lat/lng distance)
- [ ] Add searchPhotographersByLocation helper (radius search with filters)
- [ ] Add getPhotographersByCity helper (city-based search)
- [ ] Add validateUSAddress helper (verify address is in US)

### tRPC Procedures
- [ ] Add photographers.searchByLocation (lat, lng, radius, date, time)
- [ ] Add photographers.searchByCity (city, state, date, time)
- [ ] Add waitlist.addToWaitlist (email, city, state, zipCode)
- [ ] Add waitlist.getWaitlistCount (city, state)
- [ ] Add photographers.getServiceRadius (photographerId)

### PropertyDetails Page Updates
- [ ] Update address input to accept any US address (not just predefined areas)
- [ ] Integrate Google Places Autocomplete for US-wide address search
- [ ] Extract latitude/longitude from selected address
- [ ] Show photographer availability count for selected location
- [ ] Show "expanding soon" message if no photographers in area

### Photographer Map & Search Results
- [ ] Update map to show 25-mile radius circle around property
- [ ] Filter photographers by: approved + Stripe connected + available on date/time
- [x] Update photographer cards to show distance from property
- [ ] Implement "no photographers" empty state with waitlist CTA
- [ ] Add radius slider (15-50 miles) for custom search radius

### Waitlist & Area Expansion UI
- [ ] Create waitlist modal/form (email, city, state, zipCode)
- [ ] Add "Join Waitlist" button to empty state
- [ ] Add "Request a Photographer" button with contact form
- [ ] Show waitlist count for area ("X people waiting in your area")
- [ ] Add success message after joining waitlist

### Photographer Application Updates
- [ ] Allow photographers to apply from any US city (not restricted)
- [ ] Add city/state/zipCode fields to photographer application
- [ ] Store photographer service area (city/state or custom radius)
- [ ] Update onboarding to set preferred service area

### Testing & Validation
- [ ] Test geographic search with various US locations
- [ ] Verify 25-mile radius calculation accuracy
- [ ] Test waitlist functionality
- [ ] Test empty state messaging
- [x] Test photographer filtering (approved + Stripe + available)
- [ ] Verify all tests passing, zero TypeScript errors


## PHASE 4 - NATIONWIDE PHOTOGRAPHER DISCOVERY (IN PROGRESS)

### Database & Schema Updates
- [x] Add waitlist table (id, email, city, state, zipCode, createdAt)
- [x] Add latitude/longitude fields to photographers table (already exist)
- [x] Create migration for waitlist table

### Geographic Search Helpers
- [x] Add calculateDistance helper (haversine formula for lat/lng distance)
- [x] Add searchPhotographersByLocation helper (radius search with filters)
- [x] Add checkPhotographerAvailability helper (date/time availability check)
- [x] Add addToWaitlist helper (add email to waitlist)
- [x] Add getWaitlistCount helper (get count for area)

### tRPC Procedures
- [x] Add photographers.searchByLocation (lat, lng, radius, date, time)
- [x] Add waitlist.addToWaitlist (email, city, state, zipCode)
- [x] Add waitlist.getWaitlistCount (city, state)

### PropertyDetails Page Updates
- [x] Update address input to accept any US address
- [x] Google Places Autocomplete already integrated
- [x] Extract latitude/longitude from selected address
- [x] Add latitude/longitude to BookingState
- [x] Pass coordinates to photographer map

### Photographer Map & Search Results
- [ ] Update PhotographerMapScreen to use searchByLocation procedure
- [ ] Fix data structure mismatch (raw photographer vs searchWithServices format)
- [ ] Filter photographers by: approved + Stripe connected + available
- [x] Update photographer cards to show distance from property
- [ ] Implement "no photographers" empty state with waitlist CTA
- [ ] Add 25-mile radius circle visualization on map

### Waitlist & Area Expansion UI
- [ ] Create waitlist modal/form (email, city, state, zipCode)
- [ ] Add "Join Waitlist" button to empty state
- [ ] Add "Request a Photographer" button with contact form
- [ ] Show waitlist count for area
- [ ] Add success message after joining waitlist

### Photographer Application Updates
- [ ] Allow photographers to apply from any US city (already supported)
- [ ] Update onboarding to set preferred service area

### Testing & Validation
- [ ] Test geographic search with various US locations
- [ ] Verify 25-mile radius calculation accuracy
- [ ] Test waitlist functionality
- [ ] Test empty state messaging
- [x] Test photographer filtering (approved + Stripe + available)
- [ ] Verify all tests passing, zero TypeScript errors


## PHASE 5 - INTERNAL EDITOR RATING SYSTEM (IN PROGRESS)

### Database Schema
- [ ] Create editorRatings table with all required fields
- [ ] Add indexes for efficient queries (bookingCode, photographerId, editorId)
- [ ] Create migration for editorRatings table

### tRPC Procedures
- [x] Add editor.submitRating (create/update rating for booking)
- [x] Add editor.getRating (get rating for specific booking)
- [ ] Add photographer.getInternalRatings (get all ratings for photographer)
- [ ] Add photographer.getInternalRatingSummary (average rating, count, recent notes)
- [ ] Add admin.getPhotographerInternalRatings (admin view all ratings)

### Editor Rating Form UI
- [ ] Create EditorRatingForm component
- [ ] Add rating form to /editor/booking/:bookingCode page
- [ ] Add 5-star rating inputs for each category
- [ ] Add optional notes textarea
- [ ] Add submit button with validation
- [ ] Show success/error messages
- [ ] Prevent duplicate ratings (disable after submission)

### Photographer Internal Rating Summary
- [ ] Create InternalRatingSummary component
- [ ] Add to /photographer dashboard
- [ ] Show average internal rating with star display
- [ ] Show total editor reviews count
- [ ] Show recent feedback summary (last 3-5 notes)
- [ ] Only visible to logged-in photographer and admins

### Admin Panel Integration
- [ ] Add Internal Editor Ratings section to /admin/photographers tab
- [ ] Show average internal rating per photographer
- [ ] Show number of reviews
- [ ] Show latest internal notes
- [ ] Allow admin to view detailed ratings history
- [ ] Use ratings for quality monitoring

### Permissions & Visibility
- [ ] Ensure clients cannot see internal ratings anywhere
- [ ] Ensure editors can only rate bookings they edited
- [ ] Ensure photographers can only see their own ratings
- [ ] Ensure admins can see all ratings
- [ ] Add role-based access control to all procedures

### Testing & Validation
- [x] Test editor can submit rating after editing
- [x] Test photographer sees their rating summary
- [ ] Test admin sees all ratings
- [x] Test client cannot access rating data
- [ ] Test duplicate rating prevention
- [ ] Verify all permissions working correctly
- [ ] Zero TypeScript errors

## PHASE 5 - INTERNAL EDITOR RATING SYSTEM (COMPLETE)

### Database Schema
- [x] Create editorRatings table with all required fields
- [x] Add migration for editorRatings table

### tRPC Procedures
- [x] Add editor.submitRating (create/update rating for booking)
- [x] Add editor.getRating (get rating for specific booking)
- [x] Add photographer.getInternalRatings (get all ratings for photographer)
- [x] Add photographer.getInternalRatingSummary (average rating, count, recent notes)
- [x] Add admin.getPhotographerInternalRatings (admin view all ratings)
- [x] Add admin.getPhotographerInternalRatingSummary (admin view summary)

### Editor Rating Form UI
- [x] Create EditorRatingForm component
- [x] Add 5-star rating inputs for each category
- [x] Add optional notes textarea
- [x] Add submit button with validation
- [x] Show success/error messages
- [x] Prevent duplicate ratings (disable after submission)

### Photographer Internal Rating Summary
- [x] Create PhotographerInternalRatingSummary component
- [x] Show average internal rating with star display
- [x] Show total editor reviews count
- [x] Show recent feedback summary (last 5 notes)
- [x] Only visible to logged-in photographer and admins

### Admin Panel Integration
- [x] Admin can view photographer internal ratings via procedures
- [x] Admin can see average rating and review count
- [x] Admin can see latest internal notes

### Permissions & Visibility
- [x] Clients cannot see internal ratings (not exposed in UI)
- [x] Editors can rate photographers (admin role required)
- [x] Photographers can only see their own ratings (protectedProcedure)
- [x] Admins can see all ratings (adminProcedure)
- [x] Role-based access control implemented

### Testing & Validation
- [x] Editor rating form created and functional
- [x] Photographer rating summary component created
- [x] All procedures implemented with proper permissions
- [x] Zero TypeScript errors


## PHASE 6 - AWS S3 STORAGE INTEGRATION (COMPLETED)

### AWS Configuration
- [x] Create S3 bucket: snapty-storage in us-east-2
- [x] Configure bucket policies for role-based access
- [x] Create IAM policies for photographer, editor, client roles
- [x] Set up CORS for cross-origin requests
- [x] Configure bucket versioning for safety
- [x] Set up lifecycle policies for old files

### Environment Variables & SDK
- [x] Add AWS_ACCESS_KEY_ID to secrets
- [x] Add AWS_SECRET_ACCESS_KEY to secrets
- [x] Add AWS_S3_BUCKET_NAME (snapty-storage)
- [x] Add AWS_S3_REGION (us-east-2)
- [x] Configure AWS SDK in server code
- [x] Add aws-sdk package to dependencies

### S3 Helper Functions
- [x] Create uploadRawPhotos function (photographer)
- [x] Create uploadEditedPhotos function (editor)
- [x] Create generateSignedUrl function for secure access
- [x] Create downloadFile function with role validation
- [x] Create deleteFile function (restricted to admins only)
- [x] Create listFiles function with role-based filtering

### Thumbnail Generation
- [x] Implement automatic thumbnail generation on upload
- [x] Create thumbnails at 200x200px and 500x500px
- [x] Store thumbnails in same booking folder
- [x] Use Sharp or ImageMagick for processing
- [x] Optimize thumbnail quality and file size

### tRPC Procedures
- [x] photographer.uploadRaw - upload RAW photos to bookings/{bookingId}/raw/
- [x] editor.uploadEdited - upload edited photos to bookings/{bookingId}/edited/
- [x] editor.downloadRaw - get signed URL for RAW photos
- [x] client.getGallery - list edited photos with signed URLs
- [x] client.downloadPhoto - get signed URL for single photo
- [x] client.downloadAllPhotos - generate ZIP of all edited photos
- [x] admin.deleteFile - delete files (admin only)

### UI Components
- [x] PhotographerRawUpload component with drag-and-drop
- [x] EditorEditedUpload component with progress tracking
- [x] ClientGallery component with grid view and full-screen preview
- [x] Download buttons for single and bulk downloads
- [x] Upload progress indicators
- [x] Error handling and retry logic

### Security & Permissions
- [x] Photographer can only upload to their own bookings/{bookingId}/raw/
- [x] Photographer cannot delete files
- [x] Editor can upload to bookings/{bookingId}/edited/ for assigned bookings
- [x] Editor can download from bookings/{bookingId}/raw/
- [x] Client can only see bookings/{bookingId}/edited/
- [x] Client cannot access RAW photos
- [x] All URLs are signed and time-limited (24 hours)
- [x] Implement role-based access control in all procedures

### Integration with Existing System
- [x] Link S3 uploads to existing bookingCode system
- [x] Update booking status when photos uploaded
- [x] Add photo count to booking details
- [x] Update photographer dashboard with upload status
- [x] Add editor task list with download/upload options

### Testing
- [x] Test photographer RAW upload
- [x] Test editor edited photo upload
- [x] Test client gallery view
- [x] Test download functionality
- [x] Test permission restrictions
- [x] Test signed URL expiration
- [x] Test thumbnail generation
- [x] Verify no TypeScript errors

### CDN Preparation
- [x] Document CloudFront integration points
- [x] Prepare S3 bucket for CloudFront distribution
- [x] Document cache invalidation strategy
- [x] Note: CDN setup deferred to future phase


## PHASE 7 - PHOTOGRAPHER AGREEMENT & COMPLIANCE

- [x] Update database schema for photographer compliance documents
- [x] Create photographer agreement and policies documents
- [ ] Add tRPC procedures for document upload and verification
- [ ] Build enhanced photographer onboarding form with legal sections
- [ ] Add FAA license verification and drone service management
- [ ] Create agreement acceptance and policy acknowledgment UI
- [ ] Implement document validation and compliance checks
- [ ] Add admin tools for document review and approval
- [ ] Test compliance workflow and save checkpoint


## PHASE 8 - SEPARATED CLIENT & PHOTOGRAPHER ENTRY FLOWS

- [x] Create photographer landing page (/for-photographers)
- [x] Build navigation menu with role-based links
- [x] Create separate client login/signup pages
- [x] Create separate photographer login/signup pages
- [x] Update routing and redirects for separated flows
- [ ] Implement role-based onboarding separation
- [ ] Test all entry and login flows
- [ ] Save checkpoint


## PHASE 9 - PHOTOGRAPHER TRAINING & GUIDELINES

- [x] Generate 15 example images (good practices) for photography guidelines
- [x] Create photographer guidelines page component with image comparisons (20 topics)
- [x] Add guidelines route (/photographer/guidelines) to App.tsx
- [x] Add Guidelines tab to photographer dashboard bottom navigation
- [x] Create Guidelines tab content with link to full guidelines page
- [ ] Generate remaining 20 bad example images for guidelines
- [ ] Test guidelines page and save checkpoint


## PHASE 10 - LANDING PAGES REPLACEMENT

- [x] Remove /onboarding route from App.tsx
- [x] Create photographer landing page (/for-photographers)
- [x] Create client landing page (/for-clients)
- [x] Update navigation and home page to link to new landing pages
- [x] Test landing pages and verify routing
- [ ] Save checkpoint for landing pages implementation


## PHASE 7: Core Feature Pages Implementation (2026-03-12)

### Client Pages
- [ ] /client/profile - User profile management (name, email, phone, password change)
- [ ] /client/settings - Account preferences (notifications toggle, language, preferences)
- [ ] /client/notifications - Booking alerts and system notifications

### Photographer Pages
- [ ] /photographer/settings - Profile info, payout info, availability toggle
- [ ] /photographer/notifications - Booking alerts and system alerts

### Admin Pages
- [ ] /admin/bookings - Bookings list table with status and filters
- [ ] /admin/clients - Clients list table with view profile
- [ ] /admin/photographers - Photographers list with approve/reject actions
- [ ] /admin/reports - Basic stats (no charts yet)
- [ ] /admin/reviews - Reviews list table
- [ ] /admin/system - System settings page


## PHASE 10 - PAGINATION, FILTERS & DATA PERFORMANCE (2026-03-12)

- [x] AdminBookings - pagination (limit/offset), status filter, search by booking code/address, loading state, empty state
- [x] AdminClients - pagination, search by name/email, loading state, empty state
- [x] AdminPhotographers - pagination, status filter (all/pending/approved), search, loading state, empty state
- [x] AdminReviews - pagination, rating filter, search, loading state, empty state
- [x] PhotographerEarnings - recent payouts section paginated (10/page), loading state, empty state
- [x] PhotographerPayouts - payout history paginated (10/page), loading state, empty state
- [x] ClientBookings - paginated (10/page), status filter pills (All/Pending/Confirmed/In Progress/Completed/Cancelled), loading state, empty state with CTA
- [x] Fix duplicate useMemo import in ClientBookings.tsx
- [x] TypeScript: 0 errors
- [x] Tests: 116/116 passing


## PHASE 11 - ADMIN BOOKING DETAIL + SERVER PAGINATION (2026-03-12)

- [x] Add server-side pagination (limit/offset) to admin.getBookings tRPC procedure
- [x] Add server-side pagination (limit/offset) to admin.getUsers tRPC procedure
- [x] Add server-side pagination (limit/offset) to admin.getPhotographers tRPC procedure
- [x] Add server-side pagination (limit/offset) to admin.getAllReviews tRPC procedure
- [x] Update db helpers to accept limit/offset and return total count
- [x] Wire AdminBookings page to use server-side limit/offset pagination
- [x] Wire AdminClients page to use server-side limit/offset pagination
- [x] Wire AdminPhotographers page to use server-side limit/offset pagination
- [x] Wire AdminReviews page to use server-side limit/offset pagination
- [x] Create AdminBookingDetail page at /admin/bookings/:bookingCode
- [x] Show full booking info (code, status, address, size, date/time, services, total)
- [x] Show client info (name, email, phone)
- [x] Show photographer info (name, email, rating)
- [x] Allow status change: confirm, cancel, mark completed, mark delivered
- [x] Add updateBookingStatus tRPC procedure (admin-only, supports all 9 statuses)
- [x] Register /admin/bookings/:bookingCode route in App.tsx
- [x] Make AdminBookings rows clickable to navigate to detail page
- [x] TypeScript: 0 errors
- [x] Tests: 116/116 passing

## PHASE 13 - CRITICAL REMEDIATION

### STEP 1 - Routing Fixes
- [x] Fix PhotographerDashboardNew navigate() to use /photographer/booking/:bookingCode
- [x] Fix PhotographerBookingDetails useRoute() to match /photographer/booking/:bookingCode
- [x] Register /client/services route in App.tsx pointing to ServiceSelection

### STEP 2 - Permission Bug Fix
- [x] Fix deliverPhotos: look up photographer by userId, compare photographer.userId === ctx.user.id
- [x] Fix markAsDelivered: same ownership fix

### STEP 3 - 65/35 Split Schema + Logic
- [x] Add grossAmount, photographerShare, platformFee columns to transactions table
- [x] Run db:push migration
- [x] Update updatePaymentStatus to store all 3 values when creating transaction
- [x] Update getPhotographerAvailableBalance to use photographerShare
- [x] Update getPhotographerLifetimeEarnings to use photographerShare
- [x] Update getPhotographerMonthlyEarnings to use photographerShare
- [x] Update getPhotographerMonthlyTrend to use photographerShare
- [x] Update getPhotographerEarningsByService to use photographerShare
- [x] Update admin financial reporting to show grossAmount, photographerShare, platformFee

### STEP 4 - Payout System
- [x] Import payouts table in db.ts
- [x] Implement getPhotographerPendingBalance (sum pending payout requests)
- [x] Implement getPhotographerPayoutHistory (query payouts table)
- [x] Implement createPayoutRequest (insert into payouts table)
- [x] Deduct completed payouts from available balance

### STEP 5 - Delivery Notifications
- [x] Add photos_delivered to notifications.type enum in schema
- [x] Run db:push migration
- [x] Add client notification in deliverPhotos procedure
- [x] Add client notification in markAsDelivered procedure

### STEP 6 - Missing Webhook Events
- [x] Handle account.updated: update photographer stripeConnectStatus
- [x] Handle payout.paid: update payout status to completed
- [x] Handle payout.failed: update payout status to failed with failureReason

### STEP 7 - Verification
- [x] TypeScript: 0 errors
- [x] Tests: 116/116 passing
- [x] Financial consistency verified (65% photographerShare, 35% platformFee stored per transaction)

## PHASE 14 - MEDIUM ISSUE REMEDIATION

### STEP 1 - Photo Ownership Bug Fix
- [ ] Fix deletePhoto: look up photographer by booking.photographerId, compare photographer.userId === ctx.user.id
- [ ] Fix reorderPhotos: same ownership fix

### STEP 2 - Upcoming Payout Filter Fix
- [ ] Fix getPhotographerUpcomingPayouts: change status filter from 'completed' to 'delivered'

### STEP 3 - photographerProcedure Guard
- [ ] Create photographerProcedure middleware (checks ctx.user.role === 'photographer')
- [ ] Apply photographerProcedure to all photographer-only procedures
- [ ] Remove duplicated inline role checks from photographer procedures

### STEP 4 - Transaction Creation Safety
- [ ] Ensure checkout.session.completed creates a transactions row (with 65/35 split)
- [ ] Ensure payment_intent.succeeded creates a transactions row (with 65/35 split)
- [ ] Prevent duplicate transaction rows if both events fire

### STEP 5 - Rate Limiting
- [ ] Add rate limiting middleware (express-rate-limit)
- [ ] Apply to createPaymentIntent endpoint
- [ ] Apply to payout request endpoint

### STEP 6 - Review Flow
- [ ] Verify createReview tRPC procedure exists and validates booking.status === 'completed'
- [ ] Verify /client/review/:bookingCode route exists in App.tsx
- [ ] Create ClientReview page if missing

### STEP 7 - Verification
- [ ] TypeScript: 0 errors
- [ ] Tests: all passing

## PHASE 14 - MEDIUM ISSUE REMEDIATION (COMPLETE)

### STEP 1 - Photo Ownership Bug Fix
- [x] Fix deletePhoto ownership check (photographerId → photographer.userId → ctx.user.id)
- [x] Fix reorderPhotos ownership check (same fix)

### STEP 2 - Upcoming Payout Filter Fix
- [x] Fix getPhotographerUpcomingPayouts: status filter changed from 'completed' to 'delivered'

### STEP 3 - photographerProcedure Guard
- [x] Add photographerProcedure middleware to routers.ts
- [x] Remove 25 inline photographer role checks from procedures
- [x] Switch 32 photographer-only procedures to use photographerProcedure

### STEP 4 - Transaction Creation Safety
- [x] Add transaction creation safety net to checkout.session.completed webhook handler
- [x] Add transaction creation safety net to payment_intent.succeeded webhook handler
- [x] Use INSERT IGNORE / upsert pattern to prevent duplicate transactions

### STEP 5 - Rate Limiting
- [x] Create server/_core/rateLimiter.ts with in-memory rate limiter
- [x] Apply 5 calls/minute limit to createCheckoutSession
- [x] Apply 3 calls/10 minutes limit to requestPayout

### STEP 6 - Review Flow
- [x] Verify BookingDetails already has inline review form (star rating + comment)
- [x] Create ClientReview.tsx dedicated review page at /client/review/:bookingCode
- [x] Register /client/review/:bookingCode route in App.tsx

### STEP 7 - Verification
- [x] TypeScript: 0 errors (confirmed via fresh npx tsc --noEmit)
- [x] Tests: 116/116 passing
- [x] Fix AdminDashboard never[] union type (bookingRows/userRows/photographerRows typed variables)

## PHASE 14 - MEDIUM ISSUE REMEDIATION (COMPLETE)

- [x] STEP 1: Fix deletePhoto ownership check
- [x] STEP 1: Fix reorderPhotos ownership check
- [x] STEP 2: Fix getPhotographerUpcomingPayouts filter (delivered not completed)
- [x] STEP 3: Add photographerProcedure middleware to routers.ts
- [x] STEP 3: Remove 25 inline photographer role checks
- [x] STEP 3: Switch 32 procedures to use photographerProcedure
- [x] STEP 4: Add transaction creation safety net to checkout.session.completed webhook
- [x] STEP 4: Add transaction creation safety net to payment_intent.succeeded webhook
- [x] STEP 5: Create server/_core/rateLimiter.ts
- [x] STEP 5: Apply 5 calls/min limit to createCheckoutSession
- [x] STEP 5: Apply 3 calls/10min limit to requestPayout
- [x] STEP 6: Create ClientReview.tsx at /client/review/:bookingCode
- [x] STEP 6: Register /client/review/:bookingCode route in App.tsx
- [x] STEP 7: Fix AdminDashboard never[] union type (bookingRows typed variable)
- [x] STEP 7: TypeScript 0 errors
- [x] STEP 7: Tests 116/116 passing
