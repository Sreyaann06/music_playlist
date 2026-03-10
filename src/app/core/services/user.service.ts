import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Playlist, Song } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000';
  private favoritesSubject: BehaviorSubject<Song[]> = new BehaviorSubject<Song[]>([]);

  constructor(private http: HttpClient) { }

  getFavorites(): Observable<Song[]> {
    return this.favoritesSubject.asObservable();
  }

  addFavorite(song: Song) {
    const currentFavs = this.favoritesSubject.getValue();
    if (!currentFavs.find(s => s.id === song.id)) {
      this.favoritesSubject.next([...currentFavs, song]);
    }
  }

  removeFavorite(songId: string) {
    const currentFavs = this.favoritesSubject.getValue();
    this.favoritesSubject.next(currentFavs.filter(s => s.id !== songId));
  }

  createPlaylist(playlist: Playlist): Observable<Playlist> {
    return this.http.post<Playlist>(`${this.apiUrl}/playlists`, playlist);
  }

  updatePlaylist(playlist: Playlist): Observable<Playlist> {
    return this.http.put<Playlist>(`${this.apiUrl}/playlists/${playlist.id}`, playlist);
  }

  deletePlaylist(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/playlists/${id}`);
  }
}
