import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Slider as MuiSlider } from "@mui/material";
import { useCallback } from "react";

export interface SliderProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}

export default function Slider({ id, label, value, onChange }: SliderProps) {
  const sliderId = `${id}-slider`;

  const handleChange = useCallback(
    (_event: any, value: number, _thumbIndex: number) => {
      onChange(value);
    },
    []
  );

  return (
    <Box>
      <Typography id={sliderId} gutterBottom align="center">
        {label}
      </Typography>
      <MuiSlider
        aria-labelledby={sliderId}
        value={value}
        onChange={handleChange}
      />
    </Box>
  );
}
