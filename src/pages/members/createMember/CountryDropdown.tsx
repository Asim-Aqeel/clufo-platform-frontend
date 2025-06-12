import React, { useState } from 'react';

const countries = [
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  // Add more countries
];

const CountryDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const selected = countries.find(c => c.code === value) || countries[0];

  return (
    <div className="country-dropdown" style={{ position: 'relative', minWidth: 80 }}>
      <div
        className="country-dropdown-selected"
        onClick={() => setOpen(!open)}
        style={{
          border: '1px solid #cbd0dd',
          borderRadius: 6,
          padding: '6px 13px',
          cursor: 'pointer',
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          minWidth: 80
        }}
      >
        <span style={{ fontSize: 16 }}>{selected.flag}</span>
        <span style={{ fontSize: 12 }}>{selected.dialCode}</span>
        
        <span style={{ marginLeft: 'auto', fontSize: 12 }}>▼</span>
      </div>
      {open && (
        <div
          className="country-dropdown-list"
          style={{
            position: 'absolute',
            top: '110%',
            left: 0,
            right: 0,
            zIndex: 20,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 6,
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          {countries.map(country => (
            <div
              key={country.code}
              onClick={() => {
                onChange(country.code);
                setOpen(false);
              }}
              style={{
                padding: '8px 10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: value === country.code ? '#f5f7fa' : '#fff'
              }}
            >
              <span style={{ fontSize: 20 }}>{country.flag}</span>
              <span style={{ fontSize: 12 }}>{country.dialCode}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountryDropdown;
