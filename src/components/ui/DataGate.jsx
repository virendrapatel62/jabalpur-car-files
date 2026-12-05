import { useSiteData } from "../../context/SiteDataContext";
import ErrorState from "./ErrorState";
import LoadingState from "./LoadingState";

export default function DataGate({ children }) {
  const { status, data, error, reload } = useSiteData();
  if (status === "loading") return <LoadingState />;
  if (status === "error" || !data) {
    return <ErrorState message={error?.message} onRetry={reload} />;
  }
  return children(data);
}
