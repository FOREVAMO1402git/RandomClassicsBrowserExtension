export type Track = {
  id: string;
  title: string;
  genre: string;
  composer: {
    id: string;
    name: string;
    complete_name: string;
    epoch: string;
  };
};

export type TrackList = Track[]


