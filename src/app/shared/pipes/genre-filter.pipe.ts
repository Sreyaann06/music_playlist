import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFilter'
})
export class GenreFilterPipe implements PipeTransform {

  transform(items: any[], genre: string): any[] {
    if (!items || !genre) {
      return items;
    }
    return items.filter(item => item.genre && item.genre.toLowerCase() === genre.toLowerCase());
  }

}
