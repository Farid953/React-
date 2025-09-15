import About from './About'
import Header from './Header'
import Aside from './Aside'
import './style.css'

function App() {
  return (
    <main>
    <Header/>
      <section>
        <Aside />
        <About />
        <Aside />
      </section>
    </main>
  )
}

export default App

