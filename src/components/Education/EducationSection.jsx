export default function EducationSection({ education }) {
  return (
    <div className="entry-list">
      <article className="portfolio-entry">
        <p className="entry-meta">{education.period}</p>
        <div className="entry-content">
          <div className="experience-heading">
            {education.schoolLogo && (
              <img className="company-logo bg-[#00274c]" src={education.schoolLogo} alt="" width="36" height="36" />
            )}
            <div>
              <h2>{education.degree}</h2>
              <p>{education.school}</p>
            </div>
          </div>
          <h3 className="course-heading">Relevant coursework</h3>
          <ul className="course-list">
            {education.coursework.map(course => (
              <li key={course.name}>
                <h4>{course.name}</h4>
                <p>{course.topic}</p>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  )
}
