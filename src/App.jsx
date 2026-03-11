import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Cartlisting from "./Cartlisting";
import Header from "./Header";
import SelectedItems from "./SelectedItems";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Cartlisting />} />
          <Route path="/selected" element={<SelectedItems />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
