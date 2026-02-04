import TextField from "@mui/material/TextField";
import { useCallback, type ChangeEvent } from "react";
import { SensoryAspectTypes } from "../enums/SensoryAspectTypes";
import {
  useSensoryModel,
  useSensoryModelDispatch,
} from "../providers/SensoryModelProvider";

export default function TextureAspect() {
  const sensoryModel = useSensoryModel();
  const sensoryModelDispatch = useSensoryModelDispatch();

  const handleTextChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      sensoryModelDispatch({
        type: SensoryAspectTypes.Texture,
        value: event.target.value,
      });
    },
    []
  );

  return (
    <TextField
      label="Texture"
      multiline
      minRows={4}
      placeholder="Describe what you are feeling..."
      variant="filled"
      value={sensoryModel.texture.description}
      onChange={handleTextChange}
    />
  );
}
