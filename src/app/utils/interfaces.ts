export interface singleEpisode {
  episodeNr: number;
  title: string;
  description: string;
  year: number;
  date: Date;
  imageUrl: string;
  url: string;
  author: string;
  duration: string;
}

export interface Chapter {
  timeInSeconds: number;
  timestamp: string;
  title: string;
}
