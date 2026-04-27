import React, { useState, useEffect } from 'react';
import './order.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets } from '../../assets/assets';

const Order = ({ url }) => {
    const [orders, setOrders] = useState([]);
    const fetchAllOrders = async () => {
        try {
            const response = await axios.get(`${url}/api/order/list`);
            if (response.data.success) {
                setOrders(response.data.data);
                console.log(response.data.data);
            } else {
                toast.error('Error fetching orders');
            }
        } catch (error) {
            toast.error('An error occurred while fetching orders');
            console.error(error);
        }
    };

    useEffect(() => {
        fetchAllOrders();
    }, []);

    return (
        <div className="order add">
            <h3>Orders</h3>
            <div className="orderlist">
                {[...orders].reverse().map((order) => (
                    <div key={order._id} className="myorders-order">
                        <div className="order-details">
                            <img src={assets.parcel_icon} alt="Parcel Icon" />
                            <p>
                                <strong>Order ID:</strong> {order._id}
                            </p>
                            <div className='food'>
                                <strong>Items:</strong>
                                <ul>
                                    {order.items &&
                                        Object.values(order.items).map((item, index) => (
                                            <li key={index}>
                                                {item.name} - {item.quantity} - Rs. {item.price}
                                            </li>
                                        ))}
                                </ul>

                                <p><strong>Amount:</strong> Rs. {order.amount}</p>
                            </div>
                            <div className='userdetails'>

                                <p><strong>Mobile:</strong> {order.phone}</p>
                                <p><strong>Address:</strong> {order.address}</p>
                                <p><strong>date:</strong> {order.date}</p>
                            </div>
                            <select >
                                <option value="Food Procesing">Food Procesing</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                            </select>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Order;
