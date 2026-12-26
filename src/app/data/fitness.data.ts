export interface HighlightStat {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'Training' | 'Group & Mind-Body' | 'Diet & Diagnostics' | 'Recovery & Lounge';
  icon: string;
  description: string;
  enquiryPlanValue: string;
}

export interface FacilityItem {
  id: number;
  name: string;
  category: 'Workout Floor' | 'Comfort & Nutrition' | 'Safety & Operations' | 'Community';
  icon: string;
  photo?: string;
  photoAlt?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  confirmedPriceDisplay: string;
  highlight?: boolean;
  features: string[];
  enquiryValue: string;
}

export interface PersonalTrainingOption {
  id: string;
  track: string;
  duration: string;
  confirmedPriceDisplay: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badgeText: string;
  description: string;
}

export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  experience?: string;
  qualifications?: string;
  certifications?: string[];
  specializations?: string[];
  skills?: string[];
  languages?: string[];
  achievements?: string;
  visionOrMission?: string;
  introduction?: string;
  photo?: string;
  photoNote: string;
  isPlaceholderRole?: boolean;
}

export interface TimingSchedule {
  id: string;
  program: string;
  morning?: string;
  evening?: string;
  note?: string;
  icon: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  frequencyOrType: string;
  description: string;
  photo?: string;
  photoLabel: string;
}

export interface UpcomingFacility {
  id: string;
  name: string;
  status: 'Coming Soon' | 'Planned';
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image?: string;
  alt: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
  rotateClass?: string;
}

