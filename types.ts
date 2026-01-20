
export type SubscriptionStatus = 'free' | 'silver' | 'gold' | 'platinum';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  enrolledCourses: string[];
  subscriptionStatus: SubscriptionStatus;
  subscriptionExpiryDate?: string;
}

export interface Course {
  courseId: string;
  title: string;
  description: string;
  thumbnailURL: string;
  isPremium: boolean;
  subjects: string[];
}

export interface CourseVideo {
  videoId: string;
  courseId: string;
  title: string;
  videoUrl: string;
  pdfNoteUrl: string;
  order: number;
}

export interface MockTest {
  testId: string;
  title: string;
  durationMins: number;
  totalMarks: number;
  isPremium: boolean;
}

export interface TestQuestion {
  questionId: string;
  testId: string;
  questionText: string;
  options: string[];
  correctOption: number; // 0-3 index
  solutionText: string;
}

export interface CurrentAffair {
  id: string;
  date: string;
  title: string;
  description: string;
  pdfUrl: string;
  type: 'daily' | 'monthly';
}

export interface TestAttempt {
  testId: string;
  answers: Record<string, number>; // questionId -> selectedOptionIndex
  status: Record<string, 'answered' | 'marked' | 'unvisited'>;
  startTime: number;
  score?: number;
}
