import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import SkipLink from "./SkipLink";

export default function Layout() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <SkipLink />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
