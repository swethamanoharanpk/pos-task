import { type MenuItem } from '../data/menuItems';
import MenuItemCard from './MenuItemCard';

interface MenuGridProps {
    items: MenuItem[];
    onAddToCart: (item: MenuItem) => void;
}

export default function MenuGrid({ items, onAddToCart }: MenuGridProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-y-auto h-full">
            {items.map((item) => (
                <MenuItemCard
                    key={item.id}
                    item={item}
                    onAddToCart={onAddToCart}
                />
            ))}
        </div>
    );
}
