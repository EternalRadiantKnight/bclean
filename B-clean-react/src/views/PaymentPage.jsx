import React, { use } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./PaymentPage.css";
import { Navigate, Route, useLocation, useNavigate } from "react-router-dom";
import axios from "../axios-client";

export default function PaymentPage() {
    const location = useLocation(); //mbil data dari navigate
    const { item, quantity } = location.state || {};

    if (!item) {
    return (
        <div>
        <Header />
        <main className="main-content-payment">
            <h2>No item selected.</h2>
        </main>
        <Footer />
        </div>
    );
    }

    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate("/marketplace");
    }

    const handleBuy = async () => {
        try {
            const response = await axios.patch('/product/buy', {
                id: item.id,
                quantity: quantity,
            })
            alert("Payment successful! Thank you for your purchase.");
            navigate("/marketplace")
        } catch (error) {
            alert("Error processing payment. Please try again.");
            console.error(error);
            
        }
    }

    const subtotal = item.price * quantity;
    const shipping = 10000;
    const total = subtotal + shipping;

    return (
        <div className="payment-page">
            <Header />

            <main className="main-content-payment">
                {/* Order Summary */}
                <section className="card order-summary">
                    <h2>Order Summary</h2>
                    <img
                        src={item.image || "/item-placeholder.png"}
                        alt={item.name}
                        className="product-img"
                    />
                    <p className="item-name">{item.name}</p>
                    <p className="price">Price: Rp. {item.price.toLocaleString()}</p>
                    <p>Qty: {quantity}</p>
                    <hr />
                    <p>Subtotal: Rp. {subtotal.toLocaleString()}</p>
                    <p>Shipping: Rp. {shipping.toLocaleString()}</p>
                    <div className="order-total">
                        <b>Order Total: Rp. {total.toLocaleString()}</b>
                    </div>
                </section>
        {/* Billing Information */}
        <section className="card billing-info">
            <h2>Billing Information</h2>
            
            <div className="row">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
            </div>
            
            <input type="text" placeholder="Address" />
            <input type="text" placeholder="Country" />
            
            <div className="row">
            <input type="text" placeholder="City" />
            <input type="text" placeholder="Zip Code" />
            </div>
            
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Phone Number" />
        </section>

        {/* Payment Method */}
        <section className="card payment-method">
            <h2>Payment</h2>
            
            <div className="payment-icons">
            <button>Debit/Credit Card</button>
            </div>

            <h3>Card Information</h3>
            
            <div className="row">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
            </div>
            
            <input type="text" placeholder="Card Number" />
            <input type="text" placeholder="CVV" />
            
            <div className="row">
            <input type="text" placeholder="year" />
            <input type="text" placeholder="month" />
            </div>
            
            <div className="action-buttons">
            <button className="cancel" onClick={handleNavigate}>Cancel</button>
            <button className="submit" onClick={handleBuy}>Submit</button>
            </div>
        </section>
        </main>

        <Footer />
    </div>
    );
}