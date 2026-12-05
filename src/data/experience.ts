export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tech: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Evertz Microsystems",
    role: "Software Development Engineer II",
    period: "Oct 2025 to Dec 2026",
    highlights: [
      "Designed the integration between the job orchestrator and Kubernetes workers. Migrated 6+ legacy workflows and extended the execution contract to carry job configuration.",
      "Implemented asynchronous lifecycle tracking for 100 to 500 concurrent jobs. Callbacks, dedicated message channels, and correlation IDs kept job status consistent across services.",
      "Led delivery of the Mediator Bin List workflow from the WebSocket API and frontend integration through automated validation and customer demos.",
      "Authored 229 Mabl workflows that ran on every deployment, expanding regression coverage across product and service integrations.",
      "Standardized shared AWS event schemas and upgraded Python services to Marshmallow v4 to resolve cross-service event-processing inconsistencies.",
    ],
    tech: ["Python", "Java", "Spring Boot", "WebSockets", "Kubernetes", "Mabl"],
  },
  {
    company: "Evertz Microsystems",
    role: "Software Development Engineer I",
    period: "Sep 2023 to Sep 2025",
    highlights: [
      "Owned the multi-tenant Python Tag Service across API design, DynamoDB modeling, deployments, monitoring, and production support. The service handled millions of requests per month.",
      "Built an S3, SNS, SQS, and Lambda pipeline for tag and resource registration with payload validation, retries, and dead-letter queues. Returned S3 references for large batch results.",
      "Delivered Step Functions workflows for asset and timeline registration. Added selective asset retrieval and batch deletion for up to 500 assets per request, with separate controls for derived renditions and source media.",
      "Improved production reliability with shared OpenAPI and AsyncAPI contracts, centralized error handling, automated alerts, and thread-safe S3 client initialization.",
      "Added electronic program guide data and export for channel shows. Set up GitHub Actions deployment pipelines.",
    ],
    tech: [
      "Python",
      "Boto3",
      "AWS Lambda",
      "S3",
      "SNS",
      "SQS",
      "DynamoDB",
      "Step Functions",
      "GitHub Actions",
      "OpenAPI/AsyncAPI",
    ],
  },
  {
    company: "Evertz Microsystems",
    role: "Student Software Development Engineer",
    period: "Feb 2023 to Aug 2023",
    highlights: [
      "Built Python and AWS Lambda APIs for media metadata retrieval, tag management, and metadata deletion.",
      "Added authorization, request validation, and error handling for downstream service calls.",
    ],
    tech: ["Python", "AWS Lambda", "API Gateway", "S3", "DynamoDB", "REST APIs"],
  },
];

export interface Activity {
  org: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

export const activities: Activity[] = [
  {
    org: "JSS-Quanta",
    role: "Embedded & Web Developer",
    period: "Oct 2019 to Jul 2023",
    description:
      "As Embedded & Web Developer for JSS-Quanta, my college's official ECE society, I led hands-on technical outreach and built the tools the club ran on. I ran 5 workshops and 3 orientation programs that engaged 600+ students in IoT and machine learning, mentored juniors, and developed the society's official website plus embedded projects using Arduino, NodeMCU, RFID and IoT systems.",
    tech: ["JavaScript", "Python", "Arduino", "NodeMCU", "RFID", "IoT"],
  },
];

export const education = {
  school: "JSS Academy of Technical Education, Noida",
  degree: "B.Tech in Electronics & Communication Engineering",
  period: "2019 to 2023",
  score: "8.17 CGPA",
};
