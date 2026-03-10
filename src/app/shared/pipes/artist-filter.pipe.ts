import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'artistFilter'
})
export class ArtistFilterPipe implements PipeTransform {

  transform(items: any[], artistName: string): any[] {
    if (!items || !artistName) {
      return items;
    }
    return items.filter(item => item.artist && item.artist.toLowerCase().includes(artistName.toLowerCase()));
  }

}
