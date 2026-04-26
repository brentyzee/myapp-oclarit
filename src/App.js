import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const [page, setPage] = React.useState("home");

  return (
    <div>
      <Navbar setPage={setPage} />
      
      {page === "home" && <Home />}
      {page === "about" && <About />}
    </div>
  );
}

export default App;