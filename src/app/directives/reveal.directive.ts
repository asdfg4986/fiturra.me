import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly revealDelay = input<number>(0);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal');
    node.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible');
      return;
    }

    // Tall cards (e.g. featured project) use a lower threshold so they always trigger cleanly
    const isTall = node.offsetHeight > window.innerHeight * 0.55;
    const threshold = isTall ? 0.06 : 0.15;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
          } else {
            node.classList.remove('is-visible');
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
