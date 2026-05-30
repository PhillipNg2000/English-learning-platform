type ButtonProps = {
  text: string;

  disabled?: boolean;
};

const Button = ({
  text,
  disabled,
}: ButtonProps) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
    >
      {text}
    </button>
  );
};

export default Button;