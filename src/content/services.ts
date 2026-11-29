import type { Service } from "./types";

// "The ways I can help you" cards. Each card gets the old site's pastel
// background by position (ServicesGrid); the old mix of template SVG and PNG
// icons is replaced by one lucide set (see ServiceIcon in types.ts).
export const services: Service[] = [
  {
    title: "Full Stack Developer",
    icon: "layers",
    description:
      "As a full stack developer skilled in Flutter, Java, REST API, and MySQL, I specialize in building cross-platform mobile applications and robust backend systems. My expertise spans from designing intuitive user interfaces with Flutter to implementing scalable backend solutions using Java and REST API integration with MySQL databases. I ensure cohesive integration and high performance, delivering applications that optimize user experience and streamline business operations effectively.",
  },
  {
    title: "Web Developer",
    icon: "globe",
    description:
      "As a web developer proficient in Laravel, Vue.js, Angular.js, Flutter, HTML, CSS, and JavaScript, I excel in crafting robust and responsive web applications. My expertise spans from backend architecture with Laravel to frontend design using Vue.js, Angular.js, Flutter, and polished UI/UX with HTML, CSS, and JavaScript. I ensure seamless integration and optimal performance, delivering solutions that enhance user experience and meet business objectives efficiently.",
  },
  {
    title: "Frontend Developer",
    icon: "monitor",
    description:
      "As a frontend developer, I excel in creating intuitive and visually appealing user interfaces for both web and mobile applications. With expertise in HTML, CSS, JavaScript, and frameworks like Flutter, Vue, and Angular, I ensure seamless integration and optimal user experience across platforms. My focus on responsive design and usability enhances product functionality and engagement, driving impactful solutions for your company's digital presence.",
  },
  {
    title: "Mobile App Developer",
    icon: "smartphone",
    description:
      "As a mobile developer proficient in Flutter and Java, I specialize in crafting dynamic and responsive cross-platform applications. Leveraging Flutter for front-end development and Java for backend logic, I deliver streamlined and innovative mobile solutions that enhance user engagement and support business growth effectively.",
  },
  {
    title: "Miscellaneous",
    icon: "wrench",
    description:
      "I can help your company by managing databases, setting up backends, and updating or revamping projects. Additionally, I'm adept at learning new programming languages and handling various technical tasks to meet your needs.",
  },
];
