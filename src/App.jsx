import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ArticleDetail from './pages/ArticleDetail'
import Category from './pages/Category'
import Admin from './pages/Admin'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div className="container">
            <h1 className="logo">
              <Link to="/">我的博客</Link>
            </h1>
            <nav className="nav">
              <Link to="/">首页</Link>
              <Link to="/category">分类</Link>
              <Link to="/admin">管理</Link>
            </nav>
          </div>
        </header>
        <main className="main">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/article/:id" element={<ArticleDetail />} />
              <Route path="/category" element={<Category />} />
              <Route path="/category/:id" element={<Home />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
        </main>
        <footer className="footer">
          <div className="container">
            <p>&copy; 2024 我的博客. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
