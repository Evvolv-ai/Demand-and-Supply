import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { ProductDetails } from './pages/ProductDetails';
import { RegionProvider } from './context/RegionContext';
import { RegionSelector } from './components/dashboard/RegionSelector';

function App() {
  return (
    <RegionProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 sm:p-10">
          <header className="max-w-7xl mx-auto mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                DemandAI
              </h1>
              <p className="text-slate-500">Smart Inventory Intelligence</p>
            </div>
            <div className="flex items-center gap-4">
              <RegionSelector />
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                JS
              </div>
            </div>
          </header>

          <main className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/product/:id" element={<ProductDetails />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </RegionProvider>
  );
}

export default App;