export interface VideoGalleryItem {
  id: string;
  title: string;
  type: 'Gym Introduction Video' | 'Gym Cinematic Video' | 'Member Testimonial Video';
  description: string;
  videoUrl?: string;
  posterImage?: string;
  permissionNote?: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const GYM_STATS: HighlightStat[] = [
  { id: 'infra', value: '34,000+', numericTarget: 34000, suffix: '+', label: 'Sq. Ft. Total Infrastructure', detail: 'Full facility footprint' },
  { id: 'workout', value: '22,000', numericTarget: 22000, label: 'Sq. Ft. Total Workout Area', detail: 'Dedicated training space' },
  { id: 'main-gym', value: '12,000', numericTarget: 12000, label: 'Sq. Ft. Main Gym Area', detail: 'Strength & cardio floor' },
  { id: 'crossfit', value: '10,000', numericTarget: 10000, label: 'Sq. Ft. Dedicated CrossFit Area', detail: 'Functional turf & rigs' },
  { id: 'parking', value: '12,000+', numericTarget: 12000, suffix: '+', label: 'Sq. Ft. Parking Area', detail: 'Spacious two & four-wheeler parking' },
  { id: 'machines', value: '50+', numericTarget: 50, suffix: '+', label: 'Fitness Machines', detail: 'Imported commercial equipment' },
  { id: 'members', value: '450+', numericTarget: 450, suffix: '+', label: 'Approximate Active Members', detail: 'Growing local community' },
  { id: 'team', value: '14', numericTarget: 14, label: 'Core Team Members', detail: 'Trainers, Zumba & support staff' },
  { id: 'trainers', value: '6', numericTarget: 6, label: 'Gym Trainers', detail: 'Certified floor & personal guidance' },
  { id: 'zumba', value: '2', numericTarget: 2, label: 'Zumba Instructors', detail: 'Morning & evening batches' },
  { id: 'rating', value: '4.9/5', label: 'Google Rating', detail: 'As of 29 November 2026' },
  { id: 'reviews', value: '168', numericTarget: 168, label: 'Google Reviews', detail: 'Verified Google Business profile' },
  { id: 'est', value: '2021', numericTarget: 2021, label: 'Incorporated Since', detail: 'Since 28 Dec 2021' },
  { id: 'trial', value: '2-Day', label: 'Free Trial', detail: 'Available for new visitors' },
];

export const VISION_TEXT =
  'To bridge the gap between urban and rural fitness facilities by making professional, affordable and high-quality fitness services accessible to everyone.';

export const MISSION_POINTS: string[] = [
  'Provide city-standard fitness facilities at affordable prices.',
  "Encourage women's participation in fitness activities.",
  'Reduce financial and travelling barriers.',
  'Promote physical fitness, confidence and discipline.',
  'Provide professional fitness guidance and customer support.',
  'Develop a strong fitness community.',
  'Promote a healthy and active lifestyle.',
];

export const CORE_VALUES: { title: string; description: string; icon: string }[] = [
  { title: 'Accessibility', description: 'City-grade equipment and coaching right in Sanaswadi without long travel.', icon: 'location_on' },
  { title: 'Affordability', description: 'Transparent membership options designed for students, families, and working professionals.', icon: 'savings' },
  { title: 'Professionalism', description: 'Structured training supported by certified trainers and regular machine upkeep.', icon: 'verified' },
  { title: 'Women Empowerment', description: 'Supportive environment with dedicated female instructors, separate changing rooms, and special discounts.', icon: 'diversity_3' },
  { title: 'Community Development', description: 'Regular treks, sports challenges, and wellness talks every 3 months.', icon: 'groups' },
  { title: 'Continuous Improvement', description: 'Ongoing equipment upgrades, trainer certifications, and upcoming training formats.', icon: 'trending_up' },
];

export const FITNESS_SERVICES: ServiceItem[] = [
  {
    id: 'strength',
    name: 'Strength Training',
    category: 'Training',
    icon: 'fitness_center',
    description: 'Progressive resistance training using imported pin-loaded and plate-loaded machines for total-body power.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'weight',
    name: 'Weight Training',
    category: 'Training',
    icon: 'exercise',
    description: 'Comprehensive free-weight racks, dumbbells, barbells, and structured hypertrophy programming.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'cardio',
    name: 'Cardio Training',
    category: 'Training',
    icon: 'directions_run',
    description: 'Dedicated cardio deck equipped with commercial treadmills, spin bikes, airbikes, and rowers.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'crossfit',
    name: 'CrossFit Training',
    category: 'Training',
    icon: 'sports_gymnastics',
    description: '10,000 sq. ft. dedicated CrossFit zone with turf lanes, kettlebells, battle ropes, and conditioning rigs.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'functional',
    name: 'Functional Fitness',
    category: 'Training',
    icon: 'accessibility_new',
    description: 'Movement-based conditioning to build core stability, mobility, agility, and everyday strength.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    category: 'Training',
    icon: 'person_check',
    description: 'One-on-one coaching tailored to fat loss, muscle gain, form correction, and special population needs.',
    enquiryPlanValue: 'Personal Training',
  },
  {
    id: 'general-fitness',
    name: 'General Fitness Training',
    category: 'Training',
    icon: 'monitor_heart',
    description: 'Guided floor workouts and structured exercise charts for beginners and daily wellness seekers.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'zumba',
    name: 'Zumba',
    category: 'Group & Mind-Body',
    icon: 'music_note',
    description: 'High-energy morning and evening Zumba batches led by certified instructors in our dedicated studio.',
    enquiryPlanValue: 'Group Fitness',
  },
  {
    id: 'yoga',
    name: 'Yoga',
    category: 'Group & Mind-Body',
    icon: 'self_improvement',
    description: 'Morning and evening guided yoga sessions focusing on flexibility, breathwork, posture, and calm.',
    enquiryPlanValue: 'Group Fitness',
  },
  {
    id: 'dance',
    name: 'Dance',
    category: 'Group & Mind-Body',
    icon: 'nightlife',
    description: 'Bollywood, freestyle, and aerobic dance fitness sessions designed to make calorie burn enjoyable.',
    enquiryPlanValue: 'Group Fitness',
  },
  {
    id: 'kickboxing',
    name: 'Kickboxing',
    category: 'Group & Mind-Body',
    icon: 'sports_mma',
    description: 'Dynamic striking, conditioning, and agility drills available during regular gym operating hours.',
    enquiryPlanValue: 'Group Fitness',
  },
  {
    id: 'group-batch',
    name: 'Group & Batch Training',
    category: 'Group & Mind-Body',
    icon: 'groups_2',
    description: 'Motivating small-group and scheduled batch workouts built around shared energy and accountability.',
    enquiryPlanValue: 'Group Fitness',
  },
  {
    id: 'free-diet',
    name: 'Free General Diet Guidance',
    category: 'Diet & Diagnostics',
    icon: 'restaurant',
    description: 'Complimentary foundational nutrition advice to support sustainable daily eating habits.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'custom-diet',
    name: 'Paid Customised Diet Plans',
    category: 'Diet & Diagnostics',
    icon: 'menu_book',
    description: 'Tailored Indian & Western meal plans calibrated to your body metrics, preferences, and transformation goal.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'bmi',
    name: 'BMI Analysis',
    category: 'Diet & Diagnostics',
    icon: 'straighten',
    description: 'Quick Body Mass Index baseline screening to benchmark height-to-weight health ranges.',
    enquiryPlanValue: 'Free Trial',
  },
  {
    id: 'bca',
    name: 'Body Composition Analysis (BCA)',
    category: 'Diet & Diagnostics',
    icon: 'analytics',
    description: 'In-house BCA machine assessment tracking muscle mass, body fat percentage, and metabolic markers.',
    enquiryPlanValue: 'Free Trial',
  },
  {
    id: 'progress-tracking',
    name: 'Fitness Progress Tracking',
    category: 'Diet & Diagnostics',
    icon: 'monitoring',
    description: 'Regular fitness assessments and milestone reviews to keep your training measurable.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'steam-bath',
    name: 'Steam Bath & Relaxation',
    category: 'Recovery & Lounge',
    icon: 'hot_tub',
    description: 'Post-workout steam bath facility to support muscle relaxation, circulation, and recovery.',
    enquiryPlanValue: 'Monthly',
  },
  {
    id: 'coffee-machine',
    name: 'Coffee Machine',
    category: 'Recovery & Lounge',
    icon: 'coffee',
    description: 'Complimentary pre- or post-workout coffee machine and beverage station for active members.',
    enquiryPlanValue: 'Monthly',
  },
];

export const FACILITIES_LIST: FacilityItem[] = [
  { id: 1, name: 'Fully Air-Conditioned Gym', category: 'Comfort & Nutrition', icon: 'ac_unit', photo: '/assets/aistudio/machin_3_6b5ab4fd.PNG', photoAlt: 'Air-conditioned main gym workout floor' },
  { id: 2, name: '50+ Fitness Machines', category: 'Workout Floor', icon: 'fitness_center', photo: '/assets/aistudio/machine_1_0b13902b.PNG', photoAlt: 'Commercial strength machines at Dream Big Fitness' },
  { id: 3, name: 'Imported Fitness Equipment', category: 'Workout Floor', icon: 'precision_manufacturing', photo: '/assets/aistudio/machine_2_34e04853.PNG', photoAlt: 'Imported Realleader USA equipment' },
  { id: 4, name: 'Dedicated CrossFit Area', category: 'Workout Floor', icon: 'sports_gymnastics', photo: '/assets/aistudio/for_yoga_2_f724acbe.PNG', photoAlt: 'Group Yoga, Pranayama, and CrossFit conditioning area' },
  { id: 5, name: 'Dedicated Cardio Section', category: 'Workout Floor', icon: 'directions_run', photo: '/assets/aistudio/workout_ffcc0873.PNG', photoAlt: 'Cardio treadmills and spin bikes section' },
  { id: 6, name: 'Certified & Experienced Trainers', category: 'Workout Floor', icon: 'badge', photo: '/assets/aistudio/team_4600d156.PNG', photoAlt: 'Dream Big Fitness certified trainers team' },
  { id: 7, name: 'Male & Female Trainers', category: 'Workout Floor', icon: 'wc' },
  { id: 8, name: 'Separate Ladies & Gents Changing Rooms', category: 'Comfort & Nutrition', icon: 'meeting_room', photo: '/assets/aistudio/gym_1_ad2acaa8.PNG', photoAlt: 'Clean changing room and bag racks' },
  { id: 9, name: 'Personal Lockers', category: 'Comfort & Nutrition', icon: 'lock', photo: '/assets/aistudio/gym_2_dcd12681.PNG', photoAlt: '48-unit personal lockers facility' },
  { id: 10, name: 'Hot & Cold Filtered Drinking Water', category: 'Comfort & Nutrition', icon: 'water_drop' },
  { id: 11, name: 'Free Coffee Machine', category: 'Comfort & Nutrition', icon: 'coffee_maker', photo: '/assets/aistudio/interior_4_d81444a6.PNG', photoAlt: 'Free coffee machine and drinking water station' },
  { id: 12, name: 'Coffee & Beverage Station', category: 'Comfort & Nutrition', icon: 'local_cafe' },
  { id: 13, name: 'Dedicated Protein Section', category: 'Comfort & Nutrition', icon: 'nutrition', photo: '/assets/aistudio/IMG_1092_648481ff.PNG', photoAlt: 'Protein supplements and BCA section' },
  { id: 14, name: 'Steam Bath', category: 'Comfort & Nutrition', icon: 'hot_tub' },
  { id: 15, name: 'BMI & BCA Machine', category: 'Workout Floor', icon: 'analytics' },
  { id: 16, name: 'Biometric Access System', category: 'Safety & Operations', icon: 'fingerprint' },
  { id: 17, name: 'CCTV Surveillance', category: 'Safety & Operations', icon: 'videocam' },
  { id: 18, name: 'Music System', category: 'Comfort & Nutrition', icon: 'speaker' },
  { id: 19, name: 'Exercise Charts', category: 'Workout Floor', icon: 'fact_check' },
  { id: 20, name: 'Full-Time Housekeeping Staff', category: 'Safety & Operations', icon: 'cleaning_services' },
  { id: 21, name: 'First Aid Facilities', category: 'Safety & Operations', icon: 'medical_services' },
  { id: 22, name: 'Fire Safety Arrangements', category: 'Safety & Operations', icon: 'local_fire_department' },
  { id: 23, name: 'Emergency Medical Assistance Arrangements', category: 'Safety & Operations', icon: 'emergency' },
  { id: 24, name: 'Spacious Vehicle Parking', category: 'Safety & Operations', icon: 'local_parking', photo: '/assets/aistudio/gym_outside_b11e6f42.PNG', photoAlt: 'Spacious vehicle parking outside Mayuri Residency' },
  { id: 25, name: 'Flexible Fitness Batch Timings', category: 'Community', icon: 'schedule' },
  { id: 26, name: 'Dedicated Shoe Rack Facility', category: 'Comfort & Nutrition', icon: 'checkroom' },
  { id: 27, name: 'Monthly Preventive Equipment Maintenance', category: 'Safety & Operations', icon: 'build_circle' },
  { id: 28, name: 'Regular Equipment Upgrades', category: 'Workout Floor', icon: 'upgrade' },
  { id: 29, name: 'Regular Fitness Assessments', category: 'Community', icon: 'assessment' },
  { id: 30, name: 'Fitness Events Every 3 Months', category: 'Community', icon: 'emoji_events', photo: '/assets/aistudio/campion_ea865cc6.PNG', photoAlt: 'Dream Big Fitness competition awards' },
  { id: 31, name: '2-Day Free Trial', category: 'Community', icon: 'card_giftcard' },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month Access',
    confirmedPriceDisplay: '₹1,500',
    features: [
      'Full access to 22,000 sq. ft. Gym & CrossFit area',
      'Free General Diet Guidance & Exercise Charts',
      'Access to Locker, Changing Room & Free Coffee',
      'No separate registration charges',
    ],
    enquiryValue: 'Monthly',
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months Access',
    confirmedPriceDisplay: '₹4,500',
    features: [
      'Full access to Main Gym, Cardio & CrossFit zones',
      'Regular Fitness & BCA Progress Assessments',
      'Access to Steam Bath, Lockers & Free Coffee',
      'No separate registration charges',
    ],
    enquiryValue: 'Quarterly',
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    duration: '6 Months Access',
    confirmedPriceDisplay: '₹9,000',
    features: [
      '6 months uninterrupted floor & cardio access',
      'Periodic BCA tracking & trainer guidance',
      'Priority participation in quarterly gym events',
      'No separate registration charges',
    ],
    enquiryValue: 'Half-Yearly',
  },
  {
    id: 'yearly',
    name: 'Yearly',
    duration: '12 Months Access',
    confirmedPriceDisplay: '₹18,000',
    highlight: true,
    features: [
      'Full-year access to all standard gym facilities',
      'Ongoing fitness assessments & general diet support',
      'Eligible for seasonal & festival community activities',
      'No separate registration charges',
    ],
    enquiryValue: 'Yearly',
  },
];

