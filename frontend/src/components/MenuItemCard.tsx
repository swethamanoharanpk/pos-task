import { type MenuItem } from '../data/menuItems';

interface MenuItemCardProps {
    item: MenuItem;
    onAddToCart: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
    return (
        <div
            onClick={() => onAddToCart(item)}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden flex flex-col group p-3"
        >
            <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-3">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="flex flex-col flex-grow">
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.name}</h3>
                <p className="text-gray-500 text-xs font-medium">${item.price.toFixed(2)}</p>
            </div>
        </div>
    );
}
