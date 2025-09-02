import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [education, setEducation] = useState({
    school: "",
    title: "",
    graduationDate: "",
  });
  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibility: "",
    fromDate: "",
    toDate: "",
  });

  //form states
  const [submittedGeneral, setSubmittedGeneral] = useState(false);
  const [submittedEducation, setSubmittedEducation] = useState(false);
  const [submittedExperience, setSubmittedExperience] = useState(false);


  // Manage changes in the inputs
  const handleChange = (e, setState, state) => {
    const { name, value } = e.target;
    setState({
      ...state,
      [name]: value,
    });
  };

  return (
    <>
    
    <h1>CV App</h1>

{/* ----------- General Info ----------- */}
{!submittedGeneral ? (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      setSubmittedGeneral(true);
    }}
  >
    <h2>General Information</h2>

    <label htmlFor="name">Name:</label>
    <input
      type="text"
      id="name"
      name="name"
      value={generalInfo.name}
      onChange={(e) => handleChange(e, setGeneralInfo, generalInfo)}
      required
    />

    <label htmlFor="email">Email:</label>
    <input
      type="email"
      id="email"
      name="email"
      value={generalInfo.email}
      onChange={(e) => handleChange(e, setGeneralInfo, generalInfo)}
      required
    />

    <label htmlFor="phone">Phone number:</label>
    <input
      type="tel"
      id="phone"
      name="phone"
      value={generalInfo.phone}
      onChange={(e) => handleChange(e, setGeneralInfo, generalInfo)}
      required
    />

    <button type="submit">Save</button>
  </form>
) : (
  <div>
    <h2>General Information</h2>
    <p><strong>Name:</strong> {generalInfo.name}</p>
    <p><strong>Email:</strong> {generalInfo.email}</p>
    <p><strong>Phone:</strong> {generalInfo.phone}</p>
    <button onClick={() => setSubmittedGeneral(false)}>Edit</button>
  </div>
)}

{/* ----------- Education ----------- */}
{!submittedEducation ? (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      setSubmittedEducation(true);
    }}
  >
    <h2>Education</h2>

    <label htmlFor="school">School:</label>
    <input
      type="text"
      id="school"
      name="school"
      value={education.school}
      onChange={(e) => handleChange(e, setEducation, education)}
      required
    />

    <label htmlFor="title">Title:</label>
    <input
      type="text"
      id="title"
      name="title"
      value={education.title}
      onChange={(e) => handleChange(e, setEducation, education)}
      required
    />

    <label htmlFor="graduationDate">Graduation Date:</label>
    <input
      type="date"
      id="graduationDate"
      name="graduationDate"
      value={education.graduationDate}
      onChange={(e) => handleChange(e, setEducation, education)}
      required
    />

    <button type="submit">Save</button>
  </form>
) : (
  <div>
    <h2>Education</h2>
    <p><strong>School:</strong> {education.school}</p>
    <p><strong>Title:</strong> {education.title}</p>
    <p><strong>Graduation Date:</strong> {education.graduationDate}</p>
    <button onClick={() => setSubmittedEducation(false)}>Edit</button>
  </div>
)}

{/* ----------- Experience ----------- */}
{!submittedExperience ? (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      setSubmittedExperience(true);
    }}
  >
    <h2>Experience</h2>

    <label htmlFor="company">Company:</label>
    <input
      type="text"
      id="company"
      name="company"
      value={experience.company}
      onChange={(e) => handleChange(e, setExperience, experience)}
      required
    />

    <label htmlFor="position">Position:</label>
    <input
      type="text"
      id="position"
      name="position"
      value={experience.position}
      onChange={(e) => handleChange(e, setExperience, experience)}
      required
    />

    <label htmlFor="responsibility">Responsibility:</label>
    <input
      type="text"
      id="responsibility"
      name="responsibility"
      value={experience.responsibility}
      onChange={(e) => handleChange(e, setExperience, experience)}
      required
    />

    <label htmlFor="fromDate">From:</label>
    <input
      type="date"
      id="fromDate"
      name="fromDate"
      value={experience.fromDate}
      onChange={(e) => handleChange(e, setExperience, experience)}
      required
    />

    <label htmlFor="toDate">To:</label>
    <input
      type="date"
      id="toDate"
      name="toDate"
      value={experience.toDate}
      onChange={(e) => handleChange(e, setExperience, experience)}
      required
    />

    <button type="submit">Save</button>
  </form>
) : (
  <div>
    <h2>Experience</h2>
    <p><strong>Company:</strong> {experience.company}</p>
    <p><strong>Position:</strong> {experience.position}</p>
    <p><strong>Responsibility:</strong> {experience.responsibility}</p>
    <p><strong>From:</strong> {experience.fromDate}</p>
    <p><strong>To:</strong> {experience.toDate}</p>
    <button onClick={() => setSubmittedExperience(false)}>Edit</button>
  </div>
)}

    </>
  )
}

export default App
