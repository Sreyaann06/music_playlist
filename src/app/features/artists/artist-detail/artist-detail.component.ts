import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MusicService } from '../../../core/services/music.service';
import { AudioService } from '../../../core/services/audio.service';
import { Artist, Song } from '../../../core/models/models';

@Component({
  selector: 'app-artist-detail',
  templateUrl: './artist-detail.component.html',
  styleUrl: './artist-detail.component.scss'
})
export class ArtistDetailComponent implements OnInit {
  artist: Artist | null = null;
  songs: Song[] = [];

  constructor(
    private route: ActivatedRoute,
    private musicService: MusicService,
    private audioService: AudioService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const artistId = params.get('id');
      if (artistId) {
        this.musicService.getArtists().subscribe(artists => {
          this.artist = artists.find(a => a.id === artistId) || null;
        });
        
        // Filter songs by artist ID (in the mock db it's just artist string matching the name)
        this.musicService.getSongs().subscribe(songs => {
          if (this.artist) {
             this.songs = songs.filter(s => s.artist === this.artist?.name);
          }
        });
      }
    });
  }

  playSong(song: Song) {
    this.audioService.playStream(song);
  }
}
