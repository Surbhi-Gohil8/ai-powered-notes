export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Note {
  _id: string;
  userId: string;
  title: string;
  content: string;
  tags: string[];
  category: string;
  archived: boolean;
  isPublic: boolean;
  publicSlug?: string;
  summary?: string;
  actionItems?: string[];
  suggestedTitle?: string;
  aiUsageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AISummaryResponse {
  summary: string;
  action_items: string[];
  suggested_title: string;
}

export interface DashboardStats {
  totalNotes: number;
  aiUsageTotal: number;
  weeklyActivity: { day: string; count: number }[];
  topTags: { tag: string; count: number }[];
  recentNotes: Note[];
}

export interface AuthResponse {
  user: User;
  message: string;
}
