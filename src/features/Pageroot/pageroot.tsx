import {Box} from "@mui/material";
import "../../global-style/global-atyle.scss"
import RouterPage from "../../components/router/router.tsx";
import TopParagraph from "../../components/top-paragraph/Top-Paragraph.tsx";
import  SkillsSection from "../../components/skills/Skills.tsx"
import AboutMe from "../../components/aboutme/Aboutme.tsx";
import Socials from "../../components/socialsection/Socialsection.tsx";


export default function PageRoot() {

    return (
        <Box
            sx={{
                background: 'var(--bg-linear)',
                width: '100%',
                height: 'auto',
            }}
        >

            <RouterPage/>

            <TopParagraph/>

            <SkillsSection/>

            <AboutMe/>

            <Socials/>

        </Box>
    )
}