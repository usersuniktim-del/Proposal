import React from 'react';
import { useApp } from '../context/AppContext';
import { Truck, Navigation, CheckCircle, PackageCheck, AlertCircle } from 'lucide-react';

const DriverView = () => {
  const { orders, pickUpOrder, completeDelivery } = useApp();

  const availableOrders = orders.filter(o => o.status === 'ready');
  const myActiveOrders = orders.filter(o => o.status === 'in-transit');
  const completedOrders = orders.filter(o => o.status === 'delivered');

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen pb-20">
      <header className="bg-slate-900 text-white p-4 sticky top-0 z-10 shadow-md">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Truck /> Driver Hub
        </h1>
      </header>

      <div className="p-4">
        {/* Active Deliveries */}
        <section className="mb-8">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Navigation size={18} className="text-blue-500" /> Current Task
          </h2>

          {myActiveOrders.length === 0 ? (
            <div className="bg-blue-50 rounded-xl p-6 text-center border border-blue-100">
              <p className="text-blue-600 text-sm font-medium">No active delivery. Pick up an order below!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myActiveOrders.map(order => (
                <div key={order.id} className="bg-white rounded-xl shadow-lg border-l-4 border-blue-500 overflow-hidden">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{order.patient.name}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <Navigation size={14} /> {order.patient.address}
                        </p>
                      </div>
                      <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-1 rounded">IN TRANSIT</span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg mb-4">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-1">Order Details</p>
                      <p className="text-sm">{order.items.length} item(s) to deliver</p>
                    </div>

                    <button
                      onClick={() => completeDelivery(order.id)}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                    >
                      <CheckCircle size={20} /> Complete Delivery
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Available Pickup Section */}
        <section className="mb-8">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <PackageCheck size={18} className="text-emerald-500" /> Available for Pickup
          </h2>

          {availableOrders.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border-2 border-dashed border-slate-200">
              <AlertCircle className="mx-auto text-slate-300 mb-2" />
              <p className="text-slate-400">Searching for ready orders...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {availableOrders.map(order => (
                <div key={order.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono font-bold text-slate-400">{order.id}</span>
                    <span className="text-xs text-slate-500">2.4 miles away</span>
                  </div>
                  <h3 className="font-bold mb-1">Wellness Pharmacy #42</h3>
                  <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
                    <Navigation size={12} /> 888 Pharmacy Ave, Wellness City
                  </p>

                  <button
                    onClick={() => pickUpOrder(order.id)}
                    className="w-full border-2 border-slate-900 text-slate-900 py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white transition-all"
                  >
                    Start Pickup
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Completed deliveries */}
        {completedOrders.length > 0 && (
          <section>
            <h2 className="font-bold text-slate-800 mb-4">Completed Today</h2>
            <div className="space-y-2">
              {completedOrders.map(order => (
                <div key={order.id} className="bg-green-50 p-3 rounded-lg flex items-center justify-between border border-green-100">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-sm font-medium">{order.patient.name}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{order.id}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default DriverView;
