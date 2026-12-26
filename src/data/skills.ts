export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: ["PHP 8.5", "JavaScript (Node.js)"],
  },
  {
    label: "Frameworks",
    items: ["Laravel 13", "Express 5"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "SQLite", "Sequelize"],
  },
  {
    label: "APIs & auth",
    items: [
      "REST API design",
      "OpenAPI 3.0.3",
      "Swagger UI",
      "Laravel Sanctum",
      "JWT",
      "Rate limiting",
    ],
  },
  {
    label: "Testing",
    items: ["PHPUnit 12", "Jest", "Supertest"],
  },
  {
    label: "Media & tooling",
    items: ["Image upload validation", "Git", "GitHub"],
  },
];
