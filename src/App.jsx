import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ViewStudents from "./components/ViewStudents";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="view" element={<ViewStudents />} />
          
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
