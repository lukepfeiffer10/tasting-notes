import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import "./App.css";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { AppTitleProvider, useAppTitle } from "../providers/AppTitleProvider";

export const Route = createRootRoute({
  component: App,
  notFoundComponent: () => {
    return (
      <div>
        <p>This is the notFoundComponent configured on root route</p>
        <Link to="/">Start Over</Link>
      </div>
    );
  },
});

export default function App() {
  return (
    <AppTitleProvider>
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
            <AppTitle />
            <Button color="inherit">Login</Button>
          </Toolbar>
        </AppBar>
      </Box>
      <div id="content">
        <Outlet />
      </div>
      <TanStackRouterDevtools initialIsOpen={false} />
    </AppTitleProvider>
  );
}

function AppTitle() {
  const title = useAppTitle();

  return (
    <Typography
      variant="h6"
      component="div"
      sx={{ flexGrow: 1, textAlign: "center" }}
    >
      {title}
    </Typography>
  );
}
