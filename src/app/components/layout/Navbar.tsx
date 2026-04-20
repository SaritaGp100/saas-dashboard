"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Features", path: "/features" },
  { label: "Pricing", path: "/pricing" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#111" }}>
        <Toolbar>

          {/* Logo */}
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            SaaS Dashboard
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {navItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    sx={{
                      color: isActive ? "#00e5ff" : "#fff",
                      textTransform: "none",
                      borderBottom: isActive
                        ? "2px solid #00e5ff"
                        : "2px solid transparent",
                      borderRadius: 0,
                      transition: "0.3s"
                    }}
                  >
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            edge="end"
            sx={{ display: { xs: "block", md: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>

        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, pt: 2 }}>

          <List>
            {navItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <ListItem key={item.path} disablePadding>
                  <Link
                    href={item.path}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      width: "100%"
                    }}
                    onClick={() => setOpen(false)}
                  >
                    <ListItemButton
                      sx={{
                        backgroundColor: isActive
                          ? "rgba(0,229,255,0.1)"
                          : "transparent",
                        color: isActive ? "#00e5ff" : "inherit",
                        borderLeft: isActive
                          ? "3px solid #00e5ff"
                          : "3px solid transparent"
                      }}
                    >
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  </Link>
                </ListItem>
              );
            })}
          </List>

        </Box>
      </Drawer>
    </>
  );
}