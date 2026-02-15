import type {inputsprox} from "../interfaces/inputsprox"

const Inputs: React.FC<inputsprox> = ({
  label,
  value,
  onChange
}) => {

  return (
    <div className="p-2 bg-white rounded-xl shadow-lg border border-gray-100">
      <label className="block text-md font-bold text-gray-700 p-1">
        {label}
      </label>

      <input 
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="L.00.00"
        className="p-2 text-md rounded-lg font-extrabold text-center  border-black border"
      />
    </div>
  );
};

export default Inputs;
