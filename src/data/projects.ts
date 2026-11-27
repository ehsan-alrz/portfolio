export interface Project {
  slug: string;
  title: string;
  category: string;
  stack: string[];
  summary: string;
  challenge: string;
  architecture: string;
  outcomes: string[];
  repoUrl: string;
}

export const projects: Project[] = [
  {
    slug: 'moalem-service-marketplace',
    title: 'Moalem — Service Marketplace Platform',
    category: 'Full-Stack · Laravel REST API & Flutter Mobile',
    stack: [
      'PHP',
      'Laravel',
      'Laravel Sanctum',
      'PostgreSQL',
      'Flutter',
      'Dart',
      'Dio',
      'FCM',
      'PHPUnit',
      'Scribe',
    ],
    summary:
      'End-to-end service marketplace connecting customers and service providers across service discovery, requests, offers, bookings, messaging, notifications, reviews, payments/invoices, and admin workflows.',
    challenge:
      'Coordinating multi-role workflows across customers, providers, and administrators while keeping business logic decoupled and enforcing strict credential and security hygiene.',
    architecture:
      'Layered Laravel API separating Controllers, Form Requests, API Resources, Policies, Models, Actions, and Services with Sanctum auth and Scribe docs, consumed by a Flutter mobile app using Dio, Secure Storage, and FCM.',
    outcomes: [
      'Automated backend test suite verified with PHPUnit (php artisan test).',
      'Dedicated customer and provider mobile workflows with push/in-app notifications.',
      'Strict repository security excluding secrets, Firebase credentials, and signing keys.',
    ],
    repoUrl: 'https://github.com/ehsan-alrz/moalem-service-marketplace',
  },
];