const Input = ({ label, type = "text", placeholder, value, onChange,...props }) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-[#20231f]">
          {label}
        </label>
      )}

      <input
        {...props}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="h-11 w-full rounded-lg border border-[#e2e6df] bg-white px-4 text-sm outline-none transition focus:border-[#526b55] focus:ring-2 focus:ring-[#526b55]/10"
      />
    </div>
  );
};

export default Input;