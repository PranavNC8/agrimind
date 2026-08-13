import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search, Loader2 } from 'lucide-react';
import { searchLocation } from '../services/api';

export const LocationInput = ({ value, onChange, onSelectLocation }) => {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = async (e) => {
    const text = e.target.value;
    setQuery(text);
    onChange(text);

    if (text.trim().length >= 2) {
      setIsSearching(true);
      try {
        const data = await searchLocation(text.trim());
        setSuggestions(data.results || []);
        setIsOpen(true);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSelect = (item) => {
    const formattedName = `${item.name}${item.admin1 ? `, ${item.admin1}` : ''}${item.country ? `, ${item.country}` : ''}`;
    setQuery(formattedName);
    onChange(formattedName);
    if (onSelectLocation) {
      onSelectLocation(item);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-body-md font-medium text-on-surface mb-2" htmlFor="location">
        Farm Location
      </label>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary">
          <MapPin className="w-5 h-5 text-primary" />
        </span>
        <input
          id="location"
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder="e.g., Nashik, Maharashtra"
          required
          className="premium-input block w-full pl-11 pr-10 py-3 border border-[#E5E7EB] bg-white rounded-lg text-body-md text-on-surface placeholder-secondary transition-all outline-none"
        />
        {isSearching && (
          <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <Loader2 className="w-4 h-4 text-primary animate-spin" />
          </span>
        )}
      </div>

      {/* Auto-complete Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <ul className="absolute z-50 mt-1 w-full bg-white border border-[#E5E7EB] rounded-lg shadow-lg max-h-60 overflow-auto py-1">
          {suggestions.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className="px-4 py-2.5 hover:bg-surface-container-low cursor-pointer flex items-start gap-2.5 transition-colors border-b border-[#F0F0F0] last:border-b-0"
            >
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-body-md font-medium text-on-surface">
                  {item.name}
                  {item.admin1 && <span className="text-secondary font-normal">, {item.admin1}</span>}
                </div>
                <div className="text-label-sm text-tertiary">
                  {item.country || 'India'} {item.elevation ? `• ${item.elevation}m elev.` : ''}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
