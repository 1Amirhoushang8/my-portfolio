import { Box, Typography } from "@mui/material";
import "../../global-style/global-atyle.scss";
import "./top-paragraph.scss";
import FloatingCircle from "../particles/circle.tsx"


export default function TopParagraph() {
    return (
        <Box
            sx={{
                width: '60%',
                height: '35rem',
                marginLeft: '40%',
                position: 'relative',

                p: 4,
                display: 'flex',
                alignItems: 'center',


                overflow: 'hidden',
            }}
        >

            <FloatingCircle size={220} x="10%" y="20%" duration={18} />
            <FloatingCircle size={160} x="60%" y="65%" duration={26} />
            <FloatingCircle size={120} x="40%" y="10%" duration={22} />

            <Box
                sx={{
                    position: "relative",
                    overflow: "hidden",
                }}
            >



            </Box>


            <Typography
                variant="body1"
                component="p"
                sx={{
                    position: 'relative',
                    zIndex: 1,

                    color: 'var(--dark-subtext)',
                    fontSize: '1.05rem',
                    lineHeight: 1.9,
                    maxWidth: '90%',

                    // subtle glow
                    textShadow: `
            0 0 6px rgba(15, 42, 28, 0.25),
            0 0 14px rgba(15, 42, 28, 0.15)
          `,
                }}
            >
                I move through the world with awareness rather than noise.
                I observe, I feel, and I think — often more than I speak.

                <br /><br />

                I’m drawn to depth: in conversations, in emotions, in moments that don’t ask to be rushed.
                I don’t collect people; I connect with them.
                And when I do, it’s with intention, loyalty, and care.

                <br /><br />

                My inner world is shaped by music, writing, and long stretches of reflection.
                Silence doesn’t scare me — it sharpens me.
                I question meaning, not to escape reality, but to understand it more honestly.

                <br /><br />

                I don’t believe in becoming louder to be seen.
                I believe in becoming clearer.

                <br /><br />

                This space is not about what I do —
                it’s about who I am when no one is watching.
            </Typography>
        </Box>
    );
}
