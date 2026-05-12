import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('patient'); // patient, pharmacy, driver
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);

  const inventory = [
    { id: 1, name: 'Amoxicillin', price: 15.99, description: 'Antibiotic for various infections.' },
    { id: 2, name: 'Ibuprofen', price: 8.50, description: 'Pain reliever and fever reducer.' },
    { id: 3, name: 'Lisinopril', price: 12.00, description: 'High blood pressure medication.' },
    { id: 4, name: 'Metformin', price: 10.25, description: 'Diabetes management.' },
    { id: 5, name: 'Atorvastatin', price: 22.50, description: 'Cholesterol-lowering medication.' },
  ];

  const addToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const createOrder = (patientInfo) => {
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      patient: patientInfo,
      status: 'pending', // pending, ready, in-transit, delivered
      createdAt: new Date().toISOString(),
      history: [{ status: 'pending', time: new Date().toISOString() }],
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: newStatus,
            history: [...order.history, { status: newStatus, time: new Date().toISOString() }],
          };
        }
        return order;
      })
    );
  };

  const markOrderReady = (orderId) => updateOrderStatus(orderId, 'ready');
  const pickUpOrder = (orderId) => updateOrderStatus(orderId, 'in-transit');
  const completeDelivery = (orderId) => updateOrderStatus(orderId, 'delivered');

  const value = {
    role,
    setRole,
    orders,
    cart,
    inventory,
    addToCart,
    removeFromCart,
    createOrder,
    markOrderReady,
    pickUpOrder,
    completeDelivery,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
