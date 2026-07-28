import React, { useState } from 'react';
import { ShoppingBag, BookOpen, BarChart3, Plus, Minus, Search, CheckCircle, Clock, Trash2 } from 'lucide-react';

// 1. የምርቶች ዳታ (Products with Cost Price for Profit Calculation)
const INITIAL_PRODUCTS = [
  { id: 'berbere', name: 'Berbere', amharic: 'በርበሬ', price: 120, costPrice: 90, icon: '🌶️' },
  { id: 'shiro', name: 'Shiro', amharic: 'ሽሮ', price: 85, costPrice: 60, icon: '🌾' },
  { id: 'mitmita', name: 'Mitmita', amharic: 'ሚጥሚጣ', price: 180, costPrice: 130, icon: '🔥' },
  { id: 'turmeric', name: 'Turmeric', amharic: 'እርድ', price: 95, costPrice: 70, icon: '✨' },
  { id: 'korerima', name: 'Korerima', amharic: 'ኮረሪማ', price: 260, costPrice: 200, icon: '🌿' },
  { id: 'fenugreek', name: 'Fenugreek', amharic: 'አብሽ', price: 70, costPrice: 50, icon: '🧄' },
];

const WEIGHT_OPTIONS = [
  { label: '¼ kg', val: 0.25 },
  { label: '½ kg', val: 0.5 },
  { label: '1 kg', val: 1 },
  { label: '2 kg', val: 2 },
];

