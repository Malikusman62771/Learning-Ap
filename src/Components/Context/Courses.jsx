import img1 from "../../assets/course-1.svg";
import img2 from "../../assets/course-2.svg";
import img3 from "../../assets/course-3.svg";
import img4 from "../../assets/course-4.svg";
import img5 from "../../assets/course-5.svg";

const courses = [
  {
    id: 1,
    title: "Ecommerce with React",
    instructor: "Ahmad Ali",
    price: 0,
    category: "Ecommerce",
    description: "Learn React fundamentals from scratch.",
    image: img1
  },
  {
    id: 2,
    title: "Advanced React",
    instructor: "Malik Usman",
    price: 49,
    category: "Web",
    description: "Hooks, Context API, and performance optimization.",
    image: img2,
    instructorVerified: true
  },
  
  {
    id: 3,
    title: "Node.js & Express",
    instructor: "Ali Khan",
    price: 59,
    category: "Backend",
    description: "Build scalable REST APIs.",
    image: img3
  },
  {
    id: 4,
    title: "Graphic Design Basics",
    instructor: "Sara Ahmed",
    price: 39,
    category: "Graphic design",
    description: "Learn design fundamentals and workflows.",
    image: img4
  },
  {
    id: 5,
    title: "Database Design",
    instructor: "Zainab Tariq",
    price: 99,
    category: "Database",
    description: "Become a full-stack web developer.",
    image: img5
  }
];

export default courses;
