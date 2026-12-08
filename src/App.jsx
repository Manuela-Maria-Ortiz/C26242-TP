import { Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<h1>Bienvenida</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
