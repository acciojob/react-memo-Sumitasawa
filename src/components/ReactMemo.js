import React, { useState } from "react";

const SkillList = React.memo(({ skills }) => {
  console.log("Rendering SkillList...");
  return (
    <ul>
      {skills.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  );
});

function ReactMemoExample() {
  const [skills, setSkills] = useState(["HTML", "CSS", "JavaScript", "React","sdadsd"]);
  const [input, setInput] = useState("");

  const addSkill = () => {
    if (input.trim().length > 5) {
      setSkills([...skills, input]);
      setInput("");
    } else {
      alert("Skill must be more than 5 characters!");
    }
  };

  return (
    <div>
      <h2>React.memo</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addSkill}>Add Skill</button>

      <SkillList skills={skills} />
    </div>
  );
}

export default ReactMemoExample;
