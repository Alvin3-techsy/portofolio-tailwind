import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen bg-[#080D19] text-white">

      <Navbar />

      <main className="lg:ml-64">
        <Home />
      </main>

      <div className="lg:ml-64">
        <Footer />
      </div>

    </div>
  )
}

export default App
