import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Song } from '../models/models';

export interface AudioState {
  playing: boolean;
  readableCurrentTime: string;
  readableDuration: string;
  duration: number | undefined;
  currentTime: number | undefined;
  canplay: boolean;
  error: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private audioObj = new Audio();
  private state: AudioState = {
    playing: false,
    readableCurrentTime: '0:00',
    readableDuration: '0:00',
    duration: undefined,
    currentTime: undefined,
    canplay: false,
    error: false
  };

  private stateChange: BehaviorSubject<AudioState> = new BehaviorSubject(this.state);
  private currentSong: BehaviorSubject<Song | null> = new BehaviorSubject<Song | null>(null);

  constructor() {
    this.audioEvents.forEach(event => {
      this.audioObj.addEventListener(event, this.updateStateEvents);
    });
  }

  private audioEvents = [
    'ended', 'error', 'play', 'playing', 'pause', 'timeupdate', 'canplay', 'loadedmetadata', 'loadstart'
  ];

  private updateStateEvents = (event: Event): void => {
    switch (event.type) {
      case 'canplay':
        this.state.duration = this.audioObj.duration;
        this.state.readableDuration = this.formatTime(this.state.duration);
        this.state.canplay = true;
        break;
      case 'playing':
        this.state.playing = true;
        break;
      case 'pause':
        this.state.playing = false;
        break;
      case 'timeupdate':
        this.state.currentTime = this.audioObj.currentTime;
        this.state.readableCurrentTime = this.formatTime(this.state.currentTime);
        break;
      case 'error':
        this.state.error = true;
        break;
    }
    this.stateChange.next(this.state);
  };

  public playStream(song: Song) {
    if (this.currentSong.getValue()?.id !== song.id) {
       this.audioObj.src = song.audioUrl;
       this.audioObj.load();
       this.currentSong.next(song);
    }
    this.audioObj.play();
  }

  public play() {
    this.audioObj.play();
  }

  public pause() {
    this.audioObj.pause();
  }

  public stop() {
    this.currentSong.next(null);
    this.pause();
    this.audioObj.currentTime = 0;
  }

  public seekTo(seconds: number) {
    this.audioObj.currentTime = seconds;
  }

  public setVolume(volume: number) {
    this.audioObj.volume = volume;
  }

  public getState(): Observable<AudioState> {
    return this.stateChange.asObservable();
  }

  public getCurrentSong(): Observable<Song | null> {
    return this.currentSong.asObservable();
  }

  private formatTime(time: number, format: string = 'HH:mm:ss') {
    const moment = Math.floor(time);
    const minutes = Math.floor(moment / 60);
    const seconds = moment - minutes * 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
}