export const PERSONAL_TRAINING_OPTIONS: PersonalTrainingOption[] = [
  { id: 'pt-male-1', track: 'Male Personal Training', duration: '1 Month', confirmedPriceDisplay: '₹5,000' },
  { id: 'pt-male-3', track: 'Male Personal Training', duration: '3 Months', confirmedPriceDisplay: '₹13,500' },
  { id: 'pt-female-1', track: 'Female Personal Training', duration: '1 Month', confirmedPriceDisplay: '₹4,000' },
  { id: 'pt-female-3', track: 'Female Personal Training', duration: '3 Months', confirmedPriceDisplay: '₹10,500' },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'women-discount',
    title: 'Women Membership Discount',
    badgeText: 'Approx. 40–50% · Subject to Offer',
    description: 'Special discounted membership rates for women to encourage active female participation. Subject to applicable offers and management confirmation.',
  },
  {
    id: 'student-discount',
    title: 'Student Membership Discount',
    badgeText: 'Subject to Management Approval',
    description: 'Supportive student pricing options available upon valid ID verification and current offer terms.',
  },
  {
    id: 'couple-package',
    title: 'Couple Membership Package',
    badgeText: 'Subject to Management Approval',
    description: 'Train together with customised couple membership options discussed at reception.',
  },
  {
    id: 'family-package',
    title: 'Family Membership Package',
    badgeText: 'Subject to Management Approval',
    description: 'Multi-member family wellness packages tailored for households in and around Sanaswadi.',
  },
  {
    id: 'group-discount',
    title: 'Group Membership Discount',
    badgeText: 'Subject to Management Approval',
    description: 'Special group enrolment packages for friends, colleagues, and local teams joining together.',
  },
  {
    id: 'seasonal-offers',
    title: 'Seasonal Membership Offers',
    badgeText: 'Limited-Period Offers',
    description: 'Periodic seasonal promotions announced by management throughout the year.',
  },
  {
    id: 'festival-offers',
    title: 'Festival Special Offers',
    badgeText: 'Occasion-Based Offers',
    description: 'Special festival membership drives announced during major regional and national celebrations.',
  },
  {
    id: 'free-trial-offer',
    title: '2-Day Free Trial for New Customers',
    badgeText: 'Proposed · Prior Registration',
    description: 'Experience the gym floor and environment for two consecutive days before choosing a plan.',
  },
];

