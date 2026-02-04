import TextField from "@mui/material/TextField";
import { useCallback, type ChangeEvent } from "react";
import {
  useSensoryModel,
  useSensoryModelDispatch,
} from "../providers/SensoryModelProvider";
import { SensoryAspectTypes } from "../enums/SensoryAspectTypes";

export default function SightAspect() {
  const sensoryModelContext = useSensoryModel();
  const sensoryModelDispatchContext = useSensoryModelDispatch();

  const handleTextChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      sensoryModelDispatchContext({
        type: SensoryAspectTypes.Sight,
        value: event.target.value,
      });
    },
    []
  );

  return (
    <TextField
      label="Sight"
      multiline
      minRows={4}
      placeholder="Describe what you are seeing..."
      variant="filled"
      value={sensoryModelContext.sight.description}
      onChange={handleTextChange}
    />
  );
}
