import { useEffect, useState } from "react";
import type { FetchStatusObject, Project } from "../types/index.types";
import { useNavigate } from "react-router";
import { fetchProjects } from "../utils/fetch";

function useProjects() {
  const [fetchStatus, setFetchStatus] = useState<FetchStatusObject<Project[]>>({
    isLoading: true,
    message: "Loading",
    data: [],
  });

  const navigate = useNavigate();

  const getProjects = async () => {
    try {
      const resp = await fetchProjects();
      if (!resp.ok) {
        return;
      }
      const json = await resp.json();

      setFetchStatus({
        isLoading: false,
        message: "Success",
        data: (json as { payload: Project[] }).payload,
      });
    } catch (err) {
      if (err instanceof TypeError) {
        setFetchStatus((prev) => ({
          ...prev,
          message: "Server Error. Please try again later",
        }));
        return;
      }
      navigate("/404");
    }
  };
  useEffect(() => {
    getProjects();
  }, []);

  return { fetchStatus, getProjects };
}

export default useProjects;
