import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Package, MapPin, Search, Plus, Trash2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PatientView = () => {
  const { inventory, cart, addToCart, removeFromCart, createOrder, orders } = useApp();
  const [showCart, setShowCart] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    createOrder({ name: 'John Doe', address: '123 Health St, Wellness City' });
    setOrderPlaced(true);
    setShowCart(false);
    setTimeout(() => setOrderPlaced(false), 5000);
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Plus className="bg-white text-blue-600 rounded-full p-1" /> MediDrop
        </h1>
        <button
          onClick={() => setShowCart(!showCart)}
          className="relative p-2"
        >
          <ShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center border-2 border-blue-600">
              {cart.length}
            </span>
          )}
        </button>
      </header>

      {/* Hero / Search */}
      <div className="p-4 bg-blue-600 text-white pb-8">
        <h2 className="text-2xl font-bold mb-4">What do you need today?</h2>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search medications..."
            className="w-full p-3 pl-10 rounded-xl text-slate-900 outline-none"
          />
        </div>
      </div>

      <div className="p-4 -mt-4">
        {/* Active Orders */}
        {orders.length > 0 && (
          <section className="mb-6">
            <h3 className="text-slate-900 font-bold mb-3">Recent Orders</h3>
            <div className="space-y-3">
              {orders.slice(0, 2).map(order => (
                <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-slate-400">{order.id}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                      order.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Package className="text-blue-500" size={20} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{order.items.map(i => i.name).join(', ')}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin size={12} /> {order.patient.address}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Catalog */}
        <section>
          <h3 className="text-slate-900 font-bold mb-3">Popular Medications</h3>
          <div className="grid gap-4">
            {inventory.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center border border-slate-100 transition-active active:scale-95">
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500 mb-1">{item.description}</p>
                  <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black/50 z-20"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-30 p-6 shadow-2xl max-w-md mx-auto"
            >
              <h3 className="text-xl font-bold mb-4">Your Cart</h3>
              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="mx-auto text-slate-300 mb-2" size={48} />
                  <p className="text-slate-500">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="max-h-60 overflow-y-auto mb-4 space-y-3">
                    {cart.map(item => (
                      <div key={item.cartId} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-blue-600">${item.price.toFixed(2)}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.cartId)} className="text-red-500">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-slate-500">Total</span>
                      <span className="text-2xl font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200"
                    >
                      Place Delivery Order
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Success Notification */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-green-600 text-white p-4 rounded-xl shadow-lg flex items-center gap-3 z-50 max-w-sm mx-auto"
          >
            <CheckCircle />
            <div>
              <p className="font-bold">Order Placed!</p>
              <p className="text-xs opacity-90">A pharmacist will start preparing your order soon.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PatientView;
