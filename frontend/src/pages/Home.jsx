import UploadPdf from "../components/UploadPdf";
import DocumentList from "../components/DocumentList";
import AskQuestion from "../components/AskQuestion";
import { useState } from "react";
import "./Home.css";

function Home() {
  const [selectedDocument, setSelectedDocument] = useState(null);

  const logout = () => {
    localStorage.removeItem("access_token");
    window.location.href = "/";
  };

  return (
    <div className="layout">

    
      <DocumentList
        selectedDocument={selectedDocument}
        setSelectedDocument={setSelectedDocument}
      />

      {/* MAIN CONTENT */}
      <div className="main-content">

        <div className="top-bar">
          <h1 className="top-bar-title">Doctor AI</h1>
          <button  className="logout-button" onClick={logout}>
            Logout
          </button>
        </div>

        <UploadPdf />

        <AskQuestion selectedDocument={selectedDocument} />

      </div>

    </div>
  );
}

export default Home;