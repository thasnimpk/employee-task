import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "../assets/components/Admin";
import User from "../assets/components/User";
import Dep from "../assets/components/Dep";


function LayoutRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/dep" element={<Dep />} />
      </Routes>
    </BrowserRouter>
  );
}

export default LayoutRoutes;
