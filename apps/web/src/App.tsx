import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layouts/layout";
import { GetStartedPage } from "./pages/get-started";
import { AuditDetailPage } from "./pages/audit-details";
import "./App.css";
import { DocumentPreviewPage } from "./pages/document-preview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<GetStartedPage />} />
          <Route path="audits/:sessionId" element={<AuditDetailPage />} />
          <Route
            path="documents/:documentType/:sessionId"
            element={<DocumentPreviewPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
