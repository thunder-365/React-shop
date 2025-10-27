import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Product_list from './components/Product_list';
import ProductPage from './components/ProductPage';
import Cart from './components/Cart';
import Header from './components/Header';
import Main from './components/Main';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/shop" element={<Product_list />} />
        <Route path="/shop/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App;