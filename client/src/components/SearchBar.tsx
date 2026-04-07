interface SearchBarProps {
  city: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({
  city,
  loading,
  onChange,
  onSearch,
}: SearchBarProps) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
      <input
        type="text"
        placeholder="Inserisci una città..."
        value={city}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        style={{
          flex: 1,
          padding: "8px 12px",
          fontSize: 16,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={onSearch}
        disabled={loading}
        style={{
          padding: "8px 16px",
          fontSize: 16,
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        {loading ? "..." : "Cerca"}
      </button>
    </div>
  );
}
