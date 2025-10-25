import Footer from "./components/Footer"
import Navbar from "./components/navbar"
import Card from "./components/Card"
function App() {
  
  return (
    <>
      <Navbar/>
      <div className="cards">
        <Card title="card 1" description="About card 1"/>
        <Card title="card 2" description="About card 2"/>
        <Card title="card 3" description="About card 3"/>
        <Card title="card 4" description="About card 4"/>
      </div>
      <Footer/>
    </>
  )
}

export default App
