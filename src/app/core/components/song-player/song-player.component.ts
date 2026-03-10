import { Component, OnDestroy } from '@angular/core';
import { AudioService, AudioState } from '../../services/audio.service';
import { Song } from '../../models/models';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-song-player',
  templateUrl: './song-player.component.html',
  styleUrl: './song-player.component.scss',
  standalone: false
})
export class SongPlayerComponent implements OnDestroy {
  audioState: AudioState | undefined;
  currentSong: Song | null = null;

  private stateSub: Subscription;
  private songSub: Subscription;

  constructor(public audioService: AudioService) {
    this.stateSub = this.audioService.getState().subscribe((state: AudioState) => {
      this.audioState = state;
    });

    this.songSub = this.audioService.getCurrentSong().subscribe((song: Song | null) => {
      this.currentSong = song;
    });
  }

  play() {
    this.audioService.play();
  }

  pause() {
    this.audioService.pause();
  }

  onSliderChange(event: any) {
    if (event.target && event.target.value) {
      this.audioService.seekTo(event.target.value);
    }
  }

  onVolumeChange(event: any) {
     if (event.target && event.target.value !== undefined) {
         this.audioService.setVolume(event.target.value / 100);
     }
  }

  ngOnDestroy() {
    this.stateSub.unsubscribe();
    this.songSub.unsubscribe();
  }
}
