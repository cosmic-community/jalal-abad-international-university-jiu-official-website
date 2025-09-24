# Jalal-abad International University (JIU) - Official Website

![University Preview](https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&h=300&fit=crop&auto=format)

A comprehensive university website for Jalal-abad International University (JIU), showcasing diverse academic programs, world-class facilities, and international opportunities. Built with Next.js 15 and powered by Cosmic CMS for dynamic content management.

## Features

- **Program Showcase**: Comprehensive display of academic programs including MBBS, Engineering, Business, and Social Sciences
- **Student Portal**: Dedicated sections for current and prospective students
- **Faculty Profiles**: Detailed faculty information and credentials
- **Admissions Center**: Streamlined application process and requirements
- **Campus Life**: Virtual tours, facilities, and student experiences
- **International Focus**: Resources specifically for international students
- **News & Events**: Dynamic blog system for university updates
- **Multi-language Support**: Accessible content for global audience

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68d3b07ee4b13704227faad8&clone_repository=68d3b1cce4b13704227faadb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> Jalal-abad International University (JIU) is a renowned educational institution in Jalal-Abad, Kyrgyzstan, offering diverse academic programs in medicine, engineering, business, and social sciences. The university is particularly popular for its MBBS program, which attracts students from across the world due to its affordable fees, global recognition, and high-quality education.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling framework
- **Cosmic CMS** - Headless content management
- **React** - Component-based UI library

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Cosmic credentials:
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

4. Run the development server:
   ```bash
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetch Programs
```typescript
import { cosmic } from '@/lib/cosmic'

// Get all academic programs
const programs = await cosmic.objects
  .find({ type: 'programs' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

### Fetch Faculty Members
```typescript
// Get faculty with their departments
const faculty = await cosmic.objects
  .find({ type: 'faculty' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

### Create Application
```typescript
// Submit student application
const application = await cosmic.objects.insertOne({
  type: 'applications',
  title: `Application - ${studentData.name}`,
  metadata: {
    student_name: studentData.name,
    email: studentData.email,
    program: studentData.program,
    status: 'pending'
  }
})
```

## Cosmic CMS Integration

This application uses Cosmic CMS to manage:

- **Programs**: Academic program details and requirements
- **Faculty**: Professor profiles and credentials  
- **News**: University announcements and events
- **Applications**: Student application submissions
- **Pages**: Static content like About, Admissions, etc.
- **Testimonials**: Student success stories
- **Resources**: Academic materials and documentation

## Deployment Options

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify
1. Connect repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `.next`
4. Add environment variables in Netlify dashboard

### Environment Variables for Production
Set these in your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
<!-- README_END -->