import Dashboard from "/pages/Dashboard"
import Navbar from "./composants/layout/Navbar"


export default function App() {
   
  return (

      <div className="min-h-screen bg-slate-100 ">
        <Navbar />       
        <Dashboard />           
      </div>
  )
}