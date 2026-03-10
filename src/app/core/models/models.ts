export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number; // in seconds
  audioUrl: string;
  coverImage: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  releaseYear: number;
  coverImage: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  songs: Song[];
}
