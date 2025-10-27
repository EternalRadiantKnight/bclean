import React, { useEffect, useState } from 'react';
import './AdminPage.css';
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from '../axios-client';
import { useNavigate } from 'react-router-dom';
import { useStateContext } from '../contexts/ContextProvider';

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, token, userType, setUser, setToken, setUserType } = useStateContext();

  const [showUserModal, setShowUserModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [userForm, setUserForm] = useState({ waste: '', money: '' });

  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', quantity: '', image: ''
  });

  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [addProductForm, setAddProductForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    image: ''
  });

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/users/getAll')
      setUsers(response.data.users);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  }

  const fetchItems = async () => {
    try {
      const response = await axios.get('/items')
      setItems(response.data.products);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  }

  const handleUserSubmit = async (user) => {
    try {
      console.log(user);
      const response = await axios.patch('/admin/update', {
        id: user.original_id,
        user_type: user.user_type,
        waste: userForm.waste,
        money: userForm.money
      });
      alert("User updated successfully!");
      fetchUsers();
      setShowUserModal(false);
    } catch (error) {
      alert(error.response?.data?.message);
      console.error(error);
      
    }
  }
  const handleEditProductSubmit = async (product) => {
    try {
      const response = await axios.patch('/product/edit', {
        id: product.id,
        name: productForm.name || product.name,
        description: productForm.description || product.description,
        price: productForm.price || product.price,
        quantity: productForm.quantity || product.quantity,
        image: productForm.image || product.image
      })
      alert("Product updated successfully!");
      fetchItems();
    } catch (error) {
      alert(error.response?.data?.message);
      
    }
  }

  const handleAddProductSubmit = async () => {
    try {
      const response = await axios.post('/product/create', addProductForm);
      fetchItems();
      setShowAddProductModal(false);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  }

  const handleDeleteProduct = async (id) => {
    try {
      const response = await axios.delete(`/product/delete`, { data: { id } });
      fetchItems();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  }

  useEffect(() => {
    fetchUsers();
    fetchItems();
  }, []);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
        await axios.post("/logout");

        localStorage.removeItem("Access_Token");
        localStorage.removeItem("user");
        localStorage.removeItem("userType");

        // navigate("/login");
        // window.location.href = "/login";

        setUser(null);
        setToken(null);
        setUserType(null);

    } catch (error) {
        alert("Logout failed: " + (error.response?.data?.message || error.message));
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
      // console.log(user, token, userType);
      if (!user && !token && !userType) {
        navigate("/login");
      }
    }, [user, token, userType, navigate]);

  return (
    <div className="page">
      <Header />
      <div className="sign-out-container">
        <button type="button" className="button" onClick={handleLogout} disabled={isLoading}>
          {isLoading ? "Loading..." : "Sign Out"}
        </button>
      </div>
      <h2 className="title">Admin</h2>

      {showUserModal && editUser && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Edit User</h3>
            <form
              onSubmit={e => {
                e.preventDefault();
                handleUserSubmit(editUser);
              }}
            >
              <label>
                Waste:
                <input
                  type="number"
                  value={userForm.waste}
                  placeholder='Add waste amount'
                  onChange={e => setUserForm({ ...userForm, waste: e.target.value })}
                  
                />
              </label>
              {/* Only show Money input if user is a normal user */}
              {editUser.user_type === 'user' && (
                <label>
                  Money:
                  <input
                    type="number"
                    value={userForm.money}
                    placeholder='Add money amount'
                    onChange={e => setUserForm({ ...userForm, money: e.target.value })}
                    
                  />
                </label>
              )}
              <div className="button-container">
                <button type="submit">Save</button>
                <button type="button" onClick={() => {
                  setShowUserModal(false);
                  setEditUser(null);
                  setUserForm({ waste: '', money: '' });
                }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showProductModal && editProduct && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Edit Product</h3>
            <form
              onSubmit={e => {
                e.preventDefault();
                handleEditProductSubmit(editProduct);
                setEditProduct(null);
                setProductForm({ name: '', description: '', price: '', quantity: '', image: '' });
              }}
            >
              <label>
                Name:
                <input
                  type="text"
                  value={productForm.name || editProduct.name}
                  onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                  required
                />
              </label>
              <label>
                Description:
                <input
                  type="text"
                  value={productForm.description || editProduct.description}
                  onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                  required
                />
              </label>
              <label>
                Price:
                <input
                  type="number"
                  min="0"
                  value={productForm.price || editProduct.price}
                  onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                  required
                />
              </label>
              <label>
                Quantity:
                <input
                  type="number"
                  min="1"
                  value={productForm.quantity || editProduct.quantity}
                  onChange={e => setProductForm({ ...productForm, quantity: e.target.value })}
                  required
                />
              </label>
              <label>
                Image (string):
                <input
                  type="text"
                  value={productForm.image || editProduct.image}
                  onChange={e => setProductForm({ ...productForm, image: e.target.value })}
                  required
                />
              </label>
              <button type="submit">Save</button>
              <button
                type="button"
                onClick={() => {
                  setShowProductModal(false);
                  setEditProduct(null);
                  setProductForm({ name: '', description: '', price: '', quantity: '', image: '' });
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {showAddProductModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Add Product</h3>
            <form
              onSubmit={e => {
                e.preventDefault();
                handleAddProductSubmit()
                setShowAddProductModal(false);
                setAddProductForm({ name: '', description: '', price: '', quantity: '', image: '' });
              }}
            >
              <label>
                Name:
                <input
                  type="text"
                  placeholder='Add product name'
                  value={addProductForm.name}
                  onChange={e => setAddProductForm({ ...addProductForm, name: e.target.value })}
                  required
                />
              </label>
              <label>
                Description:
                <input
                  type="text"
                  placeholder='Add product description'
                  value={addProductForm.description}
                  onChange={e => setAddProductForm({ ...addProductForm, description: e.target.value })}
                  required
                />
              </label>
              <label>
                Price:
                <input
                  type="number"
                  placeholder='Add product price'
                  min="0"
                  value={addProductForm.price}
                  onChange={e => setAddProductForm({ ...addProductForm, price: e.target.value })}
                  required
                />
              </label>
              <label>
                Quantity:
                <input
                  type="number"
                  placeholder='Add product quantity'
                  min="1"
                  value={addProductForm.quantity}
                  onChange={e => setAddProductForm({ ...addProductForm, quantity: e.target.value })}
                  required
                />
              </label>
              <label>
                Image (string):
                <input
                  type="text"
                  placeholder='Add product image'
                  value={addProductForm.image}
                  onChange={e => setAddProductForm({ ...addProductForm, image: e.target.value })}
                  required
                />
              </label>
              <button 
                type="submit"
                
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddProductModal(false);
                  setAddProductForm({ name: '', description: '', price: '', quantity: '', image: '' });
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      <main className="admin-panels">
        {/* Panel User & Company */}
        <section className="panel">
          <div className='panel-header'>
            <h3 className="panel-title">User & Company</h3>
          </div>
          { users.length === 0 && <p>Loading Users</p> }
          <ul className="list">
            {users.map((user, i) => (
              <li className="list-item" key={user.id}>
                <span>{i + 1}</span>
                <span>{user.username}</span>
                <button className="edit-btn" onClick={() => {setEditUser(user); setShowUserModal(true); setUserForm({waste: '', money: ''})}}>Edit</button>
              </li>
            ))}
          </ul>
        </section>

        {/* Panel Items */}
        <section className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Items</h3>
            <button className="add-btn" onClick={() => setShowAddProductModal(true)}>Add</button>
          </div>
          { items.length === 0 && <p>Loading Products</p> }
          <ul className="list">
            {items.map((item, i) => (
              <li className="list-item" key={item.id}>
                <span>{i+1}</span>
                <span>{item.name}</span>
                <div className="icon-actions">
                  <button className="edit-btn" onClick={() => {setShowProductModal(true); setEditProduct(item)}}>✎</button>
                  <button className="delete-btn" onClick={() => handleDeleteProduct(item.id)}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AdminPage;
