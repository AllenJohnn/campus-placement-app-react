import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import NavBar from "./components/NavBar";
import ViewStudent from "./components/ViewStudent";
import AddRegistration from "./components/AddRegistration";
import Deletereg from "./components/Deletereg";
import Searchreg from "./components/Searchreg";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/*"
          element={
            <>
              <NavBar />
              <div className="app-content">
                <Routes>
                  <Route path="view" element={<ViewStudent />} />
                  <Route path="add" element={<AddRegistration />} />
                  <Route path="delete" element={<Deletereg />} />
                  <Route path="search" element={<Searchreg />} />
                </Routes>
              </div>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;