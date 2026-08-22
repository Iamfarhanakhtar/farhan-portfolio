import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Milestones
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE (AI/ML)</h4>
                <h5>KIET Group of Institutions, Ghaziabad</h5>
              </div>
              <h3>2025 - Present</h3>
            </div>
            <p>
              First-year B.Tech student specializing in Computer Science and
              Artificial Intelligence & Machine Learning. Focusing on Core CS,
              DBMS, OOP, and Data Structures & Algorithms.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AWS Certified AI Practitioner</h4>
                <h5>Amazon Web Services (AWS)</h5>
              </div>
              <h3>AWS CERTIFIED</h3>
            </div>
            <p>
              Earned certification demonstrating fundamental knowledge of AI/ML
              concepts, supervised & unsupervised learning models, cloud fundamentals, and AWS services.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer & DSA Practitioner</h4>
                <h5>Independent & Academic Projects</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Actively developing web platforms like AI HealthMate and CampusOS while
              consistently practicing Data Structures & Algorithms (Binary Search, Trees, Stacks, Sorting).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
