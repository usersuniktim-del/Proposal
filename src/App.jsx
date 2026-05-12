import React from 'react';
import { useApp } from './context/AppContext';
import PatientView from './components/PatientView';
import PharmacyView from './components/PharmacyView';
import DriverView from './components/DriverView';
import { User, ClipboardList, Truck, Info } from 'lucide-react';
import { clsx } from 'clsx';

function App() {
  const { role, setRole } = useApp();

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      {/* Demo Role Switcher (Bottom Nav) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 flex justify-around items-center h-16 max-w-md mx-auto shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setRole('patient')}
          className={clsx(
            "flex flex-col items-center gap-1 transition-colors w-full",
            role === 'patient' ? "text-blue-600" : "text-slate-400"
          )}
        >
          <User size={20} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Patient</span>
        </button>
        <button
          onClick={() => setRole('pharmacy')}
          className={clsx(
            "flex flex-col items-center gap-1 transition-colors w-full",
            role === 'pharmacy' ? "text-emerald-600" : "text-slate-400"
          )}
        >
          <ClipboardList size={20} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Pharmacy</span>
        </button>
        <button
          onClick={() => setRole('driver')}
          className={clsx(
            "flex flex-col items-center gap-1 transition-colors w-full",
            role === 'driver' ? "text-slate-900" : "text-slate-400"
          )}
        >
          <Truck size={20} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Driver</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="pb-16 min-h-screen flex flex-col items-center">
        <div className="w-full max-w-md bg-white shadow-xl min-h-screen">
          {role === 'patient' && <PatientView />}
          {role === 'pharmacy' && <PharmacyView />}
          {role === 'driver' && <DriverView />}
        </div>
      </main>

      {/* Helper floating info for demo */}
      <div className="hidden md:block fixed right-8 top-8 w-64 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 z-50">
        <div className="flex items-center gap-2 text-blue-600 mb-3">
          <Info size={20} />
          <h3 className="font-bold">Demo Guide</h3>
        </div>
        <ol className="text-sm space-y-4 text-slate-600">
          <li>1. As <b>Patient</b>, add items to cart and place an order.</li>
          <li>2. Switch to <b>Pharmacy</b> to prepare the order.</li>
          <li>3. Switch to <b>Driver</b> to pick up and deliver.</li>
          <li>4. Switch back to <b>Patient</b> to see status updates.</li>
        </ol>
      </div>
    </div>
  );
}

export default App;