export const STAFF_PROFILES: StaffMember[] = [
  {
    id: 'babasaheb-darekar',
    name: 'Pa. Babasaheb Darekar',
    designation: 'Founder & Owner',
    experience: 'Incorporated Dream Big Fitness on 28 December 2021',
    achievements: 'Founder of Dream Big Fitness, Sanaswadi',
    visionOrMission: 'To build a stronger, healthier and fitness-conscious community.',
    introduction:
      'Babasaheb Darekar is the Founder and Owner of Dream Big Fitness. His vision is to promote a healthy and active lifestyle by providing quality fitness facilities, professional guidance and a motivating environment for the community.',
    photo: '/assets/aistudio/Babasaheb_Darekar_bbb0020d.jpg',
    photoNote: 'Individual portrait photograph (Pa. Babasaheb Darekar)',
  },
  {
    id: 'harsh-darekar',
    name: 'Harsh Darekar',
    designation: 'Gym Manager, Certified Fitness Trainer, Certified Sport & Nutrition & Master Trainer',
    experience: '3+ Years',
    certifications: [
      'Certified Personal Training (CPT – Grade A)',
      'Trainers Fit-Aid',
      'Muscle Releasing & Recovery',
      'Female Fitness and Nutrition',
      'Scientific Approach Towards Fat Loss',
      'Nutrition for Peak Performance',
      'How to Do Transformations',
      'Sugar',
      'Fat – The Devil',
      'The Chronic Inflammation',
      'Dietary Fibre',
      'Supplementation',
      'Anabolics and Nutrition',
      "Women's Wellness",
      'Protein – The Superfood',
      'Food Exchange List – Indian or Western',
      'Bodybuilding Contest Preparation – Real Truth',
      'Performance Enhancement Drugs (PEDs)',
      'AI Digital Marketing & Sales Masterclass',
      'Six Sigma Assessment',
      'Digital Empowerment Course',
    ],
    specializations: [
      'Strength Training',
      'Fat Loss',
      'Personal Training & Gym Management',
      'Business Operations & Team Management',
      'Digital Marketing & Sales',
    ],
    languages: ['Marathi', 'English', 'Hindi'],
    achievements:
      'Successfully completed Certified Master Trainer & 21 professional courses, certifications, assessments and workshops across fitness, nutrition, management and digital marketing, including CPT Certification with Grade A.',
    introduction:
      'A certified fitness trainer and gym manager with over 3 years of experience in the fitness industry. Passionate about helping individuals achieve their fitness goals through structured training, professional guidance and effective fitness management.',
    photo: '/assets/aistudio/IMG_1593_64f0a2bb.PNG',
    photoNote: 'Individual portrait photograph (Harsh Darekar)',
  },
  {
    id: 'rohit-alkunte',
    name: 'Rohit Gopal Alkunte',
    designation: 'Certified Fitness Trainer, Personal Trainer & Master Trainer',
    experience: '3+ Years',
    certifications: [
      "Gold's Gym – Certified Personal Trainer",
      'K11 – Master Trainer',
      'K11 – Sports Nutrition',
      'cult.fit – Sports Certification',
      'Female Fitness',
      'Special Population Training',
      'CPR / HED / KEL',
    ],
    specializations: [
      'Muscle Building & Hypertrophy',
      'Fat Loss & Body Transformation',
      'Female Fitness',
      'Special Population Training',
      'Strength & Conditioning',
      'Sports Fitness',
      'Nutrition Guidance',
    ],
    languages: ['Marathi', 'Hindi', 'English'],
    achievements: '3 Years of Professional Experience & Multiple Fitness Certifications.',
    introduction:
      'I am a passionate fitness professional with 3+ years of experience at Dream Big Fitness. I specialize in personal training, muscle building, fat loss, female fitness, special population training, sports fitness, and nutrition guidance. My goal is to help clients achieve their fitness goals through personalized training, proper guidance, and motivation.',
    photo: '/assets/aistudio/Rohit_Alkunte_0e072b5c.jpg',
    photoNote: 'Individual portrait photograph (Rohit Gopal Alkunte)',
  },
  {
    id: 'pradip-darekar',
    name: 'Pradip Darekar',
    designation: 'Fitness Trainer & Personal Trainer',
    experience: '2+ Years',
    certifications: ['Certified Fitness Trainer (CFT)'],
    specializations: [
      'Fat Loss & Weight Management',
      'Muscle Gain & Body Transformation',
      'Strength Training',
      'Fitness & Lifestyle Coaching',
    ],
    skills: [
      'Strength Training',
      'Weight Training',
      'Muscle Building',
      'Fat Loss',
      'Injury Prevention',
      'HIIT Training',
    ],
    languages: ['Marathi', 'Hindi', 'English'],
    visionOrMission:
      'To help people achieve their fitness goals through proper training, nutrition guidance, discipline and consistency.',
    introduction: 'Certified Fitness Trainer with 10 years of involvement in the fitness industry.',
    photo: '/assets/aistudio/Pradip_Darekar_3afd4933.jpg',
    photoNote: 'Individual portrait photograph (Pradip Darekar)',
  },
  {
    id: 'sumit-wathore',
    name: 'Sumit Wathore',
    designation: 'Fitness Coach & Personal Trainer',
    experience: '7+ Years',
    qualifications: 'To be updated',
    certifications: [
      'Certified Personal Trainer (CPT)',
      'Foundation Course – Lighthouse',
      'First Aid & CPR Certified',
      'Special Population Course',
      'Nutrition Course',
    ],
    specializations: [
      'Personal Training',
      'Muscle Building & Strength Training',
      'Weight Gain & Fat Loss',
      'Fitness & Lifestyle Coaching',
    ],
    skills: ['Good Communication Skills', 'Self-Discipline', 'Teamwork', 'Leadership', 'Motivation & Client Support'],
    achievements: 'Pune Shree 2025',
    introduction:
      'My name is Sumit Wathore. I am a dedicated and motivated Fitness Coach and Certified Personal Trainer with 7+ years of experience in the fitness industry. I am a hardworking and motivated professional who always strives to improve myself, learn new skills, and help others achieve their fitness goals.',
    photo: '/assets/aistudio/Sumit_Wathore_2ed56157.jpg',
    photoNote: 'Individual portrait photograph (Sumit Wathore)',
  },
  {
    id: 'dheeraj-koli',
    name: 'Dheeraj Madhukar Koli',
    designation: 'Fitness Trainer / Personal Trainer',
    experience: '1 Year (1.5 years industry experience)',
    certifications: ['K11'],
    specializations: ['Personal Trainer'],
    skills: ['Excellent Communication', 'Teamwork', 'Motivated & Client Supportive'],
    languages: ['Marathi', 'Hindi', 'English'],
    introduction:
      'My name is Dheeraj Koli. I am a fitness and personal trainer with 1.5 years experience in the fitness industry.',
    photo: '/assets/aistudio/Dheeraj_Koli_a850cf2b.JPG',
    photoNote: 'Individual portrait photograph (Dheeraj Madhukar Koli)',
  },
  {
    id: 'sayyed-arif-akbar',
    name: 'Sayyed Arif Akbar',
    designation: 'Gym Trainer',
    experience: '6+ Months',
    specializations: ['General Fitness Training'],
    languages: ['Hindi', 'Marathi', 'English'],
    introduction:
      'My name is Sayyed Arif Akbar. I am a passionate and dedicated fitness enthusiast working as a Gym Trainer. I am eager to learn, improve my skills, and help people achieve their fitness goals. I believe in discipline, consistency, and continuous growth in the fitness industry.',
    photo: '/assets/aistudio/Aarif_Sayyed_ec372294.jpg',
    photoNote: 'Individual portrait photograph (Sayyed Arif Akbar)',
  },
  {
    id: 'ritik-mahato',
    name: 'Ritik Mahato',
    designation: 'Zumba Instructor, Dance Instructor & Fitness Trainer',
    experience: '3 Years',
    specializations: [
      'Zumba Fitness',
      'Dance Fitness',
      'Aerobics',
      'Cardio Workouts',
      'Bollywood Dance',
      'Weight Loss & Calorie Burn Workouts',
    ],
    photo: '/assets/aistudio/IMG_9891.JPG_e687f203.jpeg',
    photoNote: 'Individual portrait photograph (Ritik Mahato)',
  },
  {
    id: 'divya-konde',
    name: 'Divya Konde',
    designation: 'Certified Zumba Instructor | Professional Dancer | Choreographer',
    experience: '2+ Years',
    certifications: ['Certified Zumba Instructor'],
    specializations: [
      'Zumba Fitness',
      'Dance Fitness',
      'Bollywood Dance',
      'Freestyle Dance',
      'Wedding Choreography',
      'Group Dance & Event Choreography',
    ],
    introduction:
      'Divya Konde is a passionate professional dancer, choreographer and certified Zumba instructor with over 10 years of experience in the dance industry. She specializes in Zumba fitness, Bollywood dance and various dance styles. Known for her energetic sessions, engaging teaching style and ability to create a fun and motivating fitness environment, she inspires people to stay active, confident and fit through dance.',
    photo: '/assets/aistudio/IMG_9910.JPG__1__820c8180.jpeg',
    photoNote: 'Individual portrait photograph (Divya Konde)',
  },
  {
    id: 'shakar-sonawane',
    name: 'Shakar Sonawane',
    designation: 'Housekeeping Staff',
    photo: '/assets/aistudio/IMG_9892.JPG_e873e978.jpeg',
    photoNote: 'Individual portrait photograph (Shakar Sonawane)',
  },
  {
    id: 'arun-rathod',
    name: 'Arun Rathod',
    designation: 'Housekeeping Staff',
    photo: '/assets/aistudio/IMG_9899.JPG_4efc6676.jpeg',
    photoNote: 'Individual portrait photograph (Arun Rathod)',
  },
  {
    id: 'radha-zalte',
    name: 'Radha Samadhan Zalte',
    designation: 'Receptionist',
    experience: '6+ Months',
    specializations: ['Computer Visitor Management', 'Appointment Scheduling', 'Client Support'],
    languages: ['Marathi', 'Hindi'],
    photo: '/assets/aistudio/Radha_Zalte__433161ea.JPG',
    photoNote: 'Individual portrait photograph (Radha Samadhan Zalte)',
  },
];

