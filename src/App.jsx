// src/App.jsx
import { Routes, Route } from 'react-router-dom'

// Components (must exist in src/components)
import Header from './components/Header'
import CardList from './components/CardList'   // or './components/CardsList' if that’s the file name
import SingleView from './components/SingleView'

// Data (check if it’s .js or .json in src/data)
import productData from './data/full-products'

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        {/* Home route shows list of products */}
        <Route path="/" element={<CardList data={productData} />} />
        {/* Single product view */}
        <Route path="/product/:id" element={<SingleView data={productData} />} />
      </Routes>
    </div>
  )
}

export default App