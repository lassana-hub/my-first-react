import "./index.css";
import "./App.css";

import Header from "./components/Header";
import Jobs from "./components/Jobs";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="container">
      <Header title="The Job Board" />
      <div className="jobs">
      <Jobs />
      </div> 
      <Footer className="footer" />
   
    </div>
  );


}

export default App;
