import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  FACILITIES_LIST,
  FacilityItem,
  UPCOMING_FACILITIES,
  UpcomingFacility,
} from '../../data/fitness.data';

export type FacilityCategoryFilter = 'All' | FacilityItem['category'];

export interface FacilityActionRequest {
  type: 'scroll' | 'gallery' | 'trial' | 'enquiry';
  targetId?: string;
  galleryCategory?: string;
  enquiryPlan?: string;
  source?: string;
}

interface FeaturedFacilityPhoto {
  id: string;
  category: FacilityItem['category'];
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  rotateClass: string;
  icon: string;
  showInAll: boolean;
  action: FacilityActionRequest;
  actionLabel: string;
  actionIcon: string;
}

interface CategoryMeta {
  title: string;
  subtitle: string;
  icon: string;
}

export interface FacilityModalDetail {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  icon: string;
  statusBadge?: string;
  image?: string;
  alt?: string;
  rotateClass?: string;
  action?: FacilityActionRequest;
  actionLabel?: string;
  actionIcon?: string;
  enquirySource: string;
}

const CATEGORY_META_MAP: Record<FacilityCategoryFilter, CategoryMeta> = {
  All: {
    title: 'All Facilities & Amenities',
    subtitle: 'Browse all 31 active gym amenities, safety standards, and photo highlights across every zone.',
    icon: 'grid_view',
  },
  'Workout Floor': {
    title: 'Workout Floor',
    subtitle: 'Imported Realleader USA machines, dedicated cardio deck, CrossFit zone, and certified coaching.',
    icon: 'fitness_center',
  },
  'Comfort & Nutrition': {
    title: 'Comfort & Nutrition',
    subtitle: 'Air-conditioned floor, lockers, separate changing rooms, steam room, coffee station, and protein section.',
    icon: 'spa',
  },
  'Safety & Operations': {
    title: 'Safety & Operations',
    subtitle: 'Biometric access, CCTV monitoring, fire safety, first aid, housekeeping, maintenance, and spacious parking.',
    icon: 'verified_user',
  },
  Community: {
    title: 'Community',
    subtitle: 'Flexible batch timings, regular progress assessments, quarterly fitness events, and a 2-day free trial.',
    icon: 'groups',
  },
};

const FACILITY_DETAIL_OVERRIDES: Record<
  number,
  {
    description: string;
    image?: string;
    alt?: string;
    rotateClass?: string;
    action?: FacilityActionRequest;
    actionLabel?: string;
    actionIcon?: string;
  }
