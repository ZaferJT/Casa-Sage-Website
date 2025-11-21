# Formspree Setup Guide

## Quick Setup (5 minutes)

1. **Create a Formspree Account**
   - Go to [https://formspree.io](https://formspree.io)
   - Sign up for a free account (no credit card required)
   - Free tier includes 50 submissions per month

2. **Create a New Form**
   - Click "New Form" in your dashboard
   - Give it a name like "Rental Booking Requests"
   - Copy the form ID (it looks like: `xyz123abc` or `mknopqrs`)

3. **Configure Your Website**
   - Create a file named `.env.local` in the root of your project
   - Add this line (replace with your actual form ID):
     ```
     NEXT_PUBLIC_FORMSPREE_ENDPOINT=xyz123abc
     ```
   - Restart your development server (`npm run dev`)

4. **Test It**
   - Go to your booking page
   - Fill out and submit the form
   - Check your email - you should receive the booking details!

## What Gets Emailed

When someone submits the booking form, you'll receive an email with:
- **Guest Name**
- **Email Address**
- **Phone Number**
- **Check-In Date** (formatted nicely)
- **Check-Out Date** (formatted nicely)
- **Number of Nights**
- **Number of Guests**
- **Estimated Total Price**
- **Special Requests** (if any)

The email subject will be: **"New Booking Request from [Guest Name]"**

## Troubleshooting

**Form not submitting?**
- Make sure you've created the `.env.local` file
- Check that your form ID is correct (no extra spaces)
- Restart your dev server after adding the environment variable
- Check the browser console for any errors

**Not receiving emails?**
- Check your Formspree dashboard to see if submissions are coming through
- Verify your email address in Formspree settings
- Check your spam folder
- Make sure you've confirmed your email address with Formspree

## Alternative: Use Basin or Other Services

If you prefer a different service, you can modify the form submission in `app/book/page.tsx`:

- **Basin**: Similar setup, just change the endpoint URL
- **EmailJS**: Requires a different setup but works similarly
- **Custom Backend**: Replace the fetch call with your own API endpoint

The form data structure is already set up, so you just need to change the endpoint URL and potentially adjust the data format.

