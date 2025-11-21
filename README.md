# Short-Term Rental Website

A beautiful, modern website for your short-term rental property with direct booking functionality and comprehensive check-in guides.

## Features

- 🏠 **Beautiful Homepage** - Showcase your property with a modern, responsive design
- 📅 **Direct Booking** - Calendar-based booking system with date selection
- 📋 **Check-In Guides** - Comprehensive check-in instructions and local area information
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Built with Tailwind CSS for a beautiful, professional look

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Formspree (for booking form submissions):
   - Go to [https://formspree.io](https://formspree.io) and create a free account
   - Create a new form
   - Copy your form ID (it will look like `xyz123abc`)
   - Create a `.env.local` file in the root directory:
     ```bash
     NEXT_PUBLIC_FORMSPREE_ENDPOINT=your_formspree_form_id_here
     ```
   - Replace `your_formspree_form_id_here` with your actual form ID

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Property Information

1. **Homepage** - Edit `app/page.tsx` to update:
   - Property name and description
   - Features and amenities
   - Property images (replace placeholder gradients with actual images)

2. **Booking Page** - Edit `app/book/page.tsx` to:
   - Adjust pricing calculation (currently $150/night)
   - Modify form fields
   - The form is already connected to Formspree - just set up your form ID in `.env.local`

3. **Check-In Guide** - Edit `app/check-in/page.tsx` to:
   - Update check-in/check-out times
   - Add your specific access instructions
   - Update WiFi passwords and local information
   - Add emergency contact numbers

4. **Navigation** - Edit `components/Navigation.tsx` to:
   - Change the site name/branding
   - Add or remove navigation items

### Adding Images

Replace the placeholder gradient backgrounds with actual property images:

1. Add images to the `public` folder
2. Update the Image components in `app/page.tsx` with your image paths

### Form Submissions (Formspree)

The booking form is connected to Formspree and will send you an email with all booking details when submitted. 

**Setup Instructions:**
1. Sign up for a free account at [https://formspree.io](https://formspree.io)
2. Create a new form
3. Copy your form ID from the form settings
4. Add it to your `.env.local` file as `NEXT_PUBLIC_FORMSPREE_ENDPOINT`

**What gets emailed:**
- Guest name, email, and phone
- Check-in and check-out dates
- Number of nights and guests
- Estimated total price
- Special requests (if any)

The email subject will be: "New Booking Request from [Guest Name]"

## Project Structure

```
rental-website/
├── app/
│   ├── book/          # Booking page
│   ├── check-in/      # Check-in guide page
│   ├── layout.tsx     # Root layout with navigation
│   ├── page.tsx       # Homepage
│   └── globals.css    # Global styles
├── components/
│   └── Navigation.tsx # Navigation component
└── public/            # Static assets
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React DatePicker** - Date selection component

## Next Steps

- [x] Connect booking form to email service (Formspree)
- [ ] Add actual property images
- [ ] Add payment processing integration
- [ ] Set up analytics tracking
- [ ] Add SEO optimization
- [ ] Create admin dashboard for managing bookings
- [ ] Add availability calendar integration

## Support

For questions or issues, please contact your development team.
