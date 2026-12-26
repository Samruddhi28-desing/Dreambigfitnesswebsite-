import {ChangeDetectionStrategy, Component, computed, effect, input, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryItem,
  VIDEO_GALLERY_ITEMS,
  VideoGalleryItem,
} from '../../data/fitness.data';

@Component({
  selector: 'app-gallery-section',
  imports: [MatIconModule],
  templateUrl: './gallery-section.html',
  styleUrl: './gallery-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GallerySectionComponent {
  readonly section = input<'all' | 'photos' | 'videos'>('all');
  readonly externalCategoryRequest = input<{category: string; seq: number} | null>(null);

  readonly categories = GALLERY_CATEGORIES;
  readonly items = GALLERY_ITEMS;
  readonly videos = VIDEO_GALLERY_ITEMS;

  readonly selectedCategory = signal<string>('All');
  readonly lightboxItem = signal<GalleryItem | null>(null);
  readonly activeVideoModal = signal<VideoGalleryItem | null>(null);

  readonly activeCategory = computed(() => this.selectedCategory());

  constructor() {
    effect(() => {
      const req = this.externalCategoryRequest();
      if (req?.category) {
        this.selectedCategory.set(req.category);
      }
    });
  }

  readonly filteredItems = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return this.items;
    }
    return this.items.filter((item) => item.category === cat);
  });

  selectCategory(cat: string): void {
    this.selectedCategory.set(cat);
  }

  openLightbox(item: GalleryItem): void {
    if (!item.isPlaceholder && item.image) {
      this.lightboxItem.set(item);
    }
  }

  closeLightbox(): void {
    this.lightboxItem.set(null);
  }

  navigateLightbox(direction: -1 | 1): void {
    const current = this.lightboxItem();
    if (!current) {
      return;
    }
    const photoItems = this.filteredItems().filter((i) => !i.isPlaceholder && Boolean(i.image));
    if (photoItems.length <= 1) {
      return;
    }
    const idx = photoItems.findIndex((i) => i.id === current.id);
    const nextIdx = (idx + direction + photoItems.length) % photoItems.length;
    this.lightboxItem.set(photoItems[nextIdx] ?? null);
  }

  openVideoModal(vid: VideoGalleryItem): void {
    this.activeVideoModal.set(vid);
  }

  closeVideoModal(): void {
    this.activeVideoModal.set(null);
  }
}