> = {
  1: {
    description:
      'Fully air-conditioned workout environment designed for comfortable training across morning and evening batches.',
    action: {type: 'gallery', galleryCategory: 'Gym Interior'},
    actionLabel: 'View Gym Interior',
    actionIcon: 'photo_library',
  },
  2: {
    description:
      'Over 50 commercial strength and conditioning machines covering full-body resistance training for beginners and athletes.',
    action: {type: 'gallery', galleryCategory: 'Imported Equipment'},
    actionLabel: 'View Equipment Photos',
    actionIcon: 'photo_library',
  },
  3: {
    description:
      'Imported Realleader USA biomechanics-engineered machines maintained regularly for smooth, safe lifting.',
    action: {type: 'gallery', galleryCategory: 'Imported Equipment'},
    actionLabel: 'View Equipment Photos',
    actionIcon: 'photo_library',
  },
  4: {
    description:
      'Dedicated conditioning zone for CrossFit drills, functional movement, and group training sessions.',
    action: {type: 'gallery', galleryCategory: 'CrossFit Area'},
    actionLabel: 'View CrossFit Photos',
    actionIcon: 'photo_library',
  },
  5: {
    description:
      'Dedicated cardio section featuring Viva Fitness T2200 treadmills, ellipticals, and spin bikes.',
    action: {type: 'gallery', galleryCategory: 'Cardio Section'},
    actionLabel: 'View Cardio Photos',
    actionIcon: 'photo_library',
  },
  6: {
    description:
      'Certified male and female trainers guiding posture, strength progression, weight loss, and personal training.',
    action: {type: 'scroll', targetId: 'team'},
    actionLabel: 'Meet Trainers',
    actionIcon: 'groups',
  },
  7: {
    description:
      'Supportive coaching team with both male and female trainers available across morning and evening slots.',
    action: {type: 'scroll', targetId: 'womens-fitness'},
    actionLabel: "Women's Fitness Section",
    actionIcon: 'favorite',
  },
  8: {
    description:
      'Clean, separate changing rooms for ladies and gents equipped with storage racks and regular housekeeping.',
    action: {type: 'gallery', galleryCategory: 'Changing Rooms'},
    actionLabel: 'View Changing Rooms',
    actionIcon: 'photo_library',
  },
  9: {
    description:
      'Numbered personal lockers inside the changing area to keep bags and valuables safe during workouts.',
    rotateClass: 'scale-150',
    action: {type: 'gallery', galleryCategory: 'Changing Rooms'},
    actionLabel: 'View Locker Photos',
    actionIcon: 'photo_library',
  },
  10: {
    description:
      'Hot and cold filtered drinking water dispenser available on the floor for hydration during every session.',
    image: '/assets/aistudio/interior_4_d81444a6.PNG',
    alt: 'Hot and cold filtered drinking water dispenser beside the coffee station',
    rotateClass: '-rotate-90 scale-125',
    action: {type: 'gallery', galleryCategory: 'Coffee & Protein Section'},
    actionLabel: 'View Station Photos',
    actionIcon: 'photo_library',
  },
  11: {
    description:
      'Complimentary coffee machine available for members before or after their training sessions.',
    rotateClass: '-rotate-90 scale-125',
    action: {type: 'gallery', galleryCategory: 'Coffee & Protein Section'},
    actionLabel: 'View Station Photos',
    actionIcon: 'photo_library',
  },
  12: {
    description:
      'Dedicated refreshment corner with complimentary coffee and drinking water access.',
    image: '/assets/aistudio/interior_4_d81444a6.PNG',
    alt: 'Dream Big Fitness coffee and beverage corner',
    rotateClass: '-rotate-90 scale-125',
    action: {type: 'gallery', galleryCategory: 'Coffee & Protein Section'},
    actionLabel: 'View Station Photos',
    actionIcon: 'photo_library',
  },
  13: {
    description:
      'In-house protein section supporting post-workout nutrition and guidance alongside your training plan.',
    action: {type: 'gallery', galleryCategory: 'Coffee & Protein Section'},
    actionLabel: 'View Protein Section',
    actionIcon: 'photo_library',
  },
  14: {
    description:
      'Dedicated steam room and washroom section designed for post-workout muscle relaxation and recovery.',
    image: '/assets/aistudio/steamroom_0ca5fae8.jpeg',
    alt: 'Steam room and washroom section at Dream Big Fitness',
    action: {type: 'gallery', galleryCategory: 'Gym Interior'},
    actionLabel: 'View Interior Photos',
    actionIcon: 'photo_library',
  },
  15: {
    description:
      'On-site BMI and Body Composition Analysis (BCA) machine to measure muscle mass, body fat, and progress.',
    image: '/assets/aistudio/IMG_1092_648481ff.PNG',
    alt: 'BCA body composition machine at Dream Big Fitness',
    action: {type: 'gallery', galleryCategory: 'BMI & BCA Machine'},
    actionLabel: 'View BCA Photos',
    actionIcon: 'photo_library',
  },
  16: {
    description:
      'Secure biometric access entry at reception ensuring authorised member check-ins throughout the day.',
    image: '/assets/aistudio/reception_d7ca143f.jpeg',
    alt: 'Reception desk and biometric entry area at Dream Big Fitness',
    action: {type: 'gallery', galleryCategory: 'Reception'},
    actionLabel: 'View Reception Photos',
    actionIcon: 'photo_library',
  },
  17: {
    description:
      'Continuous CCTV surveillance covering the reception, workout zones, and common areas for member safety.',
    action: {type: 'gallery', galleryCategory: 'Reception'},
    actionLabel: 'View Facility Photos',
    actionIcon: 'photo_library',
  },
  18: {
    description:
      'Energising in-gym music system tuned across training zones to keep workout intensity high.',
  },
  19: {
    description:
      'Clear exercise charts and guidance boards placed around the floor to support proper form and workout flow.',
    action: {type: 'scroll', targetId: 'services'},
    actionLabel: 'Explore Training Programs',
    actionIcon: 'fitness_center',
  },
  20: {
    description:
      'Full-time housekeeping staff maintaining clean machines, mats, lockers, washrooms, and common areas.',
  },
  21: {
    description:
      'On-site first aid kit and trained floor support ready for immediate minor injury response.',
  },
  22: {
    description:
      'Equipped fire safety arrangements and clear rules displayed at reception for member protection.',
  },
  23: {
    description:
      'Emergency medical assistance procedures coordinated by gym staff when urgent care is needed.',
  },
  24: {
    description:
      '12,000+ sq. ft. of spacious two-wheeler and four-wheeler vehicle parking right outside Mayuri Residency.',
    action: {type: 'gallery', galleryCategory: 'Gym Building'},
    actionLabel: 'View Building & Parking',
    actionIcon: 'photo_library',
  },
  25: {
    description:
      'Convenient morning and evening schedules across gym floor, cardio, Zumba, and guided Yoga batches.',
    action: {type: 'scroll', targetId: 'timings'},
    actionLabel: 'View Batch Timings',
    actionIcon: 'schedule',
  },
  26: {
    description:
      'Dedicated shoe rack storage to keep outdoor footwear organised and preserve workout floor hygiene.',
  },
  27: {
    description:
      'Scheduled monthly preventive equipment maintenance to ensure machines stay smooth, safe, and reliable.',
  },
  28: {
    description:
      'Ongoing equipment upgrades and additions to expand training variety for members.',
    action: {type: 'scroll', targetId: 'coming-soon'},
    actionLabel: 'See Upcoming Additions',
    actionIcon: 'rocket_launch',
  },
  29: {
    description:
      'Periodic fitness assessments and body-metric check-ins to track measurable improvement.',
    action: {type: 'scroll', targetId: 'services'},
    actionLabel: 'Explore Services',
    actionIcon: 'analytics',
  },
  30: {
    description:
      'Fitness competitions, treks, seminars, and community events hosted every 3 months.',
    action: {type: 'scroll', targetId: 'events'},
    actionLabel: 'View Community Events',
    actionIcon: 'emoji_events',
  },
  31: {
    description:
      'Experience our gym floor, imported equipment, and coaching team with a complimentary 2-day free trial.',
    action: {type: 'trial'},
    actionLabel: 'Book 2-Day Free Trial',
    actionIcon: 'card_giftcard',
  },
};

