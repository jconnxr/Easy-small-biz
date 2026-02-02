import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchWebsite } from "../api";

export default function EditorRouter() {
  const navigate = useNavigate();
  const businessId = localStorage.getItem("businessId");

  useEffect(() => {
    const routeUser = async () => {
      if (!businessId) {
        navigate("/");
        return;
      }

      try {
        const data = await fetchWebsite(businessId);
        const websiteType =
          data?.website?.content?.websiteType || "visibility";

        if (websiteType === "booking") {
          navigate("/editor/booking");
        } else if (websiteType === "commerce") {
          navigate("/editor/commerce");
        } else {
          navigate("/editor/visibility");
        }
      } catch (err) {
        console.error("Editor routing failed", err);
        navigate("/");
      }
    };

    routeUser();
  }, [businessId, navigate]);

  return (
    <div className="container">
      <div className="card">Loading editor...</div>
    </div>
  );
}