export const GYM_TIMINGS: TimingSchedule[] = [
  {
    id: 'regular-gym',
    program: 'Regular Gym',
    morning: '5:00 AM – 10:00 AM',
    evening: '4:30 PM – 9:00 PM',
    icon: 'fitness_center',
  },
  {
    id: 'zumba',
    program: 'Zumba Batches',
    morning: '6:00 AM – 7:00 AM',
    evening: '7:00 PM – 8:00 PM',
    icon: 'music_note',
  },
  {
    id: 'yoga',
    program: 'Yoga Batches',
    morning: '6:00 AM – 7:00 AM',
    evening: '7:00 PM – 8:00 PM',
    icon: 'self_improvement',
  },
  {
    id: 'crossfit',
    program: 'CrossFit',
    note: 'Available during regular gym operating hours.',
    icon: 'sports_gymnastics',
  },
  {
    id: 'kickboxing',
    program: 'Kickboxing',
    note: 'Available during regular gym operating hours.',
    icon: 'sports_mma',
  },
  {
    id: 'personal-training',
    program: 'Personal Training',
    note: 'According to trainer availability and appointment.',
    icon: 'person_check',
  },
  {
    id: 'sunday',
    program: 'Sunday Schedule',
    note: 'Generally Closed.',
    icon: 'event_busy',
  },
];

export const WOMENS_FITNESS_HIGHLIGHTS: string[] = [
  'Dedicated Female Trainer',
  'Female Zumba Instructor',
  'Separate Ladies Changing Room',
  'Special Membership Discounts',
  'Personal Training',
  'Zumba & Yoga',
  'Group Fitness Activities',
  "Women's Day Special Programmes",
  'Personalised Fitness Guidance',
];

export const COMMUNITY_EVENTS_LIST: string[] = [
  'CrossFit Competitions',
  'Weight Training Competitions',
  'Bodybuilding Competitions',
  'Strength Assessments',
  'Fitness Challenges',
  'Trekking Activities',
  "Women's Day Celebrations",
  'Guest Speaker Sessions',
  'Motivational Events',
  'Republic Day Fitness Activities',
  'Navratri & Garba Celebrations',
  'Group Fitness Challenges',
  'Health & Fitness Awareness Programmes',
  'Special Member Engagement Activities',
];

