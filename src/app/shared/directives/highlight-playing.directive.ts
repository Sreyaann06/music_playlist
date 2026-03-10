import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightPlaying]'
})
export class HighlightPlayingDirective implements OnChanges {
  @Input('appHighlightPlaying') isPlaying: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnChanges() {
    if (this.isPlaying) {
      this.renderer.addClass(this.el.nativeElement, 'playing-highlight');
      this.renderer.setStyle(this.el.nativeElement, 'background-color', 'rgba(0, 150, 136, 0.1)'); // subtle material teal
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #009688');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'playing-highlight');
      this.renderer.removeStyle(this.el.nativeElement, 'background-color');
      this.renderer.removeStyle(this.el.nativeElement, 'border-left');
    }
  }
}
