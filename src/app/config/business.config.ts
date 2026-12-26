export interface EmailConfig {
  /**
   * Confirmed primary email address for Dream Big Fitness:
   * dreambigfitness2022@gmail.com
   */
  confirmedPrimaryEmail: string;
  alternateEmailOnFile: string;
  isEmailConfirmedByManagement: boolean;
}

export interface FirebaseIntegrationConfig {
  /**
   * Set enabled: true and populate firebaseConfig once Firebase project
   * credentials are provisioned. Never commit private service account keys.
   */
  enabled: boolean;
  collectionName: string;
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

export interface AnalyticsIntegrationConfig {
  googleAnalyticsMeasurementId: string;
  googleSearchConsoleVerified: boolean;
  metaPixelId: string;
  googleReviewsPlaceId: string;
  googleReviewsApiConfigured: boolean;
}

export interface VerifiedGoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
}

export const BUSINESS_CONFIG = {
  businessName: 'Dream Big Fitness',
  legalEnterpriseName: 'M/S DREAMBIG FITNESS',
  unitName: 'DREAMBIG FITNESS',
  tagline: 'Better Results. Better Choices. A Stronger You.',
  establishedYear: 2021,
  incorporationDate: '28 December 2021',
  founderOwner: 'Pa. Babasaheb Darekar',
  gymManager: 'Harsh Darekar',
  category: 'Fitness & Wellness',
  branches: 1,
  coreEmployees: 14,
  proposedDomain: 'dreambigfitness.in',
  logoPath: '/assets/aistudio/Dreambig_Fitness__1ee97ac7.PNG',

  contact: {
    phoneDisplay: '+91 9130979799',
    phoneHref: 'tel:+919130979799',
    whatsappNumber: '919130979799',
    whatsappBaseUrl: 'https://wa.me/919130979799',
    addressLines: [
      'Third Floor, Mayuri Residency,',
      'Grampanchayat Road, Sanaswadi,',
      'Shirur, Pune, Maharashtra – 412208, India.',
    ],
    fullAddress:
      'Third Floor, Mayuri Residency, Grampanchayat Road, Sanaswadi, Shirur, Pune, Maharashtra – 412208, India.',
    googleMapsUrl: 'https://share.google/RQl9796fPfO1KhJSL',
  },

  email: {
    confirmedPrimaryEmail: 'dreambigfitness2022@gmail.com',
    alternateEmailOnFile: '',
    isEmailConfirmedByManagement: true,
  } satisfies EmailConfig,

  social: {
    instagram: 'https://www.instagram.com/dreambigfitness235/',
    facebook: 'https://www.facebook.com/share/1FQoPjkp8W/',
    youtube: 'https://youtube.com/@dreambigfitness-e3k',
    linkedinPlaceholder: 'https://www.linkedin.com/company/dream-big-fitness/',
  },

  /**
   * IMPORTANT PRICING REQUIREMENT:
   * Public display of membership fees is pending management confirmation.
   * Set showMembershipPrices to true only after management confirms public fees.
   */
  pricing: {
    showMembershipPrices: false,
    currencySymbol: '₹',
    noRegistrationChargesNote: 'No separate registration charges.',
    managementApprovalNote:
      'Membership fees are subject to applicable offers and management approval.',
  },

  googleReviews: {
    rating: '4.9',
    maxRating: '5',
    totalReviews: 168,
    asOfDate: '29 November 2026',
    googleBusinessProfileUrl: 'https://share.google/RQl9796fPfO1KhJSL',
    /**
     * Add only real, management-verified Google Review excerpts here
     * or connect Google Places API when enabled. Never add fabricated reviews.
     */
    featuredGoogleReviews: [] as VerifiedGoogleReview[],
  },

  /**
   * Editable Festival Timings Announcement
   */
  festivalAnnouncement: {
    title: 'Festival & Public Holiday Schedule',
    message:
      'Festival opening and closing timings are announced by Dream Big Fitness management prior to each occasion. Please check with reception or message us on WhatsApp before visiting on festival days.',
    lastUpdatedNote: 'Subject to management announcements',
  },

  firebase: {
    enabled: false,
    collectionName: 'enquiries',
    apiKey: '',
    authDomain: '',
    projectId: '',
    appId: '',
  } satisfies FirebaseIntegrationConfig,

  integrations: {
    googleAnalyticsMeasurementId: '',
    googleSearchConsoleVerified: false,
    metaPixelId: '',
    googleReviewsPlaceId: '',
    googleReviewsApiConfigured: false,
  } satisfies AnalyticsIntegrationConfig,
};

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
