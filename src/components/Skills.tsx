type SkillsProps = {
  skills: string[];
};

export default function Skills({ skills }: SkillsProps) {
  return (
    <section>
      <h2>Skills</h2>
      <p>
        {skills.join(", ")}
      </p>
    </section>
  );
}