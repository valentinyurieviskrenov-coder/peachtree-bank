type State = "sent" | "received" | "payed";

type Props = {
  value: State;
  onChange: (newState: State) => void;
};

export const StateDropdown = ({ value, onChange }: Props) => {
  const stateOptions: { label: string; value: State }[] = [
    { label: "Sent", value: "sent" },
    { label: "Received", value: "received" },
    { label: "Payed", value: "payed" },
  ];

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as State)}
      style={{
        padding: "8px 12px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        fontWeight: "bold",
        backgroundColor: "white", 
      }}
    >
      {stateOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
