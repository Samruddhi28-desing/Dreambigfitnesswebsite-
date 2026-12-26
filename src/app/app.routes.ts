import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Dream Big Fitness | Gym, CrossFit, Zumba & Yoga in Sanaswadi, Pune',
    loadComponent: () =>
      import('./pages/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'about',
    title: 'About Us, Vision & Mission | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/about-page/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'womens-fitness',
    title: "Women's Fitness | Dream Big Fitness",
    loadComponent: () =>
      import('./pages/womens-fitness-page/womens-fitness-page').then(
        (m) => m.WomensFitnessPage
      ),
  },
  {
    path: 'services',
    title: 'Fitness Services & Programs | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/services-page/services-page').then((m) => m.ServicesPage),
  },
  {
    path: 'facilities',
    title: 'Gym Facilities & Amenities | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/facilities-page/facilities-page').then(
        (m) => m.FacilitiesPage
      ),
  },
  {
    path: 'trainers',
    title: 'Management & Certified Trainers | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/trainers-page/trainers-page').then((m) => m.TrainersPage),
  },
  {
    path: 'membership',
    title: 'Membership Plans & Offers | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/membership-page/membership-page').then(
        (m) => m.MembershipPage
      ),
  },
  {
    path: 'timings',
    title: 'Gym & Batch Timings | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/timings-page/timings-page').then((m) => m.TimingsPage),
  },
  {
    path: 'why-choose',
    title: 'Why Choose Dream Big Fitness | 17 Reasons to Join',
    loadComponent: () =>
      import('./pages/why-choose-page/why-choose-page').then(
        (m) => m.WhyChoosePage
      ),
  },
  {
    path: 'events',
    title: 'Events & Community Activities | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/events-page/events-page').then((m) => m.EventsPage),
  },
  {
    path: 'gallery',
    title: 'Photo Gallery | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/gallery-page/gallery-page').then((m) => m.GalleryPage),
  },
  {
    path: 'videos',
    title: 'Video Gallery | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/videos-page/videos-page').then((m) => m.VideosPage),
  },
  {
    path: 'reviews',
    title: 'Member Reviews & Google Rating | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/reviews-page/reviews-page').then((m) => m.ReviewsPage),
  },
  {
    path: 'free-trial',
    title: '2-Day Free Trial | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/free-trial-page/free-trial-page').then(
        (m) => m.FreeTrialPage
      ),
  },
  {
    path: 'contact',
    title: 'Contact & Enquiry | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/contact-page/contact-page').then((m) => m.ContactPage),
  },
  {
    path: 'faq',
    title: 'Frequently Asked Questions | Dream Big Fitness',
    loadComponent: () =>
      import('./pages/faq-page/faq-page').then((m) => m.FaqPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
