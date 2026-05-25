import { categories } from '@/backend/models/productModel';

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

const categoryIcons: Record<string, string> = {
  'Electrónica': '💻',
  'Electrodomésticos': '🏠',
  'Ropa': '👗',
  'Juguetes': '🧸',
  'Calzado': '👟',
};

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((cat) => {
        const isActive = selected === cat;
        const icon = categoryIcons[cat];
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`
              px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300
              ${isActive
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
              }
            `}
          >
            <span className="flex items-center gap-1.5">
              {icon && <span className="text-base">{icon}</span>}
              {cat}
            </span>
          </button>
        );
      })}
    </div>
  );
}
