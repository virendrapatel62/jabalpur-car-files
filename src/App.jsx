import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import About from "./pages/About";
import Communications from "./pages/Communications";
import EventDetail from "./pages/EventDetail";
import Evidence from "./pages/Evidence";
import Faq from "./pages/Faq";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Reels from "./pages/Reels";
import Timeline from "./pages/Timeline";
import Updates from "./pages/Updates";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="timeline/:id" element={<EventDetail />} />
        <Route path="evidence" element={<Evidence />} />
        <Route path="communications" element={<Communications />} />
        <Route path="updates" element={<Updates />} />
        <Route path="reels" element={<Reels />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
