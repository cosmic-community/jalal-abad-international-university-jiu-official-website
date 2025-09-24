import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all programs
export async function getPrograms() {
  try {
    const response = await cosmic.objects
      .find({ type: 'programs' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects.sort((a, b) => {
      const orderA = a.metadata?.order || 999;
      const orderB = b.metadata?.order || 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch programs');
  }
}

// Fetch single program by slug
export async function getProgram(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'programs', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch program');
  }
}

// Fetch faculty members
export async function getFaculty() {
  try {
    const response = await cosmic.objects
      .find({ type: 'faculty' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects.sort((a, b) => {
      const positionA = a.metadata?.position || '';
      const positionB = b.metadata?.position || '';
      return positionA.localeCompare(positionB);
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch faculty');
  }
}

// Fetch news posts
export async function getNews() {
  try {
    const response = await cosmic.objects
      .find({ type: 'news', 'metadata.status': 'published' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects.sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || a.created_at).getTime();
      const dateB = new Date(b.metadata?.published_date || b.created_at).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch news');
  }
}

// Fetch single news post by slug
export async function getNewsPost(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'news', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch news post');
  }
}

// Fetch testimonials
export async function getTestimonials() {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials', 'metadata.status': 'published' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects.sort((a, b) => {
      const ratingA = a.metadata?.rating || 0;
      const ratingB = b.metadata?.rating || 0;
      return ratingB - ratingA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch testimonials');
  }
}

// Fetch page by slug
export async function getPage(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch page');
  }
}

// Submit application
export async function submitApplication(formData: any) {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'applications',
      title: `Application - ${formData.student_name}`,
      metadata: {
        student_name: formData.student_name,
        email: formData.email,
        phone: formData.phone || '',
        nationality: formData.nationality || '',
        program: formData.program,
        preferred_start_date: formData.preferred_start_date || '',
        academic_background: formData.academic_background || '',
        status: 'pending',
        application_date: new Date().toISOString(),
        notes: ''
      }
    });
    
    return response.object;
  } catch (error) {
    console.error('Error submitting application:', error);
    throw new Error('Failed to submit application');
  }
}