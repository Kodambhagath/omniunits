
import React, { useState, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';

const UNITS: Record<string, Record<string, number>> = {
  Length: { Meters: 1, Kilometers: 0.001, Centimeters: 100, Millimeters: 1000, Miles: 0.000621371, Feet: 3.28084, Inches: 39.3701 },
  Weight: { Grams: 1, Kilograms: 0.001, Milligrams: 1000, Pounds: 0.00220462, Ounces: 0.035274 },
  Volume: { Liters: 1, Milliliters: 1000, Gallons: 0.264172, Cups: 4.22675 }
};

const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState('Length');
  const [value, setValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState('Meters');
  const [toUnit, setToUnit] = useState('Kilometers');
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    const fromRate = UNITS[category][fromUnit];
    const toRate = UNITS[category][toUnit];
    const val = parseFloat(value) || 0;
    setResult((val / fromRate) * toRate);
  }, [value, fromUnit, toUnit, category]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    const units = Object.keys(UNITS[cat]);
    setFromUnit(units[0]);
    setToUnit(units[1]);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex justify-center space-x-2">
        {Object.keys(UNITS).map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${category === cat ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-4">
        <div className="space-y-2">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full p-4 text-xl font-bold bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 focus:outline-none"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm"
          >
            {Object.keys(UNITS[category]).map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <div className="flex justify-center">
          <button 
            onClick={() => { const temp = fromUnit; setFromUnit(toUnit); setToUnit(temp); }}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
          >
            <ArrowLeftRight className="w-5 h-5 text-indigo-600" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="w-full p-4 text-xl font-bold bg-indigo-50 dark:bg-indigo-900/30 border-2 border-indigo-100 dark:border-indigo-900/40 rounded-xl text-indigo-600 dark:text-indigo-400">
            {result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm"
          >
            {Object.keys(UNITS[category]).map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