export const COMMUNITY_EVENT_GALLERY: CommunityEvent[] = [
  {
    id: 'mens-day-2026',
    title: "World Men's Day 2026 Fitness Championships",
    frequencyOrType: 'Gym Competition',
    description: 'Competitive strength and fitness challenges celebrating consistency, discipline, and community achievements.',
    photo: '/assets/aistudio/campion_ea865cc6.PNG',
    photoLabel: 'World Men’s Day 2026 Winners & Trainers',
  },
  {
    id: 'trekking-expedition',
    title: 'Sahyadri Community Trekking Expeditions',
    frequencyOrType: 'Outdoor Activity',
    description: 'Group monsoon and weekend treks uniting members outdoors for endurance, camaraderie, and nature wellness.',
    photo: '/assets/aistudio/IMG_1062_625bb376.PNG',
    photoLabel: 'Dream Big Fitness Trekking Group',
  },
  {
    id: 'womens-wellness-talk',
    title: "Women's Day & Health Awareness Seminars",
    frequencyOrType: 'Guest Speaker Session',
    description: 'Expert-led sessions covering diabetes awareness, nutrition, and holistic wellness for women in Sanaswadi.',
    photo: '/assets/aistudio/session_1_0bfe288c.PNG',
    photoLabel: 'Guest Speaker Health Awareness Session',
  },
  {
    id: 'yoga-community',
    title: 'Morning & Community Yoga Gatherings',
    frequencyOrType: 'Mind-Body Community',
    description: 'Guided group yoga and breathwork sessions welcoming members of all ages and fitness levels.',
    photo: '/assets/aistudio/for_yoga_1_4d885daf.PNG',
    photoLabel: 'Group Yoga Session',
  },
  {
    id: 'festivals-garba',
    title: 'Republic Day, Navratri & Garba Celebrations',
    frequencyOrType: 'Festival Fitness',
    description: 'High-energy cultural fitness celebrations including Republic Day workouts and Navratri Garba evenings.',
    photo: '/assets/aistudio/session__2_30d124b1.PNG',
    photoLabel: 'Community Celebration Gathering',
  },
];

