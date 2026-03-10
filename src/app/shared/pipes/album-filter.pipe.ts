import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'albumFilter'
})
export class AlbumFilterPipe implements PipeTransform {

  transform(items: any[], album: string): any[] {
    if (!items || !album) {
      return items;
    }
    return items.filter(item => item.album && item.album.toLowerCase().includes(album.toLowerCase()));
  }

}
