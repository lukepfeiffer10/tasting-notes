import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { useCallback, useState } from "react";
import Fab from "@mui/material/Fab";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import "./App.css";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import { Step } from "./step";
import SmellStep from "./steps/SmellStep";

const firstStep = new Step(
  null,
  null,
  (
    <TextField
      label="Description"
      multiline
      minRows={4}
      placeholder="Describe what you are seeing..."
      variant="filled"
    />
  ),
  "What am I seeing?"
);
firstStep.next = new Step(
  firstStep,
  null,
  <SmellStep />,
  "What am I smelling?"
);

export default function App() {
  const [title, setTitle] = useState(firstStep.title);
  const [category, setCategory] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<Step>(firstStep);

  const handleCategoryChange = useCallback(
    (_event: React.MouseEvent<HTMLElement, MouseEvent>, value: string) =>
      setCategory(value),
    [setCategory]
  );

  const handleNextStepClick = useCallback(() => {
    if (currentStep.next !== null) {
      setCurrentStep(currentStep.next);
      setTitle(currentStep.next.title);
    }
  }, [currentStep]);

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, textAlign: "center" }}
            >
              {title}
            </Typography>
            <Button color="inherit">Login</Button>
          </Toolbar>
        </AppBar>
      </Box>
      <Container id="content">
        <Stack spacing={2}>
          <ToggleButtonGroup
            value={category}
            exclusive
            aria-label="Tasting item category"
            onChange={handleCategoryChange}
            color="primary"
            id="tasting-category-selection"
          >
            <ToggleButton value="food">Food</ToggleButton>
            <ToggleButton value="beverage">Beverage</ToggleButton>
          </ToggleButtonGroup>
          <TextField label="Name" variant="filled" />
          {currentStep.component}
        </Stack>
      </Container>
      <Fab
        id="next-step"
        color="primary"
        aria-label="next"
        onClick={handleNextStepClick}
        disabled={currentStep.next === null}
      >
        <ArrowForwardIcon />
      </Fab>
    </>
  );
}
