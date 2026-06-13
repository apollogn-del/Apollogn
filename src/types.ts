export interface User {
  id: number;
  email: string;
  name: string;
  photo_url?: string;
  healing_goals?: string;
  role?: 'user' | 'admin';
  is_premium?: boolean;
  reminders_enabled?: boolean;
  reminder_time?: string;
  profile_theme?: string;
}

export interface Prayer {
  id: number;
  user_id: number;
  user_name: string;
  user_photo?: string;
  content: string;
  intercessors_count: number;
  user_interceding?: boolean;
  created_at: string;
}

export interface CommunityPost {
  id: number;
  user_id: number;
  user_name: string;
  content: string;
  likes_count: number;
  user_liked?: boolean;
  created_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  user_name: string;
  content: string;
  created_at: string;
  parent_id?: number | null;
}

export interface ThemedVerse {
  id: number;
  theme: string;
  text: string;
  reference: string;
}

export interface Verse {
  text: string;
  reference: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  content: string;
  verse?: Verse;
  reflection_question?: string;
}

export interface HealingJourney {
  id: string;
  title: string;
  description: string;
  category: 'ansiedade' | 'luto' | 'autoestima' | 'perdao' | 'esperanca' | 'paz';
  icon: string;
  steps: JourneyStep[];
  is_premium?: boolean;
}

export interface AIChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DirectMessage {
  id: number;
  sender_id: number;
  receiver_id: number;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface Conversation {
  id: number;
  name: string;
  photo_url?: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface FavoriteVerse {
  id: number;
  user_id: number;
  text: string;
  reference: string;
  created_at: string;
}

export interface JourneyProgress {
  user_id: number;
  journey_id: string;
  last_step_index: number;
  completed: boolean;
  updated_at: string;
}

export interface Devotional {
  id: string;
  title: string;
  verse: Verse;
  content: string;
  reflection_question: string;
  day: number;
  is_premium?: boolean;
}

export interface UserDevotional {
  user_id: number;
  devotional_id: string;
  reflection_answer?: string;
  completed_at: string;
}

export interface BibleStudyGroup {
  id: string;
  name: string;
  description: string;
  members_count: number;
  image_url: string;
  category: string;
}

export interface BibleStudyLesson {
  id: number;
  group_id: string;
  title: string;
  content: string;
  verse_text?: string;
  verse_reference?: string;
  order_index: number;
  created_at: string;
}

export interface FavoriteDevotional {
  user_id: number;
  devotional_id: string;
  created_at: string;
}

export interface Meditation {
  id: string;
  title: string;
  description: string;
  theme: string;
  audio_url: string;
  duration: string;
  image_url: string;
}

export interface WordOfTheDay {
  title: string;
  content: string;
  verse: Verse;
}

export interface AppNotification {
  id: number;
  user_id: number;
  type: 'comment' | 'reply' | 'system';
  content: string;
  link?: string;
  is_read: boolean;
  created_at: string;
  actor_name?: string;
  actor_photo?: string;
}
