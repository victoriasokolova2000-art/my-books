import { HashRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { BooksPage } from './pages/BooksPage';
import { AuthorsPage } from './pages/AuthorsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Navbar } from './components/Navbar';
import { BookDetailPage } from './pages/BookDatailPage';
import { AuthorDateilPage } from './pages/AuthorDateilPage';

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path='/book/:id' element={<BookDetailPage />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path='/authors/:id' element={<AuthorDateilPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
