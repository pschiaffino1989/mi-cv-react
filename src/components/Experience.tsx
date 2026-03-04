type ExperienceItem = {
  company: string;
  position: string;
  period: string;
  responsibilities: string[];
};

type ExperienceProps = {
  experience: ExperienceItem[];
};

export default function Experience({ experience }: ExperienceProps) {
  return (
    <section>
      <h2>Experiencia</h2>

      {experience.map((job, index) => (
        <div key={index}>
          <h3>{job.company}</h3>
          <p>{job.position}</p>
          <p>{job.period}</p>

          <ul>
            {job.responsibilities.map((task, i) => (
              <li key={i}>{task}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}