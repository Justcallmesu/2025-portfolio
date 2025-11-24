import { Route, Routes } from "react-router";
import DefaultLayout from "../../components/layouts/DefaultLayout";

function AppRouter() {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        {/* Define your routes here */}
        <Route path="/" element={<div>Home Page</div>} index />
      </Route>
    </Routes>
  );
}

export default AppRouter;
