import React, { useRef, useEffect } from 'react';

interface DualRangeSliderProps {
  min: number;
  max: number;
  minVal: number;
  maxVal: number;
  onChange: (min: number, max: number) => void;
  unit?: string;
  step?: number;
}

const DualRangeSlider: React.FC<DualRangeSliderProps> = ({ 
  min, 
  max, 
  minVal, 
  maxVal, 
  onChange,
  unit = '',
  step = 1
}) => {
  const minValRef = useRef(minVal);
  const maxValRef = useRef(maxVal);
  const range = useRef<HTMLDivElement>(null);

  // Convert to percentage
  const getPercent = (value: number) => Math.round(((value - min) / (max - min)) * 100);

  // Update width of the active range track
  useEffect(() => {
    const minPercent = getPercent(minVal);
    const maxPercent = getPercent(maxVal);

    if (range.current) {
      range.current.style.left = `${minPercent}%`;
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [minVal, maxVal, min, max]);

  return (
    <div className="flex flex-col w-full">
      {/* Visual Slider */}
      <div className="relative w-full h-12 flex items-center mb-1">
        <input
          type="range"
          min={min}
          max={max}
          value={minVal}
          step={step}
          onChange={(event) => {
            const value = Math.min(Number(event.target.value), maxVal - 1);
            onChange(value, maxVal);
            minValRef.current = value;
          }}
          className="range-slider-input"
          style={{ zIndex: minVal > max - 100 ? 5 : 3 }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={maxVal}
          step={step}
          onChange={(event) => {
            const value = Math.max(Number(event.target.value), minVal + 1);
            onChange(minVal, value);
            maxValRef.current = value;
          }}
          className="range-slider-input z-4"
        />

        {/* Track */}
        <div className="relative w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            ref={range}
            className="absolute h-full bg-primary rounded-full"
          />
        </div>
      </div>

      {/* Numeric Inputs (Clean look) */}
      <div className="flex justify-between items-center gap-4">
        <div className="relative group flex-1">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">{unit}</span>
           <input 
             type="number" 
             value={minVal}
             min={min}
             max={maxVal}
             onChange={(e) => {
               const val = Math.max(min, Math.min(Number(e.target.value), maxVal - step));
               onChange(val, maxVal);
             }}
             className="w-full pl-7 pr-2 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-semibold text-gray-700 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-center"
           />
        </div>
        <div className="w-2 h-0.5 bg-gray-200"></div>
        <div className="relative group flex-1">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">{unit}</span>
           <input 
             type="number" 
             value={maxVal}
             min={minVal}
             max={max}
             onChange={(e) => {
               const val = Math.min(max, Math.max(Number(e.target.value), minVal + step));
               onChange(minVal, val);
             }}
             className="w-full pl-7 pr-2 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-semibold text-gray-700 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-center"
           />
        </div>
      </div>
    </div>
  );
};

export default DualRangeSlider;