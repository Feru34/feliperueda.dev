/**
 * Structured, language-independent profile data.
 * All human-readable copy lives in src/i18n/dictionaries/<locale>.json —
 * this file only holds facts: names, dates, links and tech tags.
 */

export const profile = {
  name: "Felipe Rueda Rivera",
  firstName: "Felipe",
  email: "feliperuedarivera10@gmail.com",
  location: "Bogotá, Colombia",
  photo: "/assets/images/profile/foto-perfil-2026-12.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/feliperuedarivera",
    github: "https://github.com/Feru34",
    cv: "/assets/docs/felipe-rueda-cv.pdf",
  },
} as const;

export type SkillGroupKey = "cloud" | "ai" | "databases" | "programming" | "web";

export const skillGroups: { key: SkillGroupKey; items: string[] }[] = [
  {
    key: "cloud",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "AWS ECS",
      "AWS RDS",
      "IAM",
      "CloudWatch",
      "Route 53",
      "AWS DMS",
      "Docker",
      "Linux",
      "Git",
      "GitHub Actions",
    ],
  },
  {
    key: "ai",
    items: ["OpenAI API", "RAG", "TensorFlow", "PyTorch", "Prompt Engineering"],
  },
  {
    key: "databases",
    items: ["PostgreSQL", "MySQL", "Oracle SQL", "MongoDB", "Firebase"],
  },
  {
    key: "programming",
    items: ["Python", "Java (Spring Boot)", "JavaScript", "TypeScript"],
  },
  {
    key: "web",
    items: ["Microservices", "REST APIs", "Flask", "ETL Pipelines", "Angular", "React", "Node.js"],
  },
];

export type ExperienceKey =
  | "global66"
  | "uniandesRag"
  | "finidian"
  | "managementSolutions"
  | "uniandesTA";

export type ExperienceEntry = {
  key: ExperienceKey;
  company: string;
  tech: string[];
  /** Official site of the employer; the company name links here. */
  url?: string;
  /** Extra related link shown under the highlights (e.g. the product built). */
  extraLink?: { label: string; href: string };
};

export const experience: ExperienceEntry[] = [
  {
    key: "global66",
    company: "Global66",
    tech: ["AWS", "Java", "Spring Boot"],
    url: "https://www.global66.com",
  },
  {
    key: "uniandesRag",
    company: "Universidad de los Andes",
    tech: ["Python", "Flask", "RAG", "LLMs", "REST APIs"],
    url: "https://uniandes.edu.co",
    extraLink: { label: "platypus.uniandes.edu.co", href: "https://platypus.uniandes.edu.co/" },
  },
  {
    key: "finidian",
    company: "Finidian",
    tech: ["AWS", "PostgreSQL", "MongoDB", "Microservices", "CI/CD"],
    url: "https://app.finidian.com",
  },
  {
    key: "managementSolutions",
    company: "Management Solutions",
    tech: ["AWS", "Java Spring Boot", "Angular", "Python", "Flask", "OpenAI API", "ETL"],
    url: "https://www.managementsolutions.com",
  },
  {
    key: "uniandesTA",
    company: "Universidad de los Andes",
    tech: ["Python", "Flask", "MySQL", "REST APIs", "Pandas", "Matplotlib"],
    url: "https://uniandes.edu.co",
  },
];

export type ProjectKey = "moirai" | "andestrack" | "ragAnalyzer" | "riskPlatform";

export const projects: { key: ProjectKey; tech: string[]; link?: string; repo?: string }[] = [
  {
    key: "moirai",
    tech: ["Flutter", "Python", "TypeScript", "PostgreSQL", "Monte Carlo"],
    link: "https://moirai.uo.ar/",
    repo: "https://github.com/platanus-hack/platanus-hack-26-co-team-37",
  },
  {
    key: "andestrack",
    tech: ["Django", "MySQL", "Garmin API", "Gunicorn", "Linux"],
    // Permanent handle of the thesis in Uniandes' Séneca repository
    link: "https://hdl.handle.net/1992/76147",
  },
  {
    key: "ragAnalyzer",
    tech: ["Python", "Flask", "OpenAI API", "RAG"],
  },
  {
    key: "riskPlatform",
    tech: ["AWS", "Java Spring Boot", "Angular", "Python", "ETL"],
  },
];

export const spokenLanguages: { code: string; levelKey: "native" | "b2" | "b1" }[] = [
  { code: "es", levelKey: "native" },
  { code: "en", levelKey: "b2" },
  { code: "fr", levelKey: "b2" },
  { code: "de", levelKey: "b1" },
];

export type CertificationKey = "awsCloudPractitioner" | "nvidiaAnomalyDetection";

export type Certification = {
  key: CertificationKey;
  /** Image of the certificate itself; the card preview links to it. */
  image: { src: string; width: number; height: number };
  /** Issuer's public verification page. */
  verifyUrl: string;
  /** Shown when verification needs a code typed in (AWS). */
  credentialId?: string;
  linkedinPost?: string;
};

export const certifications: Certification[] = [
  {
    key: "awsCloudPractitioner",
    image: { src: "/assets/docs/certificado-aws-cloud-practitioner.webp", width: 1600, height: 1237 },
    verifyUrl: "https://aws.amazon.com/verification",
    credentialId: "7b688d8115064e05bddaa3559f648c7c",
  },
  {
    key: "nvidiaAnomalyDetection",
    image: { src: "/assets/docs/certificado-nvidia-anomaly-detection.webp", width: 1600, height: 1318 },
    verifyUrl: "https://learn.nvidia.com/certificates?id=J4uH4-NmSNSj3MpYtZy8Hw",
    linkedinPost: "https://www.linkedin.com/feed/update/urn:li:activity:7511535060022452224/",
  },
];
