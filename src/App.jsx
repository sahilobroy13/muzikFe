import './App.css'
import {BrowserRouter as Router, Route , Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Search from './pages/Search'
import Library from './pages/Library'
import PlaylistDetail from './pages/PlaylistDetail'
import ArtistHub from './pages/ArtistHub'
import SongUpload from './pages/SongUpload'
import { AuthProvider } from './context/AuthContext'
import { PlayerProvider } from './context/PlayerProvider'
// import { Library } from 'lucide-react'


function App() {

  return (
    <>
    <AuthProvider>
      <PlayerProvider>
      <Router>
        <Routes>
          <Route path='/home' Component={Home}></Route>
          <Route path='/login' Component={Login}></Route>
          <Route path='/register' Component={Register}></Route>
          <Route path='/search' Component={Search}></Route>
          <Route path='/artist' Component={ArtistHub}></Route>
          <Route path='/artist/upload' Component={SongUpload}></Route>
          <Route path='/library/playlist/:id' Component={PlaylistDetail}></Route>
          <Route path='/library' Component={Library}></Route>
          <Route path='/' element={<Login />} />
        </Routes>
      </Router>
      </PlayerProvider>
    </AuthProvider>
    </>
  )
}

export default App
