import { Box, Typography } from "@mui/material";
import "../../global-style/global-atyle.scss";

export default function AboutMe() {
    const sections = [
        {
            title: "Personality & Approach",
            content:
                "I’m introspective, calm, and thoughtful. I focus on understanding, reflecting, and connecting with ideas and people meaningfully. Creativity, music, and writing shape my approach to challenges. I value clarity, patience, and intentional growth.",
            color: "#00ff6a", // neon green
            gradient: "linear-gradient(135deg, #00ff6a33, #00ffd655)",
        },
        {
            title: "Programming Journey",
            content:
                "I started learning programming driven by curiosity and self-motivation. My focus is on frontend development with React, TypeScript, HTML, CSS, and UI/UX design. My approach combines problem-solving, creativity, and hands-on iterative learning.",
            color: "#00ffd6", // cyan neon
            gradient: "linear-gradient(135deg, #00ffd633, #00ffff55)",
        },
        {
            title: "Key Skills",
            content:
                "Frontend Development (React, TypeScript, HTML, CSS), UI/UX Design, Programming Logic, Music & Creativity, Backend & APIs, Database Management.",
            color: "#ff4d94", // pink neon
            gradient: "linear-gradient(135deg, #ff4d9433, #ff70b255)",
        },
    ];

    const projects = [
        {
            title: "Portfolio Website",
            description:
                "Responsive, interactive portfolio showcasing my skills, projects, and personal journey using React, TypeScript, and Material UI.",
            color: "#6a5cff", // violet neon
            gradient: "linear-gradient(145deg, #6a5cff33, #a18bff55)",
        },
        {
            title: "Web Panel Project",
            description:
                "Dynamic web panel built with C#.NET, MySQL, and modern frontend techniques for managing real applications.",
            color: "#ff8c42", // warm neon orange
            gradient: "linear-gradient(145deg, #ff8c4233, #ffb47055)",
        },
        {
            title: "Creative Mini Projects",
            description:
                "Small creative web experiments combining frontend, animations, and design thinking for an aesthetic user experience.",
            color: "#00ffd6", // cyan neon
            gradient: "linear-gradient(145deg, #00ffd633, #00ffff55)",
        },
    ];

    return (
        <Box
            id="aboutme"
            sx={{
                width: "60%",
                marginLeft: "40%",
                py: 12,
                px: { xs: 2, md: 6 },
                display: "flex",
                flexDirection: "column",
                gap: 8,
                color: "var(--color-text)",
                position: "relative",
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    textAlign: "center",
                    fontSize: { xs: "1.8rem", md: "2.5rem" },
                    mb: 4,
                    letterSpacing: "1px",
                    textShadow: "0 0 12px rgba(0,255,150,0.5)",
                }}
            >
                About Me
            </Typography>

            {sections.map((section, i) => (
                <Box
                    key={i}
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "28px",
                        p: 6,
                        backdropFilter: "blur(18px)",
                        background: section.gradient,
                        boxShadow: `0 0 30px ${section.color}44`,
                        transition: "all 0.4s ease-in-out",
                        "&:hover": {
                            transform: "scale(1.02) translateY(-4px)",
                            boxShadow: `0 0 50px ${section.color}88`,
                        },
                    }}
                >
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            color: section.color,
                            mb: 2,
                            textShadow: `0 0 8px ${section.color}88`,
                        }}
                    >
                        {section.title}
                    </Typography>
                    <Typography sx={{ lineHeight: 1.8, color: "var(--color-subtext)" }}>
                        {section.content}
                    </Typography>

                    <Box
                        sx={{
                            position: "absolute",
                            width: "220px",
                            height: "220px",
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${section.color}33, transparent 70%)`,
                            top: "-60px",
                            right: "-60px",
                            pointerEvents: "none",
                        }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            width: "180px",
                            height: "180px",
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${section.color}22, transparent 70%)`,
                            bottom: "-50px",
                            left: "-50px",
                            pointerEvents: "none",
                        }}
                    />
                </Box>
            ))}

            <Typography
                variant="h3"
                sx={{
                    textAlign: "center",
                    fontSize: { xs: "1.5rem", md: "2rem" },
                    letterSpacing: "1px",
                    mb: 4,
                    textShadow: "0 0 10px rgba(0,255,150,0.35)",
                }}
            >
                Projects
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                    gap: 6,
                }}
            >
                {projects.map((project, i) => (
                    <Box
                        key={i}
                        sx={{
                            position: "relative",
                            borderRadius: "24px",
                            p: 5,
                            backdropFilter: "blur(16px)",
                            background: project.gradient,
                            boxShadow: `0 0 30px ${project.color}44`,
                            transition: "all 0.4s ease-in-out",
                            cursor: "pointer",
                            "&:hover": {
                                transform: "scale(1.03) translateY(-5px)",
                                boxShadow: `0 0 60px ${project.color}88`,
                            },
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                color: project.color,
                                mb: 2,
                                fontWeight: 700,
                                textShadow: `0 0 8px ${project.color}88`,
                            }}
                        >
                            {project.title}
                        </Typography>
                        <Typography sx={{ lineHeight: 1.7, color: "var(--color-subtext)" }}>
                            {project.description}
                        </Typography>

                        <Box
                            sx={{
                                position: "absolute",
                                width: "150px",
                                height: "150px",
                                borderRadius: "50%",
                                background: `radial-gradient(circle, ${project.color}33, transparent 70%)`,
                                bottom: "-50px",
                                left: "-50px",
                                pointerEvents: "none",
                            }}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
