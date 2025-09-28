import { Outlet } from "react-router-dom";
import Header from "./Header";
import FooterBar from "./FooterBar";

export default function Layout() {
  return (
    <div className="app-wrap">
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <FooterBar />
    </div>
  );
}
