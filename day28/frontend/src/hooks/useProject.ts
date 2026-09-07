import { useContext, useEffect, useState } from "react";
import type { FetchStatusObject, Project } from "../types/index.types";
import { fetchProjectById } from "../utils/fetch";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

function useProject(id: string) {
  const [fetchStatus, setFetchStatus] = useState<
    FetchStatusObject<Project | null>
  >({
    isLoading: true,
    message: "Loading",
    data: null,
  });
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const getProject = async () => {
    try {
      const resp = await fetchProjectById({
        id,
        token: auth?.userToken as string,
      });
      const json = await resp.json();
      const payload = (json as { payload: Project }).payload;
      if (!payload) {
        navigate("/404");
      }

      setFetchStatus({
        isLoading: false,
        message: "Success",
        data: payload,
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
    getProject();
  }, []);

  return { fetchStatus, getProject };
}

export default useProject;
