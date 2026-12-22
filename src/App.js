import { BrowserRouter, Route, Routes } from "react-router";
import Main from "./pages/main";
import Helps from "./pages/help";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/help" element={<Helps />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
