import React, { useState, useEffect } from 'react';
import './MarketplacePage.css';
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from '../axios-client';
import { useNavigate } from 'react-router-dom';

function MarketplacePage() {
  const [items, setItems] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get('/items')
        setItems(response.data.products || []);
      } catch (error) {
        alert(error.response?.data?.message)
      }
    }

    fetchItems();
  }, []);

  const handleBuy = (item, index) => {
    const quantity = quantities[index] || 1;

    if (item.quantity === 0) {
      alert("Item is out of stock.");
      return;
    }

    if (quantity > item.quantity) {
      alert(`Only ${item.quantity} items left in stock.`);
      return;
    }

    //Navigasi ke PaymentPage dengan data item & quantity
    navigate('/payment', {
      state: {
        item,
        quantity,
      }
    });
  };

  const handleQuantityChange = (index, value) => {
    const newQuantities = { ...quantities };
    newQuantities[index] = Math.max(1, parseInt(value) || 1);
    setQuantities(newQuantities);
  };

  return (
    <div className="page-container">
      <Header />

      <main className="main-content">
        <h2 className="page-title">Recycled Marketplace</h2>

        <div className="search-bar-container">
          <input
            type="text"
            placeholder="Search items by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
        </div>

        <div className="items-grid">
          {items.length === 0 && <p>Loading products or no products available.</p>}

          {items
            .filter((item) =>
              item.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((item, index) => (
              <div key={item.id || index} className="item-card">
                <img
                  src={item.image || "/item-placeholder.png"}
                  alt={item.name}
                  className="item-image"
                />
                <h3 className="item-name">{item.name}</h3>
                <p className="item-price">Rp. {item.price.toLocaleString()}</p>

                {/* ✅ Tambahkan info stok quantity */}
                <p className="item-stock">Stock: {item.quantity}</p>

                <span className={`item-status ${item.quantity === 0 ? 'unavailable' : ''}`}>
                  {item.quantity === 0 ? 'Unavailable' : item.status}
                </span>

                <div className="quantity-control">
                  <label>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    max={item.quantity}
                    value={quantities[index] || 1}
                    onChange={(e) => handleQuantityChange(index, e.target.value)}
                  />
                </div>

                {/* ✅ Tombol Buy menggantikan Add to Cart */}
                <button
                  className="btn-cart"
                  onClick={() => handleBuy(item, index)}
                  disabled={item.quantity <= 0}
                >
                  {item.quantity <= 0 ? 'Sold Out' : 'Buy'}
                </button>
              </div>
            ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default MarketplacePage;