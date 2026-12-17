import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  FACILITIES_LIST,
  FacilityItem,
  UPCOMING_FACILITIES,
} from '../../data/fitness.data';

type FacilityCategoryFilter = 'All' | FacilityItem['category'];

@Component({
  selector: 'app-facilities-section',
  imports: [MatIconModule],
  templateUrl: './facilities-section.html',
  styleUrl: './facilities-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FacilitiesSectionComponent {
  readonly categories: FacilityCategoryFilter[] = [
    'All',
    'Workout Floor',
    'Comfort & Nutrition',
    'Safety & Operations',
    'Community',
  ];
  readonly activeCategory = signal<FacilityCategoryFilter>('All');
  readonly facilities = FACILITIES_LIST;
  readonly upcomingFacilities = UPCOMING_FACILITIES;

  readonly featuredFacilityPhotos = [
    {
      title: 'Imported Realleader USA Equipment',
      subtitle: '50+ commercial machines · Air-conditioned floor',
      image: '/assets/aistudio/machine_1_0b13902b.PNG',
      alt: 'Imported Realleader USA strength equipment',
      rotateClass: '',
    },
    {
      title: 'Dedicated CrossFit & Functional Turf',
      subtitle: '10,000 sq. ft. conditioning zone',
      image: '/assets/aistudio/for_yoga_2_f724acbe.PNG',
      alt: 'Group Yoga, Pranayama, and CrossFit conditioning session',
      rotateClass: '',
    },
    {
      title: 'Dedicated Cardio Deck',
      subtitle: 'Viva Fitness T2200 treadmills & spin bikes',
      image: '/assets/aistudio/workout_ffcc0873.PNG',
      alt: 'Dedicated cardio section with treadmills',
      rotateClass: '',
    },
    {
      title: 'BCA Machine & Protein Section',
      subtitle: 'In-house Body Composition Analysis & supplements',
      image: '/assets/aistudio/IMG_1092_648481ff.PNG',
      alt: 'BCA body composition machine and dedicated protein section',
      rotateClass: '',
    },
    {
      title: 'Personal Lockers & Changing Area',
      subtitle: 'Separate Ladies & Gents changing rooms',
      image: '/assets/aistudio/gym_2_dcd12681.PNG',
      alt: '48 numbered personal lockers in changing room',
      rotateClass: 'scale-150',
    },
    {
      title: 'Free Coffee & Filtered Water',
      subtitle: 'Complimentary beverage & hot/cold water station',
      image: '/assets/aistudio/interior_4_d81444a6.PNG',
      alt: 'Free coffee machine and hot/cold filtered drinking water dispenser',
      rotateClass: '-rotate-90 scale-125',
    },
  ];

  readonly filteredFacilities = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return this.facilities;
    }
    return this.facilities.filter((item) => item.category === cat);
  });

  setCategory(cat: FacilityCategoryFilter): void {
    this.activeCategory.set(cat);
  }
}