export const UPCOMING_FACILITIES: UpcomingFacility[] = [
  {
    id: 'spinning',
    name: 'Spinning Section',
    status: 'Coming Soon',
    description: 'Dedicated high-energy indoor cycling studio zone planned for group endurance sessions.',
    icon: 'pedal_bike',
  },
  {
    id: 'hyrox',
    name: 'HYROX Training',
    status: 'Planned',
    description: 'Structured functional race conditioning combining running intervals and functional workout stations.',
    icon: 'sprint',
  },
  {
    id: 'adv-crossfit',
    name: 'Advanced CrossFit Programmes',
    status: 'Coming Soon',
    description: 'Expanded progressive CrossFit programming and competitive WOD tracks for intermediate and advanced athletes.',
    icon: 'bolt',
  },
  {
    id: 'adv-tracking',
    name: 'Advanced Fitness Tracking',
    status: 'Planned',
    description: 'Enhanced digital performance benchmarking and longitudinal body composition tracking.',
    icon: 'query_stats',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  { id: 1, title: 'City-Standard Fitness Facilities', description: 'Modern infrastructure built right in Sanaswadi without city-commute hassle.', icon: 'apartment' },
  { id: 2, title: 'Affordable Membership Packages', description: 'Value-driven plans designed to make quality fitness accessible to everyone.', icon: 'payments' },
  { id: 3, title: 'Spacious Workout Environment', description: '22,000 sq. ft. dedicated workout floor across a 34,000+ sq. ft. facility.', icon: 'open_in_full' },
  { id: 4, title: 'Modern Imported Fitness Equipment', description: '50+ commercial machines including Realleader USA and Viva Fitness gear.', icon: 'precision_manufacturing' },
  { id: 5, title: 'Certified & Experienced Trainers', description: 'Team of 6 gym trainers and 2 Zumba instructors holding recognised certifications.', icon: 'workspace_premium' },
  { id: 6, title: 'Personalised Fitness Guidance', description: 'One-on-one coaching options and structured workout charts tailored to your goals.', icon: 'person_search' },
  { id: 7, title: "Dedicated Women's Fitness Support", description: 'Female Zumba instructor, dedicated female trainer support, ladies changing room, and special discounts.', icon: 'woman' },
  { id: 8, title: 'Fully Air-Conditioned Gym', description: 'Climate-controlled indoor floor for comfortable training year-round.', icon: 'ac_unit' },
  { id: 9, title: 'Free General Diet Guidance', description: 'Practical nutrition guidance included to complement your workouts.', icon: 'restaurant_menu' },
  { id: 10, title: 'Regular Fitness Assessments', description: 'In-house BMI and BCA monitoring to measure real progress.', icon: 'monitor_weight' },
  { id: 11, title: 'Professional Equipment Maintenance', description: 'Monthly preventive maintenance and regular machine upgrades.', icon: 'handyman' },
  { id: 12, title: 'Clean and Hygienic Environment', description: 'Full-time housekeeping staff ensuring clean equipment, mats, and lockers.', icon: 'clean_hands' },
  { id: 13, title: 'Spacious Vehicle Parking', description: '12,000+ sq. ft. parking area outside Mayuri Residency.', icon: 'local_parking' },
  { id: 14, title: 'Flexible Workout Timings', description: 'Convenient morning and evening slots across gym, Zumba, and Yoga.', icon: 'schedule' },
  { id: 15, title: 'Regular Fitness Events', description: 'Competitions, treks, and community events hosted every 3 months.', icon: 'emoji_events' },
  { id: 16, title: 'Supportive Fitness Community', description: '450+ active members motivating one another every day.', icon: 'diversity_1' },
  { id: 17, title: '2-Day Free Trial', description: 'Try the facility for two consecutive days with prior registration.', icon: 'verified_user' },
];

export const FREE_TRIAL_PROPOSED_TERMS: string[] = [
  'Available for new customers only.',
  'Prior registration is mandatory.',
  'Valid for two consecutive days.',
  'Available during regular gym operating hours.',
  'Personal training and customised diet plans are excluded.',
  'Proper workout attire and clean gym shoes are mandatory.',
  'Visitors must follow gym rules and safety instructions.',
  'Subject to management approval.',
];

export const GALLERY_CATEGORIES: string[] = [
  'All',
  'Gym Building',
  'Gym Entrance',
  'Reception',
  'Gym Interior',
  'Imported Equipment',
  'Cardio Section',
  'CrossFit Area',
  'Founder & Owner',
  'Gym Manager',
  'Staff Group',
  'Zumba',
  'Yoga',
  'BMI & BCA Machine',
  'Coffee & Protein Section',
  'Changing Rooms',
  'Fitness Competitions',
  'Trekking & Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-building',
    category: 'Gym Building',
    title: 'Mayuri Residency — 3rd Floor Facility',
    image: '/assets/aistudio/gym_outside_b11e6f42.PNG',
    alt: 'Dream Big Fitness building exterior at Mayuri Residency, Sanaswadi',
    isPlaceholder: false,
  },
  {
    id: 'gal-entrance',
    category: 'Gym Entrance',
    title: 'Illuminated DB Fitness Entrance & Wall Collages',
    image: '/assets/aistudio/office_eda78155.PNG',
    alt: 'Dream Big Fitness entrance with 3D logo signage and event collages',
    isPlaceholder: false,
  },
  {
    id: 'gal-reception',
    category: 'Reception',
    title: 'Reception Corridor & Gym Rules Board',
    image: '/assets/aistudio/reception_d7ca143f.jpeg',
    alt: 'Dream Big Fitness reception desk and illuminated hallway',
    isPlaceholder: false,
  },
  {
    id: 'gal-interior-main',
    category: 'Gym Interior',
    title: '12,000 Sq. Ft. Main Gym Workout Floor',
    image: '/assets/aistudio/machin_3_6b5ab4fd.PNG',
    alt: 'Wide view of Dream Big Fitness main gym floor with turf and machines',
    isPlaceholder: false,
  },
  {
    id: 'gal-interior-yoga-corridor',
    category: 'Gym Interior',
    title: 'Steam Room and Washroom Section',
    image: '/assets/aistudio/steamroom_0ca5fae8.jpeg',
    alt: 'Dream Big Fitness steam room and washroom section',
    isPlaceholder: false,
  },
  {
    id: 'gal-imported-1',
    category: 'Imported Equipment',
    title: 'Realleader USA Strength Machine & Mirror Hall',
    image: '/assets/aistudio/machine_1_0b13902b.PNG',
    alt: 'Imported Realleader USA strength equipment',
    isPlaceholder: false,
  },
  {
    id: 'gal-imported-2',
    category: 'Imported Equipment',
    title: 'Assisted Pull-Up, Dip & Cable Station',
    image: '/assets/aistudio/machine_2_34e04853.PNG',
    alt: 'Imported multi-station pull-up and dip equipment',
    isPlaceholder: false,
  },
  {
    id: 'gal-cardio',
    category: 'Cardio Section',
    title: 'Viva Fitness Treadmills & Spin Bikes',
    image: '/assets/aistudio/workout_ffcc0873.PNG',
    alt: 'Dedicated cardio section with commercial treadmills and spin bikes',
    isPlaceholder: false,
  },
  {
    id: 'gal-cardio-rower',
    category: 'Cardio Section',
    title: 'Air Rower Conditioning Zone',
    image: '/assets/aistudio/workout_1_8557576b.PNG',
    alt: 'Member training on air rowing machine at Dream Big Fitness',
    isPlaceholder: false,
  },
  {
    id: 'gal-crossfit',
    category: 'CrossFit Area',
    title: '10,000 Sq. Ft. CrossFit & Functional Turf Zone',
    image: '/assets/aistudio/for_yoga_2_f724acbe.PNG',
    alt: 'Group Yoga, Pranayama, and CrossFit conditioning area',
    isPlaceholder: false,
  },
  {
    id: 'gal-staff-group',
    category: 'Staff Group',
    title: 'Dream Big Fitness Core Team',
    image: '/assets/aistudio/team_4600d156.PNG',
    alt: 'Dream Big Fitness staff and trainers group photograph',
    isPlaceholder: false,
  },
  {
    id: 'gal-founder',
    category: 'Founder & Owner',
    title: 'Pa. Babasaheb Darekar — Founder & Owner',
    image: '/assets/aistudio/Babasaheb_Darekar_bbb0020d.jpg',
    alt: 'Pa. Babasaheb Darekar — Founder & Owner of Dream Big Fitness',
    isPlaceholder: false,
    rotateClass: 'object-top',
  },
  {
    id: 'gal-manager',
    category: 'Gym Manager',
    title: 'Harsh Darekar — Gym Manager',
    image: '/assets/aistudio/IMG_1593_64f0a2bb.PNG',
    alt: 'Harsh Darekar — Gym Manager of Dream Big Fitness',
    isPlaceholder: false,
    rotateClass: 'object-top',
  },
  {
    id: 'gal-zumba-studio',
    category: 'Zumba',
    title: 'Dedicated Zumba & Dance Studio',
    image: '/assets/aistudio/interior_2_7fbcf166.PNG',
    alt: 'Wooden-floor Zumba studio with hexagonal LED ceiling lighting',
    isPlaceholder: false,
  },
  {
    id: 'gal-zumba-batch',
    category: 'Zumba',
    title: 'High-Energy Zumba Class in Progress',
    image: '/assets/aistudio/zumba_3de28796.PNG',
    alt: 'Zumba fitness batch led by instructor at Dream Big Fitness',
    isPlaceholder: false,
  },
  {
    id: 'gal-yoga-1',
    category: 'Yoga',
    title: 'Group Yoga & Suryanamaskar Session',
    image: '/assets/aistudio/for_yoga_1_4d885daf.PNG',
    alt: 'Outdoor group yoga session hosted by Dream Big Fitness',
    isPlaceholder: false,
  },
  {
    id: 'gal-yoga-2',
    category: 'Yoga',
    title: 'Morning Pranayama & Meditation Batch',
    image: '/assets/aistudio/for_yoga_2_f724acbe.PNG',
    alt: 'Group seated yoga and meditation session',
    isPlaceholder: false,
  },
  {
    id: 'gal-bca',
    category: 'BMI & BCA Machine',
    title: 'Body Composition Analysis (BCA) & Supplement Rack',
    image: '/assets/aistudio/IMG_1092_648481ff.PNG',
    alt: 'Member undergoing Body Composition Analysis next to protein rack',
    isPlaceholder: false,
  },
  {
    id: 'gal-coffee',
    category: 'Coffee & Protein Section',
    title: 'Free Coffee Machine & Filtered Water Station',
    image: '/assets/aistudio/interior_4_d81444a6.PNG',
    alt: 'Coffee vending machine and hot/cold drinking water station',
    isPlaceholder: false,
    rotateClass: '-rotate-90 scale-125',
  },
  {
    id: 'gal-changing-2',
    category: 'Changing Rooms',
    title: '48-Unit Personal Lockers',
    image: '/assets/aistudio/gym_2_dcd12681.PNG',
    alt: 'Numbered personal lockers and seating bench',
    isPlaceholder: false,
    rotateClass: 'scale-150',
  },
  {
    id: 'gal-competitions',
    category: 'Fitness Competitions',
    title: "World Men's Day 2026 Awards & Champions",
    image: '/assets/aistudio/campion_ea865cc6.PNG',
    alt: "Dream Big Fitness World Men's Day 2026 competition winners",
    isPlaceholder: false,
  },
  {
    id: 'gal-trekking',
    category: 'Trekking & Events',
    title: 'Monsoon Sahyadri Trekking Expedition',
    image: '/assets/aistudio/IMG_1062_625bb376.PNG',
    alt: 'Dream Big Fitness members on community trekking expedition',
    isPlaceholder: false,
  },
  {
    id: 'gal-events-talk',
    category: 'Trekking & Events',
    title: "Women's Health & Diabetes Awareness Session",
    image: '/assets/aistudio/session_1_0bfe288c.PNG',
    alt: 'Community health seminar inside Dream Big Fitness',
    isPlaceholder: false,
  },
];

