import { Box, Typography } from "@mui/material";
import "../../global-style/global-atyle.scss";
import "./skills.scss";

const skills = [
    {
        title: "Frontend Development",
        description:
            "I create responsive and interactive web interfaces using React, TypeScript, and modern CSS frameworks. My goal is to combine functionality with visual elegance.",
        color: "#00ff6a",
    },
    {
        title: "UI/UX Design",
        description:
            "I focus on intuitive layouts, smooth user interactions, and visually appealing designs that communicate clearly while feeling cinematic.",
        color: "#ff8c42",
    },
    {
        title: "Programming Logic",
        description:
            "I have strong problem-solving skills and algorithmic thinking, helping me create efficient, scalable, and maintainable code.",
        color: "#6a5cff",
    },
    {
        title: "Music & Creativity",
        description:
            "I bring creativity from my musical background into my work, giving projects a unique and thoughtful aesthetic.",
        color: "#ff4d94",
    },
    {
        title: "Backend & APIs",
        description:
            "I build RESTful APIs and manage server-side logic using Node.js and C#, ensuring reliable and secure data flow.",
        color: "#4dffff",
    },
    {
        title: "Database Management",
        description:
            "I design and manage relational databases (MySQL) and ensure efficient data storage, retrieval, and integrity.",
        color: "#ffcc00",
    },
];

export default function SkillsSection() {
    return (
        <Box
            id="skills"
            sx={{
                width: "60%",
                py: 8,
                px: { xs: 2, md: 6 },
                display: "flex",
                flexDirection: "column",
                gap: 6,
                color: "var(--color-text)",
                marginLeft: "40%",
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    textAlign: "center",
                    fontSize: { xs: "1.8rem", md: "2.5rem" },
                }}
            >
                My Skills
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
                    gap: 4,
                }}
            >
                {skills.map((skill, index) => (
                    <Box
                        key={index}
                        sx={{
                            height: "300px",
                            bgcolor: "var(--card-bg)",
                            borderRadius: "28px",
                            p: 4,
                            backdropFilter: "blur(14px)",
                            boxShadow: `0 0 25px ${skill.color}33, inset 0 0 10px ${skill.color}22`,
                            transition: "transform var(--transition), box-shadow var(--transition)",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            backgroundImage: `linear-gradient(145deg, ${skill.color}11, ${skill.color}05)`,
                            "&:hover": {
                                transform: "translateY(-8px) rotate(-1deg)",
                                boxShadow: `0 0 35px ${skill.color}55, inset 0 0 15px ${skill.color}33`,
                            },
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontSize: "1.2rem",
                                mb: 1,
                                color: skill.color,
                                textShadow: `0 0 6px ${skill.color}77`,
                            }}
                        >
                            {skill.title}
                        </Typography>
                        <Typography
                            sx={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--color-subtext)" }}
                        >
                            {skill.description}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
