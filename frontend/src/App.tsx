import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AuthInitializer from './components/AuthInitializer'

import Home from './pages/Home'
import Explore from './pages/Explore'
import Categories from './pages/Categories'
import Community from './pages/Community'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import ArticleDetail from './pages/ArticleDetail'
import QuestionDetail from './pages/QuestionDetail'
import Creator from './pages/Creator'

function App() {
  return (
    <>
      <AuthInitializer />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/explore" element={<Explore />} />

        <Route path="/categories" element={<Categories />} />

        <Route path="/community" element={<Community />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/creator" element={<Creator />} />

        <Route
          path="/articles/:slug"
          element={<ArticleDetail />}
        />

        <Route
          path="/community/:id"
          element={<QuestionDetail />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  )
}

export default App