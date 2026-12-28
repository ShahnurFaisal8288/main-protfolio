// Edit your details here. You don't need to touch other files.
export const me = {
  name: "Md Shahnur Faisal Khan",
  role: "Laravel backend developer",
  intro: "Backend developer with 3.5+ years of experience building secure, scalable web applications. I focus on clean architecture, reliable APIs and database performance, and I write code that teams can maintain and grow.",
  email: "mdshahnurfaisal@gmail.com",
  phone: "",      // add to show it publicly
  photo: "",      // put photo.jpg in /public, then write "/photo.jpg"
  cv: "",         // put cv.pdf in /public, then write "/cv.pdf"
  location: "Dhaka, Bangladesh",
  github: "https://github.com/ShahnurFaisal8288",
  linkedin: "https://linkedin.com/in/shahnur-faisal-khan",
};

export const stats = [
  ["50K+", "active users on applications I work on"],
  ["40%", "faster page loads after query optimisation"],
  ["10K+", "emails a day through a Redis queue I built"],
  ["75%", "test coverage with PHPUnit and Pest"],
];

export const projects = [
  { title: "Software company CRM", tech: "Laravel 12, PostgreSQL, Livewire, JavaScript",
    text: "Built a CRM now used daily at Qsoft: support tickets, developer and QA workflow, requirement documents and project reports." },
  { title: "Microfinance loan applications", tech: "Laravel 11, PostgreSQL, Livewire",
    text: "Part of a team building loan-management apps for a large microfinance organisation: custom REST APIs, loan dashboards, application tracking, filtering and search." },
  { title: "Garments ERP", tech: "Laravel, PHP, PostgreSQL",
    text: "Part of a team developing an ERP for a garments business: new features, client feedback cycles and live-system fixes." },
  { title: "Property management system", tech: "Laravel, MySQL, Bootstrap",
    text: "Manages properties, tenants, rent and payments, with owner reports and role-based access." },
];

export const skills = {
  Backend: "PHP 8, Laravel 9–13, OOP, MVC, SOLID, Eloquent, task scheduling",
  "APIs and security": "REST APIs, Sanctum, JWT, role-based access, SMS, payment and map integrations",
  "Data and queues": "MySQL, PostgreSQL, query optimisation, Redis",
  Frontend: "JavaScript, React, Livewire, Bootstrap, jQuery, HTML, CSS",
  "Testing and tools": "PHPUnit, Pest, Git, GitHub, GitLab, Bitbucket, Postman, Composer, Vite",
};

export const jobs = [
  { title: "Software Developer", place: "Qsoft Precise Assistance, Dhaka", when: "Nov 2024 – Present",
    points: ["Develop and maintain enterprise Laravel applications.", "Built the in-house CRM used company-wide.", "Design REST APIs for mobile apps and third-party services.", "Built admin dashboards with role-based access."] },
  { title: "Junior Developer", place: "Iclcle Corporation, Dhaka", when: "May 2023 – Oct 2024",
    points: ["Developed a custom CRM in Laravel.", "Built JWT-secured APIs for a mobile app.", "Integrated SMS, payment and mapping services.", "Built reporting with PDF export and image uploads."] },
];

export const roles = [
  "Laravel backend developer",
  "REST API designer",
  "Database performance tuner",
  "Clean, tested code writer",
];
