import { Component, ElementRef, effect, inject, signal, viewChildren } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { CAROUSEL_CONFIG } from './media-carousel.config';
import { MEDIA_ITEMS, MediaItem } from './media-items';
import { MediaLightbox } from './media-lightbox/media-lightbox';

@Component({
  selector: 'app-media-carousel',
  imports: [MediaLightbox],
  templateUrl: './media-carousel.html',
  styleUrl: './media-carousel.css',
})
export class MediaCarousel {
  private readonly intro = inject(IntroSequence);

  protected readonly items = MEDIA_ITEMS;
  protected readonly transitionMs = CAROUSEL_CONFIG.transitionDurationMs;

  protected readonly currentIndex = signal(0);
  protected readonly previousIndex = signal(0);
  protected readonly lightboxItem = signal<MediaItem | null>(null);

  /** Avanzamento automatico fermato dal primo click sulla slide */
  private readonly isPaused = signal(false);
  private readonly videos = viewChildren<ElementRef<HTMLVideoElement>>('video');
  private swipeStartX: number | null = null;

  constructor() {
    effect(() => this.syncVideos());

    // Avanzamento automatico: il timer riparte a ogni cambio di slide
    effect((onCleanup) => {
      this.currentIndex();
      const canAutoplay =
        this.items.length > 1 &&
        !this.isPaused() &&
        !this.lightboxItem() &&
        !this.intro.isActive();
      if (!canAutoplay) {
        return;
      }
      const timer = setTimeout(() => this.move(1), CAROUSEL_CONFIG.autoplayIntervalMs);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected showNext(): void {
    this.isPaused.set(false);
    this.move(1);
  }

  protected showPrevious(): void {
    this.isPaused.set(false);
    this.move(-1);
  }

  protected goTo(index: number): void {
    this.isPaused.set(false);
    this.setIndex(index);
  }

  /** Primo click: ferma lo scorrimento; secondo click: apre l'overlay */
  protected onSlideClick(index: number): void {
    if (index !== this.currentIndex()) {
      return;
    }
    if (!this.isPaused()) {
      this.isPaused.set(true);
      return;
    }
    this.lightboxItem.set(this.items[index]);
  }

  protected closeLightbox(): void {
    this.lightboxItem.set(null);
    this.isPaused.set(false);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'touch') {
      this.swipeStartX = event.clientX;
    }
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.swipeStartX === null) {
      return;
    }
    const deltaX = event.clientX - this.swipeStartX;
    this.swipeStartX = null;
    if (Math.abs(deltaX) < CAROUSEL_CONFIG.swipeThresholdPx) {
      return;
    }
    if (deltaX < 0) {
      this.showNext();
    } else {
      this.showPrevious();
    }
  }

  protected onPointerCancel(): void {
    this.swipeStartX = null;
  }

  protected slideTransform(index: number): string {
    return `translateX(${this.offsetFor(index, this.currentIndex()) * 100}%)`;
  }

  /** Scorrono solo le slide vicine alla vista che si spostano di una posizione; le altre si riposizionano senza transizione */
  protected isAnimated(index: number): boolean {
    const current = this.offsetFor(index, this.currentIndex());
    const previous = this.offsetFor(index, this.previousIndex());

    return Math.abs(current) <= 1 && Math.abs(previous) <= 1 && Math.abs(current - previous) <= 1;
  }

  protected isHidden(index: number): boolean {
    return Math.abs(this.offsetFor(index, this.currentIndex())) > 1;
  }

  private move(step: number): void {
    const total = this.items.length;
    this.setIndex((this.currentIndex() + step + total) % total);
  }

  private setIndex(index: number): void {
    this.previousIndex.set(this.currentIndex());
    this.currentIndex.set(index);
  }

  /** Posizione circolare della slide rispetto a quella corrente (0 = corrente, 1 = successiva) */
  private offsetFor(index: number, current: number): number {
    const total = this.items.length;
    const half = Math.floor(total / 2);
    return ((((index - current + half) % total) + total) % total) - half;
  }

  /** Riproduce solo il video della slide corrente, in muto; gli altri si fermano */
  private syncVideos(): void {
    const activeIndex = this.currentIndex();
    const canPlay = !this.intro.isActive() && !this.lightboxItem();

    for (const videoRef of this.videos()) {
      const video = videoRef.nativeElement;
      const isActive = Number(video.dataset['index']) === activeIndex;

      if (isActive && canPlay) {
        video.muted = true;
        video.play().catch(() => undefined);
      } else {
        video.pause();
        if (!isActive) {
          video.currentTime = 0;
        }
      }
    }
  }
}