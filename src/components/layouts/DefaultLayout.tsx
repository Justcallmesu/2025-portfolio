import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <main className=".base-layout">
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
