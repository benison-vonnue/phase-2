import { useNavigate, useParams } from "react-router";
import ProjectCard from "../../components/ProjectCard";
import useProject from "../../hooks/useProject";
import useDocumentTitle from "../../hooks/useDocumentTitle";

function ProjectPage() {
  useDocumentTitle("Project | Dashboard");
  const { id } = useParams();

  const navigate = useNavigate();
  if (!id) {
    navigate("/404");
    throw new Error();
  }

  const { fetchStatus, getProject } = useProject(id);

  useDocumentTitle(`${fetchStatus.data?.title} | Project | Dashboard`);

  return (
    <>
      {fetchStatus.isLoading ? (
        <>
          <div>{fetchStatus.message}</div>
          {fetchStatus.message !== "Loading" && (
            <button onClick={() => getProject()}>Try Again</button>
          )}
        </>
      ) : (
        <div>
          <ProjectCard data={fetchStatus.data} />
        </div>
      )}
    </>
  );
}

export default ProjectPage;
