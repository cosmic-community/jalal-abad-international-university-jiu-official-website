// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Academic Program interface
export interface Program extends CosmicObject {
  type: 'programs';
  metadata: {
    description?: string;
    duration?: string;
    degree_type?: 'undergraduate' | 'graduate' | 'doctoral';
    department?: Department;
    requirements?: string;
    curriculum?: string;
    fees?: {
      domestic?: number;
      international?: number;
      currency?: string;
    };
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    status?: 'active' | 'inactive';
    accreditation?: string;
  };
}

// Faculty Member interface
export interface Faculty extends CosmicObject {
  type: 'faculty';
  metadata: {
    position?: string;
    department?: Department;
    qualifications?: string;
    specialization?: string;
    experience?: string;
    email?: string;
    phone?: string;
    bio?: string;
    profile_image?: {
      url: string;
      imgix_url: string;
    };
    research_interests?: string;
    publications?: string;
  };
}

// Department interface
export interface Department extends CosmicObject {
  type: 'departments';
  metadata: {
    description?: string;
    head_of_department?: Faculty;
    faculty_count?: number;
    student_count?: number;
    programs?: Program[];
    facilities?: string;
    contact_email?: string;
  };
}

// Student Application interface
export interface Application extends CosmicObject {
  type: 'applications';
  metadata: {
    student_name: string;
    email: string;
    phone?: string;
    nationality?: string;
    program: Program;
    preferred_start_date?: string;
    academic_background?: string;
    documents?: {
      transcript?: {
        url: string;
        imgix_url: string;
      };
      passport?: {
        url: string;
        imgix_url: string;
      };
      recommendation_letters?: {
        url: string;
        imgix_url: string;
      };
    };
    status: 'pending' | 'under_review' | 'accepted' | 'rejected' | 'waitlisted';
    application_date: string;
    notes?: string;
  };
}

// News/Blog Post interface
export interface NewsPost extends CosmicObject {
  type: 'news';
  metadata: {
    content: string;
    author?: Faculty;
    category?: 'university' | 'academic' | 'student_life' | 'research' | 'events';
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    status: 'published' | 'draft';
    published_date: string;
    summary?: string;
    tags?: string[];
  };
}

// Testimonial interface
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    student_name: string;
    program?: Program;
    graduation_year?: string;
    nationality?: string;
    current_position?: string;
    rating?: number;
    testimonial_text: string;
    student_photo?: {
      url: string;
      imgix_url: string;
    };
    status: 'published' | 'draft';
  };
}

// Static Page interface
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    content: string;
    page_type?: 'about' | 'admissions' | 'campus' | 'contact' | 'resources';
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    meta_title?: string;
    meta_description?: string;
    status: 'published' | 'draft';
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards for runtime validation
export function isProgram(obj: CosmicObject): obj is Program {
  return obj.type === 'programs';
}

export function isFaculty(obj: CosmicObject): obj is Faculty {
  return obj.type === 'faculty';
}

export function isNewsPost(obj: CosmicObject): obj is NewsPost {
  return obj.type === 'news';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}

// Utility types
export type CreateApplicationData = Omit<Application, 'id' | 'created_at' | 'modified_at'>;
export type UpdateApplicationData = Partial<Application['metadata']>;

// Form data types
export interface ApplicationFormData {
  student_name: string;
  email: string;
  phone?: string;
  nationality?: string;
  program: string;
  preferred_start_date?: string;
  academic_background?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}