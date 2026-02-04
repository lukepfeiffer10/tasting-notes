import Stack from "@mui/material/Stack";
import Slider from "../components/Slider";
import {
  useSensoryModel,
  useSensoryModelDispatch,
} from "../providers/SensoryModelProvider";
import { useCallback } from "react";
import { SensoryAspectTypes } from "../enums/SensoryAspectTypes";
import type { TasteModel } from "../models/TasteModel";

export default function TasteAspect() {
  const sensoryModel = useSensoryModel();
  const sensoryModelDispatch = useSensoryModelDispatch();
  const tasteModel = sensoryModel.taste;

  const dispatchTasteChange = (newTasteModel: Partial<TasteModel>) => {
    sensoryModelDispatch({
      type: SensoryAspectTypes.Taste,
      value: newTasteModel,
    });
  };

  const handleSweetChange = useCallback(
    (value: number) => dispatchTasteChange({ sweet: value }),
    []
  );
  const handleSourChange = useCallback(
    (value: number) => dispatchTasteChange({ sour: value }),
    []
  );
  const handleSaltChange = useCallback(
    (value: number) => dispatchTasteChange({ salt: value }),
    []
  );
  const handleBitterChange = useCallback(
    (value: number) => dispatchTasteChange({ bitter: value }),
    []
  );
  const handleUmamiChange = useCallback(
    (value: number) => dispatchTasteChange({ umami: value }),
    []
  );

  return (
    <Stack spacing={2}>
      <Slider
        id="sweet"
        label="Sweet"
        value={tasteModel.sweet}
        onChange={handleSweetChange}
      />
      <Slider
        id="sour"
        label="Sour"
        value={tasteModel.sour}
        onChange={handleSourChange}
      />
      <Slider
        id="salt"
        label="Salt"
        value={tasteModel.salt}
        onChange={handleSaltChange}
      />
      <Slider
        id="bitter"
        label="Bitter"
        value={tasteModel.bitter}
        onChange={handleBitterChange}
      />
      <Slider
        id="umami"
        label="Umami"
        value={tasteModel.umami}
        onChange={handleUmamiChange}
      />
    </Stack>
  );
}
