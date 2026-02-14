import "./App.css";
import Signup from "./component/Signup";
import Login from "./component/Login";
import { Route, Routes } from "react-router-dom";
import ListOfUser from "./component/ListOfUser";
import Sidebar from "./component/Sidebar";
import PrivateRoute from "./component/PrivateRoute";
import Home from "./component/Home";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* Private routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Sidebar />
          </PrivateRoute>
        }
      >
        <Route path="list" element={<ListOfUser />} />
        <Route path="dashboard" element={<Home   />} />
      </Route>
    </Routes>
  );
}

export default App;
