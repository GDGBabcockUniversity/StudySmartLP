import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<div>Welcome to StudySmart!</div>} />
      </Routes>
    </Router>
  );
};
export default App;
