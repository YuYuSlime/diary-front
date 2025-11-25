export type GrowthLog = {
  users_monster_id: number;
  activity_genre_id: number;
  experience: number;
};

export type ChatItem = {
  chat_id: number;
  content: string;
  growths: GrowthLog[];
};
