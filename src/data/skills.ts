export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "SQL", "Go", "TypeScript", "JavaScript", "C", "C++"],
  },
  {
    title: "Cloud & AWS",
    skills: [
      "Lambda",
      "S3",
      "EC2",
      "SNS",
      "SQS",
      "DynamoDB",
      "Step Functions",
      "API Gateway",
      "CloudFormation",
      "CloudWatch",
      "Boto3",
    ],
  },
  {
    title: "Frameworks",
    skills: ["Spring Boot", "Next.js", "React", "FastAPI", "Django", "Express"],
  },
  {
    title: "Tools & Practices",
    skills: [
      "REST APIs",
      "WebSockets",
      "OpenAPI / AsyncAPI",
      "Kubernetes",
      "GitHub Actions",
      "MariaDB",
      "PostgreSQL",
      "OpenTelemetry",
      "RabbitMQ",
      "AI tool calling",
      "Mabl E2E",
      "Linux",
      "Git",
      "Microservices",
    ],
  },
];
