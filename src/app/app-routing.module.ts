import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// We import the components directly here for simplicity, although lazy loading is often done with loadChildren.
import { SongListComponent } from './core/components/song-list/song-list.component';
import { PlaylistManagerComponent } from './features/playlists/playlist-manager/playlist-manager.component';
import { ArtistDetailComponent } from './features/artists/artist-detail/artist-detail.component';
import { NowPlayingComponent } from './features/now-playing/now-playing/now-playing.component';

const routes: Routes = [
  { path: '', redirectTo: '/songs', pathMatch: 'full' },
  { path: 'songs', component: SongListComponent },
  { path: 'playlists', component: PlaylistManagerComponent },
  { path: 'artists/:id', component: ArtistDetailComponent },
  { path: 'now-playing', component: NowPlayingComponent },
  // A catchall could be added here
  { path: '**', redirectTo: '/songs' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
