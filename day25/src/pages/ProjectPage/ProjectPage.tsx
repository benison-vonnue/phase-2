import { useNavigate, useParams } from "react-router";
import { projects } from "../../utils/constant";
import ProjectCard from "../../components/ProjectCard";
import { useEffect } from "react";

function ProjectPage() {
  const { id } = useParams();
  const projectList = projects.filter((each) => each.id === id);

  const navigate = useNavigate();
  useEffect(() => {
    if (!projectList.length) {
      navigate("/404");
    }
  }, []);

  return (
    <div>
      {projectList.map((each) => (
        <ProjectCard data={each} key={each.id} />
      ))}
    </div>
  );
}

export default ProjectPage;
