import IssueSection from "../../components/IssueSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

function IssuesPage() {
  useDocumentTitle("Issues | Dashboard");
  return (
    <>
      <IssueSection />
    </>
  );
}

export default IssuesPage;
