import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {FITNESS_SERVICES, ServiceItem} from '../../data/fitness.data';

type ServiceCategoryFilter = 'All' | ServiceItem['category'];

@Component({
  selector: 'app-services-section',
  imports: [MatIconModule],
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesSectionComponent {
  readonly enquireService = output<{plan: string; serviceName: string}>();

  readonly categories: ServiceCategoryFilter[] = [
    'All',
    'Training',
    'Group & Mind-Body',
    'Diet & Diagnostics',
    'Recovery & Lounge',
  ];

  readonly activeCategory = signal<ServiceCategoryFilter>('All');
  readonly services = FITNESS_SERVICES;

  readonly filteredServices = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return this.services;
    }
    return this.services.filter((s) => s.category === cat);
  });

  setCategory(cat: ServiceCategoryFilter): void {
    this.activeCategory.set(cat);
  }
}