export default function BaltnaFlowFullPrototype() {
  const [activeTab, setActiveTab] = useState('sale'); // 'sale' | 'ledger' | 'summary'
  
  // State 1: Products
  const [products] = useState(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedWeight, setSelectedWeight] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [paymentMode, setPaymentMode] = useState('Cash'); // Cash, Telebirr, Credit
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // State 2: Sales Log
  const [salesLog, setSalesLog] = useState([
    { id: 1, name: 'Berbere', weight: '2kg', price: 240, cost: 180, mode: 'Cash', time: '08:30', icon: '🌶️' },
    { id: 2, name: 'Shiro', weight: '500g', price: 42.50, cost: 30, mode: 'Telebirr', time: '09:15', icon: '🌾' },
  ]);

  // State 3: Debt Ledger (የዱቤ መዝገብ)
  const [debts, setDebts] = useState([
    { id: 101, customer: 'Almaz T.', phone: '0911223344', item: 'Korerima (250g)', amount: 65, paid: 0, date: 'Today 10:02' },
    { id: 102, customer: 'Yonas K.', phone: '0922334455', item: 'Fenugreek (1kg)', amount: 70, paid: 20, date: 'Yesterday' },
  ]);

  const [ledgerSearch, setLedgerSearch] = useState('');

  // Calculations
  const unitPrice = selectedProduct.price * selectedWeight;
  const totalPrice = unitPrice * quantity;
  const totalCost = selectedProduct.costPrice * selectedWeight * quantity;

  // Analytics Calculations
  const totalSalesRevenue = salesLog.reduce((acc, curr) => acc + curr.price, 0);
  const totalSalesCost = salesLog.reduce((acc, curr) => acc + curr.cost, 0);
  const netProfit = totalSalesRevenue - totalSalesCost;
  const totalOutstandingCredit = debts.reduce((acc, curr) => acc + (curr.amount - curr.paid), 0);

  // Handlers
  const handleRegisterSale = () => {
    if (paymentMode === 'Credit') {
      if (!customerName.trim()) {
        alert('እባክዎን የዱቤ ደንበኛውን ስም ያስገቡ!');
        return;
      }
      // Add to Debt Ledger
      const newDebt = {
        id: Date.now(),
        customer: customerName,
        phone: customerPhone || 'ስልክ አልተመዘገበም',
        item: `${selectedProduct.name} (${selectedWeight >= 1 ? `${selectedWeight}kg` : `${selectedWeight * 1000}g`}) x${quantity}`,
        amount: totalPrice,
        paid: 0,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setDebts([newDebt, ...debts]);
    }

    const newSale = {
      id: Date.now(),
      name: selectedProduct.name,
      weight: selectedWeight >= 1 ? `${selectedWeight}kg` : `${selectedWeight * 1000}g`,
      price: totalPrice,
      cost: totalCost,
      mode: paymentMode,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      customer: paymentMode === 'Credit' ? customerName : null,
      icon: selectedProduct.icon
    };

    setSalesLog([newSale, ...salesLog]);
    setCustomerName('');
    setCustomerPhone('');
    alert(`ሽያጭ ተመዝግቧል፦ ETB ${totalPrice.toFixed(2)} (${paymentMode})`);
  };

  const handleSettleDebt = (debtId, payAmount) => {
    setDebts(debts.map(d => {
      if (d.id === debtId) {
        const updatedPaid = d.paid + payAmount;
        return { ...d, paid: updatedPaid > d.amount ? d.amount : updatedPaid };
      }
      return d;
    }));
  };

  return (
    <div className="min-h-screen bg-[#0C0A09] text-stone-200 p-4 max-w-md mx-auto font-sans pb-28">
      
      {/* Top Header */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-500 font-bold text-xl">
            🔥
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide">Baltna<span className="text-orange-500">Flow</span></h1>
            <p className="text-[10px] text-stone-500 tracking-wider uppercase">spice shop · pos prototype</p>
          </div>
        </div>
        <div className="bg-orange-950/40 border border-orange-500/30 px-3 py-1 rounded-full text-orange-400 font-mono text-xs font-semibold">
          📈 ETB {totalSalesRevenue.toFixed(2)}
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <button
          onClick={() => setActiveTab('sale')}
          className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all ${
            activeTab === 'sale'
              ? 'bg-orange-950/40 border-orange-500 text-orange-400 shadow-[0_0_10px_rgba(234,88,12,0.2)]'
              : 'bg-stone-900/60 border-stone-800 text-stone-400'
          }`}
        >
          <ShoppingBag className="w-4 h-4 mb-1" />
          <span className="text-xs font-semibold">Sale (ሽያጭ)</span>
        </button>

        <button
          onClick={() => setActiveTab('ledger')}
          className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all relative ${
            activeTab === 'ledger'
              ? 'bg-orange-950/40 border-orange-500 text-orange-400 shadow-[0_0_10px_rgba(234,88,12,0.2)]'
              : 'bg-stone-900/60 border-stone-800 text-stone-400'
          }`}
        >
          {totalOutstandingCredit > 0 && (
            <span className="absolute top-2 right-4 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          )}
          <BookOpen className="w-4 h-4 mb-1" />
          <span className="text-xs font-semibold">Ledger (ዱቤ)</span>
        </button>

        <button
          onClick={() => setActiveTab('summary')}
          className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all ${
            activeTab === 'summary'
              ? 'bg-orange-950/40 border-orange-500 text-orange-400 shadow-[0_0_10px_rgba(234,88,12,0.2)]'
              : 'bg-stone-900/60 border-stone-800 text-stone-400'
          }`}
        >
          <BarChart3 className="w-4 h-4 mb-1" />
          <span className="text-xs font-semibold">Summary (ትርፍ)</span>
        </button>
      </div>

      {/* TAB 1: QUICK SALE SCREEN */}
      {activeTab === 'sale' && (
        <>
          {/* 1. SELECT PRODUCT */}
          <div className="mb-5">
            <h2 className="text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-2.5">1. Select Product (ምርት)</h2>
            <div className="grid grid-cols-3 gap-2">
              {products.map((prod) => {
                const isSelected = selectedProduct.id === prod.id;
                return (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className={`p-2.5 rounded-2xl border text-center transition-all relative flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-orange-950/40 border-orange-500 shadow-[0_0_12px_rgba(234,88,12,0.2)]'
                        : 'bg-stone-900/50 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    {isSelected && <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>}
                    <span className="text-2xl mb-1">{prod.icon}</span>
                    <span className="text-xs font-bold text-white">{prod.name}</span>
                    <span className="text-[10px] text-stone-400">{prod.amharic}</span>
                    <span className="text-[11px] font-mono text-orange-400 mt-1">{prod.price} <span className="text-[9px] text-stone-500">/kg</span></span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. WEIGHT SELECTION */}
          <div className="mb-5">
            <h2 className="text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-2.5">2. Weight (መጠን)</h2>
            <div className="grid grid-cols-4 gap-2">
              {WEIGHT_OPTIONS.map((w) => (
                <button
                  key={w.label}
                  onClick={() => setSelectedWeight(w.val)}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                    selectedWeight === w.val
                      ? 'bg-orange-600 border-orange-500 text-white shadow-[0_0_12px_rgba(234,88,12,0.3)]'
                      : 'bg-stone-900/60 border-stone-800 text-stone-300'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. CALCULATION CARD */}
          <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-3.5 mb-5">
            <div className="flex justify-between items-center mb-2">
              <div className="text-[11px] font-mono text-stone-400 uppercase">
                {selectedProduct.name} · {selectedWeight >= 1 ? `${selectedWeight}KG` : `${selectedWeight * 1000}G`}
              </div>
              <div className="flex items-center gap-2 bg-stone-950 border border-stone-800 rounded-lg p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded bg-stone-900 flex items-center justify-center text-stone-300"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono text-xs font-bold text-white px-1">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 rounded bg-stone-900 flex items-center justify-center text-stone-300"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="text-[11px] font-mono text-stone-500 mb-3">
              ETB {selectedProduct.price}.00/kg → ETB {unitPrice.toFixed(2)}/unit
            </div>

            <div className="border-t border-stone-800 pt-2 flex justify-between items-end">
              <div>
                <div className="text-[9px] font-mono text-stone-500 uppercase">TOTAL</div>
                <div className="text-2xl font-mono font-bold text-orange-500">
                  ETB {totalPrice.toFixed(2)}
                </div>
              </div>
              <span className="text-2xl">{selectedProduct.icon}</span>
            </div>
          </div>

          {/* 4. PAYMENT MODE */}
          <div className="mb-5">
            <h2 className="text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-2.5">3. Payment Mode (የክፍያ መንገድ)</h2>
            <div className="grid grid-cols-3 gap-2 mb-2.5">
              {[
                { id: 'Cash', label: 'Cash', icon: '💵' },
                { id: 'Telebirr', label: 'Telebirr', icon: '📱' },
                { id: 'Credit', label: 'Credit (ዱቤ)', icon: '📝' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setPaymentMode(mode.id)}
                  className={`py-2 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                    paymentMode === mode.id
                      ? mode.id === 'Cash' 
                        ? 'bg-emerald-950/40 border-emerald-500 text-emerald-400'
                        : mode.id === 'Telebirr'
                        ? 'bg-blue-950/40 border-blue-500 text-blue-400'
                        : 'bg-red-950/40 border-red-500 text-red-400'
                      : 'bg-stone-900/60 border-stone-800 text-stone-400'
                  }`}
                >
                  <span>{mode.icon}</span>
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>

            {paymentMode === 'Credit' && (
              <div className="space-y-2 bg-red-950/20 border border-red-900/40 p-3 rounded-xl">
                <input
                  type="text"
                  placeholder="የደንበኛ ስም (e.g. Almaz T.)..."
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-red-500"
                />
                <input
                  type="text"
                  placeholder="የስልክ ቁጥር (አማራጭ)..."
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-red-500"
                />
              </div>
            )}
          </div>

          {/* 5. TODAY'S RECENT LOG */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h2 className="text-[11px] font-mono text-stone-500 uppercase tracking-wider">Today's Log ({salesLog.length})</h2>
            </div>
            <div className="space-y-2">
              {salesLog.map((log) => (
                <div key={log.id} className="bg-stone-900/60 border border-stone-800/80 rounded-xl p-2.5 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{log.icon}</span>
                    <div>
                      <div className="font-bold text-white">{log.name} <span className="text-stone-500 font-normal">({log.weight})</span></div>
                      <div className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                        <span className={`px-1.5 py-0.2 rounded font-medium ${
                          log.mode === 'Cash' ? 'text-emerald-400 bg-emerald-950/60' :
                          log.mode === 'Telebirr' ? 'text-blue-400 bg-blue-950/60' : 'text-red-400 bg-red-950/60'
                        }`}>{log.mode}</span>
                        {log.customer && <span>• 👤 {log.customer}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="font-bold text-orange-400">ETB {log.price.toFixed(2)}</div>
                    <div className="text-[9px] text-stone-500">{log.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* TAB 2: CREDIT / DEBT LEDGER (የዱቤ መዝገብ) */}
      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="bg-red-950/30 border border-red-900/50 rounded-2xl p-4 text-center">
            <div className="text-xs text-stone-400 font-mono">ያልተሰበሰበ አጠቃላይ ዱቤ (Uncollected Debt)</div>
            <div className="text-3xl font-mono font-bold text-red-500 mt-1">ETB {totalOutstandingCredit.toFixed(2)}</div>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-stone-500" />
            <input
              type="text"
              placeholder="በስም ወይም በስልክ ፈልግ..."
              value={ledgerSearch}
              onChange={(e) => setLedgerSearch(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Debt List */}
          <div className="space-y-2.5">
            {debts
              .filter(d => d.customer.toLowerCase().includes(ledgerSearch.toLowerCase()) || d.phone.includes(ledgerSearch))
              .map((debt) => {
                const remaining = debt.amount - debt.paid;
                const isFullyPaid = remaining <= 0;

                return (
                  <div key={debt.id} className="bg-stone-900 border border-stone-800 rounded-xl p-3 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-sm text-white">{debt.customer}</div>
                        <div className="text-[10px] text-stone-500">📞 {debt.phone} · {debt.date}</div>
                        <div className="text-xs text-stone-300 mt-1">🛒 {debt.item}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono text-stone-400">አጠቃላይ: ETB {debt.amount}</div>
                        <div className={`text-sm font-mono font-bold ${isFullyPaid ? 'text-emerald-400' : 'text-red-400'}`}>
                          ቀሪ: ETB {remaining.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    {!isFullyPaid && (
                      <div className="flex gap-2 pt-2 border-t border-stone-800/60">
                        <button
                          onClick={() => handleSettleDebt(debt.id, remaining)}
                          className="flex-1 bg-emerald-900/40 hover:bg-emerald-800/60 border border-emerald-700/50 text-emerald-300 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> ሙሉውን ከፈለ
                        </button>
                        <button
                          onClick={() => {
                            const p = prompt('የከፈለውን መጠን ያስገቡ (ETB):');
                            if (p && !isNaN(p)) handleSettleDebt(debt.id, parseFloat(p));
                          }}
                          className="px-3 bg-stone-800 hover:bg-stone-700 text-stone-300 py-1.5 rounded-lg text-xs font-semibold"
                        >
                          ከፊል ክፍያ
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 3: DAILY SUMMARY & PROFIT */}
      {activeTab === 'summary' && (
        <div className="space-y-4">
          <h2 className="text-xs font-mono text-stone-500 uppercase tracking-wider">Daily Financial Overview</h2>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
              <div className="text-[10px] text-stone-500 font-mono">አጠቃላይ ሽያጭ (Revenue)</div>
              <div className="text-lg font-mono font-bold text-orange-400 mt-1">ETB {totalSalesRevenue.toFixed(2)}</div>
            </div>

            <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
              <div className="text-[10px] text-stone-500 font-mono">የተጣራ ትርፍ (Net Profit)</div>
              <div className="text-lg font-mono font-bold text-emerald-400 mt-1">ETB {netProfit.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5 space-y-2">
            <h3 className="text-xs font-bold text-stone-300 mb-2">የክፍያ መንገዶች ክፍፍል (Payment Breakdown)</h3>
            
            <div className="flex justify-between text-xs py-1 border-b border-stone-800/60">
              <span className="text-emerald-400 font-semibold">💵 ካሽ (Cash)</span>
              <span className="font-mono text-white">ETB {salesLog.filter(s => s.mode === 'Cash').reduce((a,c) => a+c.price, 0).toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xs py-1 border-b border-stone-800/60">
              <span className="text-blue-400 font-semibold">📱 ቴሌብር (Telebirr)</span>
              <span className="font-mono text-white">ETB {salesLog.filter(s => s.mode === 'Telebirr').reduce((a,c) => a+c.price, 0).toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xs py-1">
              <span className="text-red-400 font-semibold">📝 ዱቤ (Credit)</span>
              <span className="font-mono text-white">ETB {salesLog.filter(s => s.mode === 'Credit').reduce((a,c) => a+c.price, 0).toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Register Button (Visible only in Sale tab) */}
      {activeTab === 'sale' && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-linear-to-t from-[#0C0A09] via-[#0C0A09]/95 to-transparent max-w-md mx-auto z-50">
          <button
            onClick={handleRegisterSale}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3.5 px-6 rounded-2xl shadow-[0_0_20px_rgba(234,88,12,0.4)] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Register Sale — ETB {totalPrice.toFixed(2)}</span>
          </button>
        </div>
      )}

    </div>
  );
}