import TextField from "@mui/material/TextField";
import { useCallback, type ChangeEvent } from "react";
import { SensoryAspectTypes } from "../enums/SensoryAspectTypes";
import {
  useSensoryModel,
  useSensoryModelDispatch,
} from "../providers/SensoryModelProvider";

export default function SmellAspect() {
  const sensoryModel = useSensoryModel();
  const sensoryModelDispatch = useSensoryModelDispatch();

  const handleTextChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      sensoryModelDispatch({
        type: SensoryAspectTypes.Smell,
        value: event.target.value,
      });
    },
    []
  );

  return (
    <TextField
      label="Scent"
      multiline
      minRows={4}
      placeholder="Describe what you are smelling..."
      variant="filled"
      value={sensoryModel.smell.description}
      onChange={handleTextChange}
    />
  );
}
