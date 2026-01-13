import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MarksList from "./Markslist";
import MarksForm from "./MarksForm";
 
function App() {
  return (
    <BrowserRouter>
 

      <Routes>
        <Route path="/" element={<MarksForm />} />
        <Route path="/marks" element={<MarksList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
