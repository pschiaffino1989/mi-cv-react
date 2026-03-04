type EducationItem = {
  institution: string;
  degree: string;
  period: string;
};

type EducationProps = {
  education: EducationItem[];
};

export default function Education({ education }: EducationProps) {
  return (
    <section>
      <h2>Educación</h2>
      {education.map((item, index) => (
        <div key={index}>
          <h3>{item.institution}</h3>
          <p>{item.degree}</p>
          <p>{item.period}</p>
        </div>
      ))}
    </section>
  );
}