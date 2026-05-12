import React from 'react';
import { useApp } from '../context/AppContext';
import { Package, Clock, CheckCircle2, MapPin, ClipboardList } from 'lucide-react';

const PharmacyView = () => {
  const { orders, markOrderReady } = useApp();

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const otherOrders = orders.filter(o => o.status !== 'pending');

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen pb-20">
      <header className="bg-emerald-600 text-white p-4 sticky top-0 z-10 shadow-md">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <ClipboardList /> Pharmacy Dashboard
        </h1>
      </header>

      <div className="p-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase font-bold mb-1">New Orders</p>
            <p className="text-2xl font-bold text-emerald-600">{pendingOrders.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase font-bold mb-1">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">{otherOrders.filter(o => o.status === 'ready' || o.status === 'in-transit').length}</p>
          </div>
        </div>

        {/* Pending Orders Section */}
        <section className="mb-8">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Clock size={18} className="text-orange-500" /> Action Required
          </h2>

          {pendingOrders.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border-2 border-dashed border-slate-200">
              <p className="text-slate-400">No new orders yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingOrders.map(order => (
                <div key={order.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                          {order.id}
                        </span>
                        <h3 className="font-bold mt-2">{order.patient.name}</h3>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-b border-slate-50 py-3 my-3">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">Items</p>
                      <ul className="space-y-1">
                        {order.items.map((item, idx) => (
                          <li key={idx} className="text-sm flex justify-between">
                            <span>{item.name}</span>
                            <span className="text-slate-400">x1</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                      <MapPin size={14} className="text-slate-400" />
                      {order.patient.address}
                    </div>

                    <button
                      onClick={() => markOrderReady(order.id)}
                      className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
                    >
                      <Package size={18} /> Mark as Ready for Pickup
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recently Processed */}
        <section>
          <h2 className="font-bold text-slate-800 mb-4">Processed Today</h2>
          <div className="space-y-3">
            {otherOrders.slice(0, 5).map(order => (
              <div key={order.id} className="bg-slate-100/50 p-4 rounded-xl flex items-center gap-4 border border-slate-200/50">
                <div className={`p-2 rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                  <CheckCircle2 size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{order.patient.name}</p>
                  <p className="text-xs text-slate-500">{order.items.length} items • {order.status}</p>
                </div>
                <span className="text-xs font-mono text-slate-400">{order.id}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PharmacyView;
