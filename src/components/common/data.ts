export const intro = {
  name: "Yash Jain",
  role: "Software Developer 2 - Tech Lead",
  mobile: "+919810139321",
  email: "jyashjain20@gmail.com",
  linkedin: "www.linkedin.com/in/yashjain99",

  // location: "Delhi, India",
  experience: [
    { type: "Total Experience", years: "4.5 years" },
  ],
  // social: [
  //   ["linkedin", "https://www.linkedin.com/in/yashjain99"],
  //   ["github", "https://github.com/yashjain99"],
  // ],
  photo:
    "../../../src/passport_photo_yash.JPG",
  about: {
    title: "Summary",
    description: `Dynamic Software Developer with 4.5+ years of experience in scalable backend and frontend solutions, specializing in Java, Spring Boot, PostgreSQL and Typescript. Proven leader in driving technical excellence and innovation with a passion for continuous learning.`,
  },
  // objective: {
  //   title: "Career Objective",
  //   description:
  //     // "Eager to cultivate a high level of expertise in software development technologies with a particular focus on mastering JavaScript, TypeScript, React, Node.js, Java, and diverse technologies. To bridge the gap between front-end and back-end, gaining expertise in both while delivering innovative solutions. My goal is to continually expand my skill set, becoming a versatile Software Developer who can tackle complex challenges and contribute to cutting-edge projects.",
  //     `Eager to excel in software development, specializing in Java, JavaScript, TypeScript, React and Node.js. 
  //     Bridging the gap between front-end and back-end, I strive to create innovative solutions. 
  //     My goal is to continuously expand my skills, evolving into a versatile Software Developer capable of tackling intricate challenges and contributing to cutting-edge projects.`
  // },
};

export const skills = {
  technical: {
    // title: "Technical Expertise",
    // items: [
    //   { name: "Java", rating: 4.5 },
    //   { name: "JavaScript", rating: 4.25 },
    //   { name: "HTML5", rating: 4 },
    //   { name: "CSS", rating: 3.5 },
    //   { name: "React", rating: 4 },
    //   { name: "Node JS", rating: 4 }
    // ],
  },
  exposure: {
    title: "Technical Skills",
    items: [
      "Java Spring Boot",
      "PostgreSQL",
      "Mongo DB",
      "Elastic Search",
      "Docker",
      "Redis",
      "Javascript",
      "Typescript",
      "Node",
      "React",
      "Zustand",
      "React Query",
      "Git",
      "Jira"
    ],
  },
  methodology: {
    title: "Soft Skills",
    items: [
      "Communication", "Mentorship", "Leadership", "Teamwork", "Problem solving"
    ],
  },
  tools: {
    // title: "Tools",
    // items: ["Git", "Postman", "Figma", "Jira", "Confluence", "Redis Insight", "Kibana"],
  },
};

export const experience = {
  title: "Work Experience",
  companies: [
    {
      name: "Salesken.ai",
      role: "Software Developer 2 - Tech Lead",
      years: "January 2024 - present",
      expYears: "1.8 years",
      description: [
        `
          <li>Led a team of 7 engineers to architect and deliver Version 3 of Salesken’s Conversation AI platform, optimizing for scalability and reliability.</li>
          <li>Spearheaded backend development using Spring and Hibernate, enhancing system performance and scalability using microservices architecture and RESTful APIs.</li>
          <li>Engineered telephony connectors and implemented Call Detail Records (CDR) integration for providers such as Twilio, in-house Asterisk, Vodafone, and Plivo.</li>
          <li>Drove security initiatives resulting in SCRUT, ISO, SOC 2, and GDPR certifications.</li>
          <li>Optimized PostgreSQL queries, threads, caching, partitions, and connection handling for peak data efficiency.</li>
          <li>Enforced robust CI/CD pipelines using GitHub Actions, leveraging container orchestration with Kubernetes on Azure to achieve zero-downtime deployments across all production environments.</li>
        `
      ],
    },
    {
      name: "Salesken.ai",
      role: "Software Developer",
      years: "August 2022 - December 2023",
      expYears: "1.5 years",
      description: [
        `
          <li>Drove UI/UX improvements through close collaboration with designers, enhancing product usability for end users.</li>
          <li>Built scalable backend systems with Java Spring Boot, JSP pages, and multi-theme CSS frameworks to create visually appealing applications.</li>
          <li>Applied high-performance data caching using Redis.</li>
          <li>Led migration of reporting APIs from Elasticsearch to PostgreSQL, including microservice ownership, schema design, partitioning, and advanced optimization.</li>
          <li>Guided junior developers through best engineering practices and conducted code reviews to maintain code quality.</li>
          <li>Enhanced browser extensions with Auth0 authentication integration, enabling seamless calling capabilities from CRM platforms.</li>
        `
      ],
    },
    {
      name: "Salesken.ai",
      role: "Frontend Engineer",
      years: "April 2021 - July 2022",
      expYears: "1.4 years",
      description: [
        `
          <li>Developed interactive dashboards using React and Redux, empowering more than 250 sales representatives for rapid data-driven decision making and reducing report turnaround time.</li>
          <li>Streamlined customer onboarding workflows, decreasing drop-off rates and boosting conversion metrics.</li>
          <li>Created internal portal to enhance efficiency for Product Support and Customer Success teams.</li>
          <li>Developed Salesken browser extensions on Chrome and Firefox, upgrading UI, authentication, and CRM/dialer integration.</li>
        `
      ],
    }
  ],
};

export const achievements = {
  keyProjects: {
    // title: "Education",
    // items: [
    //   "Prevented millions of dollars in state sales tax undercharges by initiating tests that revealed a bug in a new release of shopping cart software.",
    //   "Isolated previously undiscovered flaw in price checking tool resulting in more competitive pricing and a 20 percent increase in revenue.",
    //   "Implemented automated testing tools spawning more diligent levels of regression testing, negative testing, error/bug retests and usability.",
    //   "Prevented millions of dollars in state sales tax undercharges by initiating tests that revealed a bug in a new release of shopping cart software.",
    // ],
  },
  certificates: {
    title: "Certifications",
    items: [
      "<strong>Full Stack Web Development</strong> course from Masai School",
      "<strong>Java Expert</strong> course from Ducat",
      "<strong>Python for Data Science</strong> course from Allsoft Solutions"
    ],
  },
};

export const education = {
  title: "Education",
  items: [
    {
      institution: "Maharshi Dayanand University",
      years: "2016 - 2020",
      grade: "",
      degree: "B.tech (Computer Science Engineering)"
    },{
      institution: "Lovely Public Sr. Sec. School",
      years: "2014 - 2016",
      grade: "",
      degree: "High School"
    }
  ],
};
