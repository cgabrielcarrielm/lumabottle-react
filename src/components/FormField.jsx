export default function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  rows,
  onChange
}) {
  const fieldProps = {
    id: name,
    name,
    value,
    onChange
  };

  return (
    <label htmlFor={name}>
      {label}
      {type === "textarea" ? (
        <textarea {...fieldProps} rows={rows} />
      ) : (
        <input {...fieldProps} type={type} />
      )}
      <small>{error}</small>
    </label>
  );
}
