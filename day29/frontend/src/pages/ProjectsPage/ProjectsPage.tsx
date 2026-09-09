import ProjectSection from "../../components/ProjectSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

function ProjectsPage() {
  useDocumentTitle("Projects | Dashboard");
  return (
    <>
      <ProjectSection />
    </>
  );
}

export default ProjectsPage;
