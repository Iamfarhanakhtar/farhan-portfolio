import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "AI HealthMate",
    category: "Public Healthcare Awareness Platform",
    tools: "React, Vite, Three.js, R3F, AI Educational Assistant",
    image: "/images/ai-healthmate.png",
  },
  {
    title: "CampusOS",
    category: "Student Productivity & Coursework Platform",
    tools: "React, JavaScript, Responsive UI, Workflow Validation",
    image: "/images/campus-os.png",
  },
  {
    title: "Web Development Suite",
    category: "Interactive JavaScript Applications",
    tools: "HTML, CSS, JavaScript, DOM Manipulation, Git, GitHub",
    image: "/images/rock-paper-scissors.png",
  },
  {
    title: "DSA & Problem Solving",
    category: "Core Computer Science & Algorithms",
    tools: "C++, Java, Python, Binary Search, Trees, Sorting, Recursion",
    image: "/images/dsa-pic.png",
  },
];

const Work = () => {
  useGSAP(() => {
    function calcShift() {
      const boxes = document.querySelectorAll<HTMLElement>(".work-box");
      const container = document.querySelector<HTMLElement>(".work-container");
      if (!boxes.length || !container) return 1000;

      const cardWidth = boxes[0].getBoundingClientRect().width;
      const containerWidth = container.getBoundingClientRect().width;
      const totalWidth = cardWidth * boxes.length;
      const shift = Math.max(totalWidth - containerWidth + 100, 400);
      return shift;
    }

    const shift = calcShift();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${shift}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: -shift,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
