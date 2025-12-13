export type Activity = {
  activity_genre_id: number;
  activity_name: string | null;
  experience: number;
};

export type SpecieData = {
  image_url: string;
  max_experience: number;
};

export type CurrentMonsterResponse = {
  nickname: string;
  current_experience: number;
  activities: Activity[];
  specie_data: SpecieData;
  evolvable: boolean;
};

export type EvolveResult = {
  default_name: string;
  description: string;
  image_url: string;
};
