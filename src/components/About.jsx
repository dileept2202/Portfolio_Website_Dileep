
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about">
      <div className="section-label">
        <span></span>
      </div>

      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-grid reveal" ref={ref}>

        <div className="about-text">

          <p>
            Hello! I'm <strong>Dileep T</strong>, a B.Tech graduate in{" "}
            <strong>Artificial Intelligence &amp; Data Science</strong> from
            Kongu Engineering College, Erode. I am passionate about data
            analytics, business intelligence, and leveraging data-driven
            insights to solve real-world business problems.
          </p>

          <p>
            I previously worked as a{" "}
            <strong>Medical Billing – Data Analyst at Viyugaa Technologies</strong>,
            where I worked with healthcare billing records, performed data
            validation and quality checks, identified and resolved
            discrepancies, and maintained data accuracy while meeting
            productivity and quality standards.
          </p>

          <p>
            Previously, I also worked as a{" "}
            <strong>Business Analyst Intern – Team Lead at UptoSkills</strong>,
            where I led a team of 20 members and gained hands-on experience
            in data analysis, business research, dashboard development,
            and reporting using Python, SQL, Power BI, and Excel.
          </p>

          <p>
            My technical interests include{" "}
            <strong>
              Data Analytics, Business Intelligence, Machine Learning,
              SQL, Python, and Data Visualization
            </strong>.
            I enjoy transforming raw data into meaningful insights and
            developing practical solutions that support better
            business decision-making.
          </p>

          <p>
            Beyond academics and professional experience, my journey as an{" "}
            <strong>NCC Cadet</strong>, along with receiving the{" "}
            <strong>Best in Training</strong> award and being appointed as{" "}
            <strong>Camp Senior</strong>, has strengthened my leadership,
            discipline, teamwork, communication, and problem-solving skills.
          </p>

        </div>

        <div className="about-stats">

          <div className="stat-card">
            <div className="stat-number">7.95</div>
            <div className="stat-label">CGPA – B.Tech AI&amp;DS</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">20</div>
            <div className="stat-label">Team Members Led</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">98%+</div>
            <div className="stat-label">Billing Accuracy</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">93.16%</div>
            <div className="stat-label">HSC Score</div>
          </div>

        </div>

      </div>
    </section>
  );
}
