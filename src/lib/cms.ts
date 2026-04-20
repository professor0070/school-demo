/**
 * CMS Schema Definitions for Sanity.io / Contentful Integration
 * These interfaces define the structure for the headles CMS data.
 */

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  category: "Academic" | "Sports" | "Arts" | "Community";
  publishedAt: string;
  excerpt: string;
  mainImage: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: "Open Day" | "Workshop" | "Performance" | "Graduation";
}

export interface AdmissionNotice {
  id: string;
  title: string;
  deadline: string;
  category: "Primary" | "Secondary" | "Scholarship";
  content: string;
  link: string;
}

// Mock Data for demonstration
export const latestNews: NewsItem[] = [
  {
    id: "1",
    title: "Apex Alumnus Wins prestigious Rhodes Scholarship",
    slug: "rhodes-scholarship-win",
    category: "Academic",
    publishedAt: "2024-04-12",
    excerpt: "Celebrating the achievement of Sarah Jenkins, class of 2018...",
    mainImage: "https://images.unsplash.com/photo-1523050335392-9993309a475d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Annual Arts Conservatory performance",
    slug: "arts-conservatory-2024",
    category: "Arts",
    publishedAt: "2024-04-10",
    excerpt: "A night of orchestral magic and contemporary dance...",
    mainImage: "https://images.unsplash.com/photo-1514525253361-bee87184919a?q=80&w=600&auto=format&fit=crop",
  },
];

export const upcomingEvents: SchoolEvent[] = [
  {
    id: "e1",
    title: "Global Leadership Symposium",
    date: "May 15, 2024",
    location: "Heritage Hall",
    description: "Future leaders discuss global challenges with industry titans.",
    type: "Performance",
  },
  {
    id: "e2",
    title: "Summer Open Day",
    date: "June 05, 2024",
    location: "Main Campus",
    description: "Discover our world-class facilities and meet our distinguished faculty.",
    type: "Open Day",
  },
];

export const admissionNotices: AdmissionNotice[] = [
  {
    id: "n1",
    title: "Fall 2024 Admissions Open",
    deadline: "May 30, 2024",
    category: "Secondary",
    content: "Applications for the upcoming academic year are now being accepted for Grades 9-12.",
    link: "/admissions/apply",
  },
];
