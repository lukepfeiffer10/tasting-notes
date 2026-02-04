import Fab from "@mui/material/Fab";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import { createFileRoute, Link } from "@tanstack/react-router";

import "./index.css";

export const Route = createFileRoute("/")({
  component: Home,
});

export default function Home() {
  return (
    <>
      <TextField placeholder="Search tasting notes..." />
      <Link to="notes/new">
        <Fab id="add-note" color="primary" aria-label="new-note">
          <AddIcon />
        </Fab>
      </Link>
    </>
  );
}
