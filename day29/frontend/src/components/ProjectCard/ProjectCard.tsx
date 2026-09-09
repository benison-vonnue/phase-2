import { Link } from "react-router";
import Avatar from "../common/Avatar";
import StatusBar from "../StatusBar";
import styles from "./ProjectCard.module.css";
import { getDate } from "../../utils/time";

interface Project {
  id: string;
  date: string;
  status: string;
  title: string;
  description: string;
  progress: string;
  tags: string[];
}

interface ProjectCardProps {
  data: Project | null;
}

function ProjectCard({ data }: ProjectCardProps) {
  if (!data) {
    return <div></div>;
  }

  return (
    <Link to={`/projects/${data.id}`} className={styles.card}>
      <div className={styles.cardHeader}>
        <div>{getDate(data.date)}</div>
        <StatusBar status={data.status} />
      </div>
      <div>
        <h3>{data.title}</h3>
        <p>{data.description}</p>
      </div>
      <div className={styles.progressBarContainer}>
        <div className={styles.progressBar}>
          <div
            className={styles.progress}
            style={{ width: data.progress }}
          ></div>
        </div>
        <div>{data.progress}</div>
      </div>
      <div className={styles.cardFooter}>
        <Avatar />
        <div className={styles.tagContainer}>
          {data.tags.map((each) => (
            <div className={styles.tag} key={`${each}_${data.id}`}>
              {each}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
