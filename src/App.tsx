import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";

import { contactData, skillsData, educationData, experienceData } from "./data/cvData";

function App() {
  return (
    <div>
      <h1>Mi CV</h1>
      <Contact data={contactData} />
      <Skills skills={skillsData} />
      <Education education={educationData} />
      <Experience experience={experienceData} />
    </div>
  );
  
}

export default App;