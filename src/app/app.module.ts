import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ArtistFilterPipe } from './shared/pipes/artist-filter.pipe';
import { GenreFilterPipe } from './shared/pipes/genre-filter.pipe';
import { AlbumFilterPipe } from './shared/pipes/album-filter.pipe';
import { HighlightPlayingDirective } from './shared/directives/highlight-playing.directive';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { SongPlayerComponent } from './core/components/song-player/song-player.component';
import { SongListComponent } from './core/components/song-list/song-list.component';
import { PlaylistManagerComponent } from './features/playlists/playlist-manager/playlist-manager.component';
import { ArtistDetailComponent } from './features/artists/artist-detail/artist-detail.component';
import { NowPlayingComponent } from './features/now-playing/now-playing/now-playing.component';
import { DurationPipe } from './shared/pipes/duration.pipe';
import { errorInterceptor } from './core/interceptors/error.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    ArtistFilterPipe,
    GenreFilterPipe,
    AlbumFilterPipe,
    HighlightPlayingDirective,
    NavbarComponent,
    SongPlayerComponent,
    SongListComponent,
    PlaylistManagerComponent,
    ArtistDetailComponent,
    NowPlayingComponent,
    DurationPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSliderModule,
    MatListModule,
    MatCardModule,
    MatSidenavModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatInputModule,
    MatFormFieldModule
  ],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([errorInterceptor]))
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
