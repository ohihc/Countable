import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layouts/layout";
import { GetStartedPage } from "./pages/get-started";
import { AuditDetailPage } from "./pages/audit-details";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<GetStartedPage />} />
          <Route path="audits/:sessionId" element={<AuditDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
