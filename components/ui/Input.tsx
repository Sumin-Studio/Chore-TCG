import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-black text-black uppercase mb-1 tracking-tight bg-white inline-block px-1 border-2 border-black transform translate-y-2 translate-x-2 z-10 relative w-max">
          {label}
        </label>
      )}
      <input
        className="w-full bg-white border-2 border-black p-4 text-black font-mono font-bold focus:bg-acid-yellow focus:outline-none focus:shadow-hard transition-all placeholder:text-slate-400"
        {...props}
      />
    </div>
  );
};

export default Input;