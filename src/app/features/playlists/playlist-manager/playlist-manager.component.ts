import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { Playlist, Song } from '../../../core/models/models';
import { MusicService } from '../../../core/services/music.service';

@Component({
  selector: 'app-playlist-manager',
  templateUrl: './playlist-manager.component.html',
  styleUrl: './playlist-manager.component.scss'
})
export class PlaylistManagerComponent implements OnInit {
  playlists: Playlist[] = [];
  playlistForm: FormGroup;
  isAdding = false;
  editingPlaylist: Playlist | null = null;
  favorites: Song[] = [];

  constructor(
    private userService: UserService,
    private musicService: MusicService,
    private fb: FormBuilder
  ) {
    this.playlistForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.loadFavorites();
    this.musicService.getPlaylists().subscribe(playlists => {
      this.playlists = playlists;
    });
  }
  
  loadFavorites() {
    this.userService.getFavorites().subscribe(favs => {
       this.favorites = favs;
    });
  }

  showAddForm() {
    this.isAdding = true;
    this.editingPlaylist = null;
    this.playlistForm.reset();
  }

  cancelEdit() {
    this.isAdding = false;
    this.editingPlaylist = null;
    this.playlistForm.reset();
  }

  editPlaylist(playlist: Playlist) {
    this.isAdding = false;
    this.editingPlaylist = playlist;
    this.playlistForm.patchValue({
      name: playlist.name,
      description: playlist.description
    });
  }

  savePlaylist() {
    if (this.playlistForm.valid) {
      if (this.isAdding) {
        const newPlaylist: Playlist = {
          id: Math.random().toString(36).substring(2, 9), // dummy id
          name: this.playlistForm.value.name,
          description: this.playlistForm.value.description,
          songs: []
        };
        this.userService.createPlaylist(newPlaylist).subscribe(res => {
          this.playlists.push(res);
          this.cancelEdit();
        });
      } else if (this.editingPlaylist) {
         const updatedPlaylist = {
           ...this.editingPlaylist,
           name: this.playlistForm.value.name,
           description: this.playlistForm.value.description
         };
         this.userService.updatePlaylist(updatedPlaylist).subscribe(res => {
           const idx = this.playlists.findIndex(p => p.id === res.id);
           if (idx > -1) {
             this.playlists[idx] = res;
           }
           this.cancelEdit();
         });
      }
    }
  }

  deletePlaylist(id: string) {
     if (confirm('Are you sure you want to delete this playlist?')) {
       this.userService.deletePlaylist(id).subscribe(() => {
          this.playlists = this.playlists.filter(p => p.id !== id);
       });
     }
  }
}
