import RecentIssueSection from "../../components/RecentIssueSection";
import RecentProjectSection from "../../components/RecentProjectSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

function HomePage() {
  useDocumentTitle("Home | Dashboard");
  return (
    <>
      <RecentProjectSection />
      <RecentIssueSection />
    </>
  );
}

export default HomePage;
