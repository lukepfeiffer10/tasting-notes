import TextField from "@mui/material/TextField";

export default function SmellStep() {
  return (
    <TextField
      label="Scent"
      multiline
      minRows={4}
      placeholder="Describe what you are smelling..."
      variant="filled"
    />
  );
}
