import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TelegramIcon from '@mui/icons-material/Telegram';
import { FaDiscord} from 'react-icons/fa';
import "../../global-style/global-atyle.scss";

const socials = [
    {
        name: "GitHub",
        icon: <GitHubIcon />,
        link: "https://github.com/yourusername",
        color: "#6e5494", // purple-ish
    },
    {
        name: "LinkedIn",
        icon: <LinkedInIcon />,
        link: "https://www.linkedin.com/in/amir-housh2483/",
        color: "#0a66c2", // blue
    },
    {
        name: "Telegram",
        icon: <TelegramIcon />,
        link: "https://t.me/yourusername",
        color: "#0088cc", // light blue
    },
    {
        name: "Discord",
        icon: <FaDiscord />,
        link: "https://github.com/1Amirhoushang8?tab=repositories",
        color: "#5865f2", // neon blue
    },
];

export default function Socials() {
    return (
        <Box
            id="socials"
            sx={{
                width: "60%",
                marginLeft: "40%",
                py: 12,
                px: { xs: 2, md: 6 },
                display: "flex",
                flexDirection: "column",
                gap: 6,
                alignItems: "center",
                color: "var(--color-text)",
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    textAlign: "center",
                    fontSize: { xs: "1.8rem", md: "2.5rem" },
                    mb: 4,
                    letterSpacing: "1px",
                    textShadow: "0 0 12px rgba(0,255,150,0.4)",
                }}
            >
                Connect with Me
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 4,
                    justifyContent: "center",
                }}
            >
                {socials.map((social, i) => (
                    <Tooltip key={i} title={social.name} arrow>
                        <IconButton
                            component="a"
                            href={social.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                width: 70,
                                height: 70,
                                borderRadius: "16px",
                                backgroundColor: "rgba(0,0,0,0.6)",
                                color: social.color,
                                fontSize: "2rem",
                                boxShadow: `0 0 15px ${social.color}33`,
                                transition: "all 0.4s ease-in-out",
                                "&:hover": {
                                    transform: "scale(1.2)",
                                    boxShadow: `0 0 40px ${social.color}88`,
                                    backgroundColor: "rgba(0,0,0,0.8)",
                                },
                            }}
                        >
                            {social.icon}
                        </IconButton>
                    </Tooltip>
                ))}
            </Box>
        </Box>
    );
}
