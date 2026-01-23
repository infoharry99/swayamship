import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./container/HomePage";
import NewPageContainer from "./container/NewPageContainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* About */}
        <Route path="/about" element={<NewPageContainer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
