import Login from "./Components/Login";
import Home from "./Components/Home";
import About from "./Components/About";
import Quiz from "./Components/Quiz";
import Practice from "./Components/Practice";
import Contact from "./Components/Contact";

export default function App(){
  return(
    <div>
      <Login />
      <Home />
      <About />
      <Quiz />
      <Practice />
      <Contact />
    </div>
  );
}
