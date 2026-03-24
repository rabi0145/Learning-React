import Content from "./components/Content";
import StudentList from "./components/Day-10";
import StudentCard from "./components/Day4";
import UseState from "./components/Day5";
import Counter from "./components/Day55";
import LoginToggle from "./components/Day6";
import ProfileCard from "./components/Day7";
import ProfileCard3 from "./components/Day77";
import InputExample from "./components/Day8";
import RegistrationForm from "./components/Day9";
import ProfileCard1 from "./components/Dayy7";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StudentInfo from "./Day1";

let Student1 = {
  name : "Rabi",
  course: "Bsc. CSIT",
  batch: 2081
}

let Student2 = {
  name : "Rabi Haina La",
  course: "Bsc. CSIT",
  batch: 2081
}

//For ProfileCard
let Profile1 = {
  name : "Rabi",
  course: "Bsc. CSIT",
  batch: 2081,
  skills: "Web Dev, C, C++, many more"
}

let Profile2 = {
  name : "Rabi Haina La",
  course: "Bsc. CSIT",
  batch: 2081,
  skills: "Web dev, JS, React, many more"
}

const allProfiles = [
  { name: "Rabi", course: "Bsc. CSIT", batch: 2081, skills: "Web Dev" },
  { name: "Rabi Haina La", course: "Bsc. CSIT", batch: 2081, skills: "React" },
  { name: "Sita", course: "BCA", batch: 2080, skills: "Java" },
  { name: "Gita", course: "BIM", batch: 2079, skills: "Python" }
];

function App() {
  return (
    <div>
      <Header />
      <Content /> 
      <StudentInfo  />
      <Footer />
      <StudentCard {...Student1}/>
      <StudentCard  {...Student2} />
      <UseState />
      <Counter />
      <LoginToggle /> 
      <ProfileCard profile1={Profile1} profile2={Profile2}/>
      <ProfileCard1 profiles={allProfiles} />
      <ProfileCard3 {...Profile1}/>
      <InputExample />
      <RegistrationForm />
      <StudentList />
    </div>
  );
}

export default App;
