
import { useEffect, useRef } from "react";

export default function Experience() {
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
    <section id="experience">
      <div className="section-label">
        <span></span>
      </div>

      <h2 className="section-title">
        Where I've <span>Worked</span>
      </h2>

      <div className="timeline reveal" ref={ref}>

        {/* Viyugaa Technologies */}
        <div className="timeline-item">
          <div className="timeline-dot" />

          <div className="exp-card">
            <div className="exp-header">
              <div>
                <div className="exp-role">
                  Medical Billing – Data Analyst
                </div>

                <div className="exp-company">
                  Viyugaa Technologies
                </div>
              </div>

              <div className="exp-date">
                June 2026 – November 2026
              </div>
            </div>

            <ul className="exp-list">
              <li>
                Processed and maintained healthcare-related data,
                including patient information, insurance details,
                and medical records using the company's internal software.
              </li>

              <li>
                Entered and updated patient and billing-related
                information while ensuring data accuracy and completeness.
              </li>

              <li>
                Verified data against source records and identified
                missing, incorrect, or duplicate information.
              </li>

              <li>
                Maintained data quality and consistency by reviewing
                records and identifying discrepancies.
              </li>
            </ul>
          </div>
        </div>

        {/* UptoSkills */}
        <div className="timeline-item">
          <div className="timeline-dot" />

          <div className="exp-card">
            <div className="exp-header">
              <div>
                <div className="exp-role">
                  Business Analyst Intern – Team Lead
                </div>

                <div className="exp-company">
                  UptoSkills
                </div>
              </div>

              <div className="exp-date">
                March 2026 – June 2026
              </div>
            </div>

            <ul className="exp-list">
              <li>
                Led and mentored a team of 20 members, managing
                task allocation, progress tracking, and project
                execution to ensure timely completion of objectives.
              </li>

              <li>
                Conducted SWOT analysis and business research to
                evaluate organizational performance, identify
                opportunities, and support business decision-making.
              </li>

              <li>
                Developed analytical reports and interactive
                dashboards using Power BI and Excel to present
                insights and support data-driven decisions.
              </li>

              <li>
                Performed data cleaning, transformation, and
                exploratory data analysis (EDA) using Python
                and SQL to identify trends and generate
                meaningful business insights.
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
