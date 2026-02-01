import "./router.scss";
import "../../global-style/global-atyle.scss";
import type { SectionLink } from "../../models/sectionLinks/SectionLinks.ts";
import { List, Box, Typography, ListItemText, ListItemButton, Button } from "@mui/material";
import { useState, useEffect } from "react";

export default function RouterPage() {
    const sections: SectionLink[] = [
        { label: "Skills", targetId: "skills" },
        { label: "About Me", targetId: "aboutme" },
        { label: "Socials", targetId: "socials" },
    ];

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (!element) return;

        const yOffset = -50;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
    };

    const [theme, setTheme] = useState<"dark" | "light">("dark");

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <Box
            sx={{
                width: "30%",
                height: "25rem",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                alignItems: "center",
                justifyContent: "space-around",
                position: "fixed",
                top: 70,
                left: 20,
            }}
        >
            <Typography
                variant="h3"
                gutterBottom
                sx={{ color: "var(--dark-text)" }}
            >
                This is a portfolio
            </Typography>

            <Typography
                variant="body1"
                component="p"
                gutterBottom
                sx={{ color: "var(--dark-subtext)", textAlign: "center" }}
            >
                This list will guide you to the page you want
            </Typography>

            <List sx={{ width: "100%" }}>
                {sections.map(section => (
                    <ListItemButton
                        key={section.targetId}
                        onClick={() => scrollToSection(section.targetId)}
                        sx={{
                            gap: 1.5,
                            color: "var(--dark-subtext)",
                            transition: "var(--transition-text)",
                            "&:hover": {
                                color: "var(--dark-text)",
                            },
                        }}
                    >
                        <Box
                            sx={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                backgroundColor: "currentColor",
                                flexShrink: 0,
                            }}
                        />
                        <ListItemText primary={section.label} />
                    </ListItemButton>
                ))}
            </List>

            <Button
                onClick={toggleTheme}
                sx={{
                    mt: 2,
                    px: 4,
                    py: 1.5,
                    borderRadius: "50px",
                    color: "var(--color-text)",
                    fontWeight: 600,
                    textTransform: "none",
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    background: "rgba(15,42,28,0.5)",
                    backdropFilter: "blur(10px)",
                    border: "2px solid var(--color-accent)",
                    boxShadow: "0 0 10px var(--color-accent), 0 0 20px var(--color-glow)",
                    cursor: "pointer",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                        background: "rgba(15,42,28,0.7)",
                        borderColor: "var(--color-primary)",
                        boxShadow: "0 0 15px var(--color-primary), 0 0 25px var(--color-glow)",
                        transform: "scale(1.05)",
                    },
                }}
            >
                Switch to {theme === "dark" ? "Light" : "Dark"} Mode
            </Button>
        </Box>
    );
}
