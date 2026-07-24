import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Placeholder from "./pages/Placeholder";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/convert" element={<Placeholder title="Batch Processing" />} />
      <Route path="/convert/batch" element={<Placeholder title="Batch OCR" />} />
      <Route path="/merge" element={<Placeholder title="Merge PDF" />} />
      <Route path="/tools" element={<Placeholder title="Desktop Tools" />} />
      <Route path="/tools/folder-watcher" element={<Placeholder title="Folder Watcher" />} />
      <Route path="/tools/metadata-inspector" element={<Placeholder title="Metadata Inspector" />} />
      <Route path="/tools/workflow-builder" element={<Placeholder title="Workflow Builder" />} />
      <Route path="/tools/plugin-center" element={<Placeholder title="Plugin Center" />} />
      <Route path="*" element={<Placeholder title="Not Found" />} />
    </Routes>
  );
}