export const VIDEO_GALLERY_ITEMS: VideoGalleryItem[] = [
  {
    id: 'vid-intro',
    title: 'Gym Introduction Video',
    type: 'Gym Introduction Video',
    description: 'Walkthrough of Dream Big Fitness, Mayuri Residency, Sanaswadi — main floor, CrossFit zone, and amenities.',
    posterImage: '/assets/aistudio/office_eda78155.PNG',
  },
  {
    id: 'vid-cinematic',
    title: 'Gym Cinematic Tour Video',
    type: 'Gym Cinematic Video',
    description: 'High-energy look at our 50+ imported machines, cardio deck, Zumba studio, and morning/evening sessions.',
    posterImage: '/assets/aistudio/machin_3_6b5ab4fd.PNG',
  },
  {
    id: 'vid-testimonials',
    title: 'Member Testimonial Videos',
    type: 'Member Testimonial Video',
    description: 'Verified video feedback from Dream Big Fitness members (published with member consent).',
    posterImage: '/assets/aistudio/campion_ea865cc6.PNG',
    permissionNote: 'Publish genuine member videos only with prior consent.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: 'What are the gym opening hours?',
    answer:
      'Regular gym hours are Morning 5:00 AM – 10:00 AM and Evening 4:30 PM – 9:00 PM. Zumba and Yoga batches run 6:00 AM – 7:00 AM (Morning) and 7:00 PM – 8:00 PM (Evening). The gym is generally closed on Sundays, and festival schedules are subject to management announcements.',
  },
  {
    id: 2,
    question: 'Is a 2-day free trial available?',
    answer:
      'Yes. A 2-Day Free Trial is available for new customers with mandatory prior registration. It is valid for two consecutive days during regular gym hours (excluding personal training and customised diet plans), subject to gym dress code, safety rules, and management approval.',
  },
  {
    id: 3,
    question: 'Do you provide personal training?',
    answer:
      'Yes, one-on-one Personal Training is available with certified Male and Female coaching options according to trainer availability and appointment. Please submit an enquiry or contact us on WhatsApp for current personal training fees and slots.',
  },
  {
    id: 4,
    question: 'Are female trainers available?',
    answer:
      'Yes. Dream Big Fitness supports women members with female coaching support, a certified female Zumba instructor (Divya Konde), female personal training guidance, and a dedicated Women’s Fitness programme. Additional female trainer profile details will be updated once confirmed by management.',
  },
  {
    id: 5,
    question: 'Do you provide Zumba classes?',
    answer:
      'Yes. Dedicated Zumba batches run every Morning (6:00 AM – 7:00 AM) and Evening (7:00 PM – 8:00 PM) in our dedicated Zumba and dance studio.',
  },
  {
    id: 6,
    question: 'Are yoga classes available?',
    answer:
      'Yes. Guided Yoga batches are available in both Morning (6:00 AM – 7:00 AM) and Evening (7:00 PM – 8:00 PM) slots.',
  },
  {
    id: 7,
    question: 'Is parking available?',
    answer:
      'Yes. We offer 12,000+ sq. ft. of spacious vehicle parking outside Mayuri Residency for both two-wheelers and four-wheelers.',
  },
  {
    id: 8,
    question: 'Do you provide general diet guidance?',
    answer:
      'Yes. Free general diet guidance is included to help members build healthier daily eating habits alongside their workouts.',
  },
  {
    id: 9,
    question: 'Do you provide customised diet plans?',
    answer:
      'Yes. Paid customised diet plans tailored to individual fitness goals and assessments are available. Please contact reception or message us on WhatsApp for pricing.',
  },
  {
    id: 10,
    question: 'What membership plans are available?',
    answer:
      'We offer Monthly, Quarterly, Half-Yearly, and Yearly gym memberships, Personal Training packages, and Group Fitness options with no separate registration charges. Because public pricing is pending management confirmation, please click Enquire Now or WhatsApp for Pricing to receive current fee details and applicable offers.',
  },
  {
    id: 11,
    question: 'Is there a separate ladies changing room?',
    answer:
      'Yes. We provide separate Ladies and Gents changing rooms along with personal lockers and dedicated shoe racks.',
  },
  {
    id: 12,
    question: 'Where is Dream Big Fitness located?',
    answer:
      'Dream Big Fitness (M/S DREAMBIG FITNESS) is located at Third Floor, Mayuri Residency, Grampanchayat Road, Sanaswadi, Shirur, Pune, Maharashtra – 412208, India. You can use the Get Directions button anywhere on this site to open our exact Google Maps location.',
  },
];

export const FITNESS_GOALS_OPTIONS = [
  'Weight Loss',
  'Weight Gain',
  'Muscle Building',
  'Strength Training',
  'General Fitness',
  'Improve Stamina',
  'Other',
] as const;

export const MEMBERSHIP_OPTIONS = [
  'Monthly',
  'Quarterly',
  'Half-Yearly',
  'Yearly',
  'Personal Training',
  'Group Fitness',
  'Free Trial',
] as const;

export const PREFERRED_TIMINGS = ['Morning', 'Evening'] as const;

export const REFERRAL_SOURCES = [
  'Instagram',
  'Facebook',
  'YouTube',
  'Google',
  'Friends & Family',
  'Walk-In',
  'Other',
] as const;

export interface CountryPhoneCode {
  code: string;
  label: string;
}

export const COUNTRY_PHONE_CODES: CountryPhoneCode[] = [
  {code: '+91', label: '+91 (IN)'},
  {code: '+1', label: '+1 (US/CA)'},
  {code: '+44', label: '+44 (UK)'},
  {code: '+971', label: '+971 (UAE)'},
  {code: '+966', label: '+966 (SA)'},
  {code: '+61', label: '+61 (AU)'},
  {code: '+65', label: '+65 (SG)'},
  {code: '+974', label: '+974 (QA)'},
  {code: '+968', label: '+968 (OM)'},
  {code: '+965', label: '+965 (KW)'},
  {code: '+49', label: '+49 (DE)'},
  {code: '+33', label: '+33 (FR)'},
  {code: '+977', label: '+977 (NP)'},
  {code: '+94', label: '+94 (LK)'},
  {code: '+880', label: '+880 (BD)'},
];
