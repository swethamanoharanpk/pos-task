import { Search } from 'lucide-react';

interface HeaderProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

export default function Header({ searchTerm, setSearchTerm }: HeaderProps) {
    return (
        <div className="flex flex-col gap-4 p-4 pb-0">
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-500 mb-2">
                <a href="#" className="text-gray-900 font-bold border-b-2 border-red-500 pb-1">Home</a>

            </nav>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search item"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-100 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-red-200 transition-all text-sm"
                />
            </div>
        </div>
    );
}
