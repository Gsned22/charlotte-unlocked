type SearchBarProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({
  label,
  placeholder,
  value,
  onChange,
}: SearchBarProps) {
  return (
    <div>
      <label>
        {label}{" "}
        <input
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}
