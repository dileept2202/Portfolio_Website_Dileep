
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
            Kongu Engineering College, Erode. I have a strong interest in
            data analytics and applying technology to solve real-world
            business challenges through data-driven insights.
          </p>

          
          <p>
            I worked as a{" "}
            <strong>Medical Billing – Data Analyst at Viyugaa Technologies</strong>,
            where I handled healthcare billing records, performed data
            validation and quality checks, identified discrepancies, and
            ensured data accuracy while meeting operational standards.
          </p>


          
          <p>
            I worked as a{" "}
            <strong>Business Analyst Intern – Team Lead at UptoSkills</strong>,
            where I led a team of 20 members and gained hands-on experience
            in data analysis, business research, dashboard development, and
            reporting using Python, SQL, Power BI, and Excel.
          </p>


          <p>
            My technical interests span{" "}
            <strong>
              Data Analytics, Business Intelligence, Machine Learning,
              and Data Visualization
            </strong>.
            I enjoy transforming complex datasets into meaningful insights
            and developing practical solutions that support informed
            business decisions.
          </p>

          <p>
            Beyond my academic and professional journey, my involvement
            as an <strong>NCC Cadet</strong>, recognition with the{" "}
            <strong>Best in Training</strong> award, and appointment as{" "}
            <strong>Camp Senior</strong> have helped me develop strong
            leadership, discipline, teamwork, and problem-solving skills.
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
