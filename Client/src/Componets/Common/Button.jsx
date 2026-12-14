const Button = ({ children, type = "button", onClick, className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`min-h-11 rounded-lg bg-[#526b55] px-5 text-sm font-semibold text-white transition hover:bg-[#405743] ${className}`}
    >
      {children}
    </button>
  );
};

export default Button ;