@Component({
  selector: 'app-facilities-section',
  imports: [MatIconModule],
  templateUrl: './facilities-section.html',
  styleUrl: './facilities-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeFacilityDetail()',
  },
})
export class FacilitiesSectionComponent {
  readonly openSectionRequest = output<FacilityActionRequest>();

  readonly categories: FacilityCategoryFilter[] = [
    'All',
    'Workout Floor',
    'Comfort & Nutrition',
    'Safety & Operations',
    'Community',
  ];

  readonly activeCategory = signal<FacilityCategoryFilter>('All');
  readonly selectedFacility = signal<FacilityModalDetail | null>(null);

  readonly facilities = FACILITIES_LIST;
  readonly upcomingFacilities = UPCOMING_FACILITIES;

  readonly featuredFacilityPhotos: FeaturedFacilityPhoto[] = [
    {
      id: 'feat-realleader',
      category: 'Workout Floor',
      title: 'Imported Realleader USA Equipment',
      subtitle: '50+ commercial machines · Air-conditioned floor',
      description:
        'Full suite of imported Realleader USA strength equipment maintained monthly for smooth biomechanics and safe progression.',
      image: '/assets/aistudio/machine_1_0b13902b.PNG',
      alt: 'Imported Realleader USA strength equipment',
      rotateClass: '',
      icon: 'precision_manufacturing',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Imported Equipment'},
      actionLabel: 'View Equipment Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-crossfit',
      category: 'Workout Floor',
      title: 'Dedicated CrossFit & Functional Turf',
      subtitle: '10,000 sq. ft. conditioning zone',
      description:
        'Spacious functional conditioning zone supporting CrossFit workouts, group sessions, Yoga, and Pranayama batches.',
      image: '/assets/aistudio/for_yoga_2_f724acbe.PNG',
      alt: 'Group Yoga, Pranayama, and CrossFit conditioning session',
      rotateClass: '',
      icon: 'sports_gymnastics',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'CrossFit Area'},
      actionLabel: 'View CrossFit Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-cardio',
      category: 'Workout Floor',
      title: 'Dedicated Cardio Deck',
      subtitle: 'Viva Fitness T2200 treadmills & spin bikes',
      description:
        'Dedicated endurance and fat-loss zone equipped with commercial treadmills, spin bikes, and air-conditioned comfort.',
      image: '/assets/aistudio/workout_ffcc0873.PNG',
      alt: 'Dedicated cardio section with treadmills',
      rotateClass: '',
      icon: 'directions_run',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Cardio Section'},
      actionLabel: 'View Cardio Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-bca',
      category: 'Comfort & Nutrition',
      title: 'BCA Machine & Protein Section',
      subtitle: 'In-house Body Composition Analysis & supplements',
      description:
        'Measure muscle mass, body fat percentage, and metabolic metrics with our on-site BCA machine and dedicated protein corner.',
      image: '/assets/aistudio/IMG_1092_648481ff.PNG',
      alt: 'BCA body composition machine and dedicated protein section',
      rotateClass: '',
      icon: 'analytics',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'BMI & BCA Machine'},
      actionLabel: 'View BCA Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-lockers',
      category: 'Comfort & Nutrition',
      title: 'Personal Lockers & Changing Area',
      subtitle: 'Separate Ladies & Gents changing rooms',
      description:
        '48 numbered personal lockers inside separate Ladies and Gents changing rooms for secure storage while you train.',
      image: '/assets/aistudio/gym_2_dcd12681.PNG',
      alt: '48 numbered personal lockers in changing room',
      rotateClass: 'scale-150',
      icon: 'lock',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Changing Rooms'},
      actionLabel: 'View Changing Rooms',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-coffee',
      category: 'Comfort & Nutrition',
      title: 'Free Coffee & Filtered Water',
      subtitle: 'Complimentary beverage & hot/cold water station',
      description:
        'Complimentary coffee machine and hot/cold filtered water dispenser available to active members across every batch.',
      image: '/assets/aistudio/interior_4_d81444a6.PNG',
      alt: 'Free coffee machine and hot/cold filtered drinking water dispenser',
      rotateClass: '-rotate-90 scale-125',
      icon: 'coffee_maker',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Coffee & Protein Section'},
      actionLabel: 'View Station Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-steam',
      category: 'Comfort & Nutrition',
      title: 'Steam Room and Washroom Section',
      subtitle: 'Post-workout recovery & fresh hygiene facilities',
      description:
        'Dedicated steam room and washroom section maintained by full-time housekeeping staff for recovery and comfort.',
      image: '/assets/aistudio/steamroom_0ca5fae8.jpeg',
      alt: 'Steam room and washroom section at Dream Big Fitness',
      rotateClass: '',
      icon: 'hot_tub',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Gym Interior'},
      actionLabel: 'View Interior Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-reception',
      category: 'Safety & Operations',
      title: 'Reception & Biometric Entry',
      subtitle: 'Front desk assistance, CCTV & secure access',
      description:
        'Welcoming reception corridor with biometric member access, CCTV surveillance, gym rules board, and front-desk support.',
      image: '/assets/aistudio/reception_d7ca143f.jpeg',
      alt: 'Dream Big Fitness reception desk and biometric entry',
      rotateClass: '',
      icon: 'fingerprint',
      showInAll: true,
      action: {type: 'gallery', galleryCategory: 'Reception'},
      actionLabel: 'View Reception Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-parking',
      category: 'Safety & Operations',
      title: 'Spacious Vehicle Parking',
      subtitle: '12,000+ sq. ft. parking at Mayuri Residency',
      description:
        'Convenient, spacious parking right outside Mayuri Residency accommodating both two-wheelers and four-wheelers.',
      image: '/assets/aistudio/gym_outside_b11e6f42.PNG',
      alt: 'Spacious vehicle parking outside Mayuri Residency',
      rotateClass: '',
      icon: 'local_parking',
      showInAll: false,
      action: {type: 'gallery', galleryCategory: 'Gym Building'},
      actionLabel: 'View Building Gallery',
      actionIcon: 'photo_library',
    },
    {
      id: 'feat-events',
      category: 'Community',
      title: 'Quarterly Fitness Events',
      subtitle: 'Competitions, treks & challenges every 3 months',
      description:
        'Community-driven fitness competitions, awards, seasonal events, and outdoor treks keeping motivation high year-round.',
      image: '/assets/aistudio/campion_ea865cc6.PNG',
      alt: 'Dream Big Fitness competition awards and community event',
      rotateClass: '',
      icon: 'emoji_events',
      showInAll: true,
      action: {type: 'scroll', targetId: 'events'},
      actionLabel: 'Open Events Section',
      actionIcon: 'event_available',
    },
    {
      id: 'feat-team',
      category: 'Community',
      title: 'Certified Team & Flexible Batches',
      subtitle: 'Morning & evening guidance for 450+ members',
      description:
        'Experienced male and female coaches supporting flexible batch timings, assessments, and member progress.',
      image: '/assets/aistudio/team_4600d156.PNG',
      alt: 'Dream Big Fitness certified trainers and management team',
      rotateClass: '',
      icon: 'groups',
      showInAll: false,
      action: {type: 'scroll', targetId: 'team'},
      actionLabel: 'Meet Our Team',
      actionIcon: 'badge',
    },
  ];

  readonly activeCategoryMeta = computed(() => CATEGORY_META_MAP[this.activeCategory()]);

  readonly filteredFeaturedPhotos = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return this.featuredFacilityPhotos.filter((item) => item.showInAll);
    }
    return this.featuredFacilityPhotos.filter((item) => item.category === cat);
  });

  readonly filteredFacilities = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return this.facilities;
    }
    return this.facilities.filter((item) => item.category === cat);
  });

  getTabId(cat: FacilityCategoryFilter): string {
    return `facility-tab-${cat.toLowerCase().replaceAll(' ', '-').replaceAll('&', 'and')}`;
  }

  getCategoryCount(cat: FacilityCategoryFilter): number {
    if (cat === 'All') {
      return this.facilities.length;
    }
    return this.facilities.filter((item) => item.category === cat).length;
  }

  setCategory(cat: FacilityCategoryFilter): void {
    this.activeCategory.set(cat);
  }

  openFeaturedDetail(spot: FeaturedFacilityPhoto): void {
    this.selectedFacility.set({
      id: spot.id,
      title: spot.title,
      categoryLabel: spot.category,
      description: spot.description,
      icon: spot.icon,
      image: spot.image,
      alt: spot.alt,
      rotateClass: spot.rotateClass,
      action: spot.action,
      actionLabel: spot.actionLabel,
      actionIcon: spot.actionIcon,
      enquirySource: `Facility Enquiry — ${spot.title}`,
    });
  }

  openFacilityDetail(facility: FacilityItem): void {
    const override = FACILITY_DETAIL_OVERRIDES[facility.id];
    const image = override?.image ?? facility.photo;
    const alt = override?.alt ?? facility.photoAlt ?? facility.name;
    this.selectedFacility.set({
      id: `facility-${facility.id}`,
      title: facility.name,
      categoryLabel: facility.category,
      description:
        override?.description ??
        `Included in the ${facility.category} zone at Dream Big Fitness, Sanaswadi.`,
      icon: facility.icon,
      image,
      alt,
      rotateClass: override?.rotateClass ?? '',
      action: override?.action,
      actionLabel: override?.actionLabel,
      actionIcon: override?.actionIcon,
      enquirySource: `Facility Enquiry — ${facility.name}`,
    });
  }

  openUpcomingDetail(item: UpcomingFacility): void {
    this.selectedFacility.set({
      id: `upcoming-${item.id}`,
      title: item.name,
      categoryLabel: 'Future Expansion Roadmap',
      statusBadge: item.status,
      description: item.description,
      icon: item.icon,
      action: {
        type: 'enquiry',
        enquiryPlan: 'Monthly',
        source: `Upcoming Facility Update — ${item.name}`,
      },
      actionLabel: 'Request Launch Update',
      actionIcon: 'notifications_active',
      enquirySource: `Upcoming Facility Update — ${item.name}`,
    });
  }

  closeFacilityDetail(): void {
    this.selectedFacility.set(null);
  }

  triggerDetailAction(action: FacilityActionRequest): void {
    this.closeFacilityDetail();
    this.openSectionRequest.emit(action);
  }

  enquireSelectedFacility(detail: FacilityModalDetail): void {
    this.closeFacilityDetail();
    this.openSectionRequest.emit({
      type: 'enquiry',
      source: detail.enquirySource,
    });
  }
}
