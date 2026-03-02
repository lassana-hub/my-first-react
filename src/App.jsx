import "./index.css";
import "./App.css";

import Header from "./components/Header";
import Jobs from "./components/Jobs";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="container">
      <Header title="This is the title" />
      <div className="jobs">
      <Jobs />
      </div> 
      <Footer className="footer">
         Made with <b>React</b> at <b>Le Reacteur</b> by <b>Lassana</b>
     </Footer>
    </div>
  );


}

export default App;
