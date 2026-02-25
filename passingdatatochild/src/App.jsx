
import Header from './Components/Header'
import Footer from './Components/Footer'

import './App.css'
import Content from './Components/Content'

function App() {

  let user = "priya"
  return (
    <div className='App'>
      <Header user={user} />
      <Content />
      <Footer user="siva" />
        
    </div>
  )
}

export default App
