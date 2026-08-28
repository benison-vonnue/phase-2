import "./App.css";
import IssueSection from "./components/IssueSection";
import Header from "./components/layouts/Header";
import Sidebar from "./components/layouts/Sidebar";
import ProjectSection from "./components/ProjectSection";

function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <ProjectSection />
      <IssueSection />
    </>
  );
}

export default App;
