import {Routes, Route, BrowserRouter} from 'react-router-dom'
import Registration from './components/Registration/index.jsx'
import Login from './components/Login/index.jsx'
import Notes from './components/Notes/index.jsx'
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/res' element={<Notes/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
