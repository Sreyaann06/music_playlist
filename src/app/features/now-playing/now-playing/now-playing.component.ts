import { Component, OnInit } from '@angular/core';
import { AudioService } from '../../../core/services/audio.service';
import { Song } from '../../../core/models/models';

@Component({
  selector: 'app-now-playing',
  templateUrl: './now-playing.component.html',
  styleUrl: './now-playing.component.scss'
})
export class NowPlayingComponent implements OnInit {
  currentSong: Song | null = null;
  
  constructor(private audioService: AudioService) {}

  ngOnInit() {
    this.audioService.getCurrentSong().subscribe(song => {
       this.currentSong = song;
    });
  }
}
