import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./pages/Header";
import Introduction from "./pages/Introduction";
import Tools from "./pages/Tools";
import Backpacks from "./pages/Backpacks";
import BackpackDetail from "./pages/BackpackDetail";
import Gearup from "./pages/Gearup";
import IntroCrates from "./pages/IntroCrates";
import Daycrate from "./pages/daycrate";
import Weekcrate from "./pages/weakcrate";

function Home() {
  return (
    <>
      <Introduction />
      <Tools />
      <Backpacks />
      <Gearup />
      <IntroCrates />
      <Daycrate />
      <Weekcrate />
    </>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/backpack/casual" element={<BackpackDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
