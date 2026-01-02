import { useState } from 'react';
import { type MenuItem } from '../data/menuItems';
import { Minus, Plus, CreditCard, Banknote } from 'lucide-react';

interface CartItem extends MenuItem {
    quantity: number;
}

interface CartPanelProps {
    cartItems: CartItem[];
    onUpdateQuantity: (itemId: number, delta: number) => void;
    onPlaceOrder: (details: { tableNo: string, customerName: string }) => void;
}

export default function CartPanel({ cartItems, onUpdateQuantity, onPlaceOrder }: CartPanelProps) {
    const [tableNo, setTableNo] = useState("No 1");
    const [customerName, setCustomerName] = useState("");

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax example
    const total = subtotal + tax;

    return (
        <div className="flex flex-col h-full bg-white p-6 shadow-xl w-full max-w-md">
            {/* Customer Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1">Table</label>
                    <input
                        type="text"
                        value={tableNo}
                        onChange={(e) => setTableNo(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-red-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1">Name</label>
                    <input
                        type="text"
                        placeholder="Customer Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-red-500 outline-none"
                    />
                </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto pr-2 -mr-2 mb-6">
                {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <p className="text-sm">No items in cart</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between group">
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
                                    <p className="text-xs text-gray-400">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, -1)}
                                        className="p-1 hover:bg-white rounded-md shadow-sm transition-all text-gray-600 hover:text-red-500"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, 1)}
                                        className="p-1 hover:bg-white rounded-md shadow-sm transition-all text-gray-600 hover:text-red-500"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Totals */}
            <div className="mt-auto pt-6 border-t border-dashed border-gray-200 space-y-3">
                <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-gray-100">
                    <span>Total Payable</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="flex items-center justify-center gap-2 py-3 rounded-lg border border-red-500 text-red-500 font-medium hover:bg-red-50 transition-colors">
                    <Banknote size={18} />
                    <span>Save Bill</span>
                </button>
                <button
                    onClick={() => onPlaceOrder({ tableNo, customerName })}
                    disabled={cartItems.length === 0}
                    className="flex items-center justify-center gap-2 py-3 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 shadow-md shadow-red-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <CreditCard size={18} />
                    <span>Place Order</span>
                </button>
            </div>
        </div>
    );
}
