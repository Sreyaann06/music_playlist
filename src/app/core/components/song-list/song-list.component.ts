import { Component, OnInit } from '@angular/core';
import { MusicService } from '../../services/music.service';
import { AudioService } from '../../services/audio.service';
import { Song, Playlist } from '../../models/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-song-list',
  templateUrl: './song-list.component.html',
  styleUrl: './song-list.component.scss'
})
export class SongListComponent implements OnInit {
  songs: Song[] = [];
  displayedColumns: string[] = ['play', 'title', 'artist', 'album', 'genre', 'duration', 'actions'];
  
  // Since we don't have a real auth service let's just pretend to be user 1
  userId = 1;

  constructor(
    private musicService: MusicService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.musicService.getSongs().subscribe((data) => {
      this.songs = data;
    });
  }

  playSong(song: Song) {
    this.audioService.playStream(song);
  }

  addToFavorites(song: Song) {
     // Wait for UserService to be completely implemented to do this
     console.log('add to favorites', song);
  }
}
