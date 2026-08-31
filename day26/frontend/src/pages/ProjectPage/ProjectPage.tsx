import { useNavigate, useParams } from "react-router";
import ProjectCard from "../../components/ProjectCard";
import { useEffect, useState } from "react";
import { fetchProjectById } from "../../utils/fetch";
import type { Project } from "../../types/index.types";

function ProjectPage() {
  const [data, setData] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Loading");
  const { id } = useParams();

  const navigate = useNavigate();
  if (!id) {
    navigate("/404");
    return;
  }

  useEffect(() => {
    const getIssue = async () => {
      try {
        const resp = await fetchProjectById(id);
        const json = await resp.json();
        const payload = (json as { payload: Project }).payload;
        if (!payload) {
          navigate("/404");
        }
        setIsLoading(false);
        setData(payload);
      } catch (err) {
        if (err instanceof TypeError) {
          setMessage("Server Error. Try Again Later");
          return;
        }
        navigate("/404");
      }
    };

    getIssue();
  }, []);

  return (
    <>
      {isLoading ? (
        <div>{message}</div>
      ) : (
        <div>
          <ProjectCard data={data} />
        </div>
      )}
    </>
  );
}

export default ProjectPage;
