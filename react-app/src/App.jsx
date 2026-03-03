import Count from "./components/Count";
import StateDisplay from "./components/effect";
import Factfinding from "./components/Fact";
import Navbar from "./components/navbar"; 

export default function App() {
  return(
    <>
    <Factfinding />
    <StateDisplay/>
    <Count />
    <Navbar title = "FirstOne" />
    </>
  )
}