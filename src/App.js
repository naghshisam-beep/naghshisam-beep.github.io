import { BrowserRouter, Route, Routes } from "react-router";
import Main from "./pages/main";
import Helps from "./pages/help";
import NotFound from "./pages/notfound";
import NavBar from "./components/navigation";
function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/help" element={<Helps />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
