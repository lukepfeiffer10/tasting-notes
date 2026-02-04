import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { SensoryAspectModel } from "../../models/SensoryAspectModel";
import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import SightAspect from "../../aspects/SightAspect";
import SmellAspect from "../../aspects/SmellAspect";
import TasteAspect from "../../aspects/TasteAspect";
import TextureAspect from "../../aspects/TextureAspect";
import {
  SensoryAspectTypes,
  type SensoryAspectEnum,
} from "../../enums/SensoryAspectTypes";
import {
  useSensoryModel,
  useSensoryModelDispatch,
} from "../../providers/SensoryModelProvider";
import {
  SensoryCategoryTypes,
  type SensoryCategoryEnum,
} from "../../enums/SensoryCategoryTypes";

import "./noteStyles.css";

const sightAspect = new SensoryAspectModel(
  <SightAspect />,
  "What am I seeing?",
  SensoryAspectTypes.Sight,
);

const smellAspect = new SensoryAspectModel(
  <SmellAspect />,
  "What am I smelling?",
  SensoryAspectTypes.Smell,
);

const tasteAspect = new SensoryAspectModel(
  <TasteAspect />,
  "What am I tasting?",
  SensoryAspectTypes.Taste,
);

const textureAspect = new SensoryAspectModel(
  <TextureAspect />,
  "What am I feeling?",
  SensoryAspectTypes.Texture,
);

const aspects = new Map<SensoryAspectEnum, SensoryAspectModel>([
  [SensoryAspectTypes.Sight, sightAspect],
  [SensoryAspectTypes.Smell, smellAspect],
  [SensoryAspectTypes.Taste, tasteAspect],
  [SensoryAspectTypes.Texture, textureAspect],
]);

export interface TastingNotesProps {
  setTitle: (title: string) => void;
}

export default function TastingNotes({ setTitle }: TastingNotesProps) {
  const [aspect, setAspect] = useState<SensoryAspectModel>(
    aspects.get(SensoryAspectTypes.Sight)!,
  );

  const sensoryModel = useSensoryModel();
  const sensoryModelDispatch = useSensoryModelDispatch();

  const handleCategoryChange = useCallback(
    (
      _event: React.MouseEvent<HTMLElement, MouseEvent>,
      value: SensoryCategoryEnum,
    ) => sensoryModelDispatch({ type: "category", value: value }),
    [],
  );

  const handleAspectTabChange = useCallback(
    (_event: any, value: SensoryAspectEnum) => {
      if (!aspects.has(value)) {
        throw new Error(`The sensory aspect: ${value}, is not a valid option.`);
      }
      const newAspect = aspects.get(value)!;
      setAspect(newAspect);
      setTitle(newAspect.title);
    },
    [],
  );

  const handleNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      sensoryModelDispatch({ type: "name", value: event.target.value });
    },
    [],
  );

  useEffect(() => setTitle(aspect.title), []);

  return (
    <>
      <Tabs
        value={aspect.type}
        onChange={handleAspectTabChange}
        indicatorColor="primary"
        textColor="inherit"
        variant="fullWidth"
        aria-label="tabs for the different sensory aspects"
      >
        <Tab label="Sight" value={SensoryAspectTypes.Sight} />
        <Tab label="Smell" value={SensoryAspectTypes.Smell} />
        <Tab label="Taste" value={SensoryAspectTypes.Taste} />
        <Tab label="Texture" value={SensoryAspectTypes.Texture} />
      </Tabs>
      <Container id="aspect-container">
        <Stack spacing={2}>
          <ToggleButtonGroup
            value={sensoryModel.category}
            exclusive
            aria-label="Tasting item category"
            onChange={handleCategoryChange}
            color="primary"
            id="tasting-category-selection"
          >
            <ToggleButton value={SensoryCategoryTypes.Food}>Food</ToggleButton>
            <ToggleButton value={SensoryCategoryTypes.Beverage}>
              Beverage
            </ToggleButton>
          </ToggleButtonGroup>
          <TextField
            label="Name"
            variant="filled"
            value={sensoryModel.name}
            onChange={handleNameChange}
          />
          {aspect.component}
        </Stack>
      </Container>
    </>
  );
}
