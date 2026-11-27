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
  {
    slug: 'brain-tumour-detection',
    title: 'Brain Tumour Detection — MRI AI & Full-Stack Showcase',
    category: 'Applied AI & Computer Vision · Full-Stack Web App',
    stack: [
      'Python',
      'Deep Learning',
      'OpenCV',
      'NumPy',
      'Scikit-learn',
      'Full-Stack Web',
      'REST API',
    ],
    summary:
      'End-to-end medical imaging system combining a deep learning brain tumour detection model trained on MRI scans with an interactive full-stack web application (frontend & backend) for real-time inference and presentation.',
    challenge:
      'Standardizing heterogeneous MRI scans across 6,000 images, preventing overfitting through targeted data augmentation and resizing, and serving model predictions cleanly inside a responsive web interface.',
    architecture:
      'Image preprocessing and augmentation pipeline built with OpenCV, NumPy, and Scikit-learn feeding a deep learning classifier, wrapped in a backend inference service connected to a user-facing web frontend for scan upload and result visualization.',
    outcomes: [
      'Achieved ~98% confidence/accuracy on the held-out test dataset across 6,000 processed MRI images.',
      'Delivered a complete full-stack web showcase bridging offline model training with interactive browser-based inference.',
      'Built as an applied research and engineering showcase demonstrating reproducible preprocessing and deployment.',
    ],
    repoUrl: 'https://github.com/ehsan-alrz/BrainTumourDetection',
  },
];