import { Outlet } from "react-router";

import TerminalSvg from "@assets/svg/terminal.svg";
import HeaderTitle from "../partials/HeaderTitle";

function DefaultLayout() {
  return (
    <main className="default_layout">
      <header className="navbar">
        <header className="navbar_header">
          <section className="navbar_header-section">
            <img
              src={TerminalSvg}
              alt="Terminal Icon"
              className="navbar_header-icon"
            />
            <div className="navbar_header-icon-dot"></div>
          </section>
          <HeaderTitle />
          <section className="navbar_header-section">
            <div className="navbar_header-icon-action minimize"></div>
            <div className="navbar_header-icon-action maximize"></div>
            <div className="navbar_header-icon-action close"></div>
          </section>
        </header>
      </header>
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
