export interface Project {
    title: string;
    imgSrc: string;
    clients: string[];
    clientLinks: string[];
    date: string;
    arts: boolean;
    tech: boolean;
    edu: boolean;
    technologies: string[];
    responsibilities: string[];
    hashtags: string[];
    link: string;
    desc_short: string;
    desc_long?: string[];
    internalSlug?: string;
    showExternalNav?: boolean;
    exclude?: boolean;
}

export interface ImageSet {
    images: {
        URL: string;
        alt: string;
        feature?: boolean;
    }[];
    showArrows: boolean;
    squares: boolean;
}

// export type Category = "ARTS" | "DATA/TECH" | "EDUCATION";

export const projects: Project[] = [
    {
        title: "The Lollapalooza Arts Education Fund",
        imgSrc: "/images/covers/lolla_cover.png",
        clients: ["Ingenuity", "Lollapalooza"],
        clientLinks: ["https://www.ingenuity-inc.org/", "https://www.lollapalooza.com/"],
        date: "August 2025",
        arts: true,
        tech: true,
        edu: true,
        technologies: ["d3", "Svelte", "R", "GIS", "Figma", "HTML/CSS/Typescript", "Github Pages", "Google Analytics"],
        hashtags: ["#dataviz", "#dataanalysis", "#scrollytelling", "#interactive", "#animations", "#webdev", "#projectmanagement", "#visualdesign", "#maps"],
        link: "https://ingenuity-chicago.github.io/laef_impact/",
        desc_short: "A long-form, interactive and animated scrollytelling piece visualizing the impact of Lollapalooza's $2.2 million investment in arts education in Chicago Public Schools.",
        desc_long: [
            `<b><i>What is possible when every students has access to high-quality arts education?</i></b>`,
            "Lollapalooza, one of the largest music festivals in the US, believes that every student deserves access to the arts. In 2021, they partnered with Ingenuity, the leading arts education data authority in Chicago, to invest $2.2 million in arts education in Chicago Public Schools (CPS).",
            "Ingenuity wanted to do a long-form, data-driven <a href='https://ingenuity-chicago.github.io/laef_impact/' target='_blank' rel='noopener noreferrer'>scrollytelling piece</a> to visualize the impact of this investment. As the only data visualization specialist at the company, I was given full ownership of this project. I explored & analyzed the data, sculpted the narrative arc, designed the visualizations, and developed the web app. Having more context about the partnership, the client took the lead on writing the copy-text."
        ],
        responsibilities: ["Story design", "UI/UX design", "data analysis", "data visualization design & development", "web development"],
        internalSlug: "project-lollapalooza#top",
        showExternalNav: true
    },
    {
        title: "The Arts Advantage in Chicago Public Schools",
        imgSrc: "/images/covers/caseforarts_cover.png",
        clients: ["Ingenuity"],
        clientLinks: ["https://www.ingenuity-inc.org/"],
        date: "August 2026",
        arts: true,
        tech: true,
        edu: true,
        technologies: ["R", "Figma"],
        hashtags: ["#dataviz", "informationdesign", "#dataanalysis", "#visualdesign"],
        link: "https://www.ingenuity-inc.org/data-research/data-snapshots/the-arts-advantage-in-chicago-public-schools/",
        desc_short: "A study of the impact of arts education on the academic achievement outcomes of students in Chicago Public Schools, told through a series of infographics.",
        desc_long: [
            `<b><i>How does access to arts education affect student engagement and academic outcomes?</i></b>`,
            "A study showing the relationship between arts education and academic outcomes of students in Chicago Public Schools through a  <a href='https://www.ingenuity-inc.org/data-research/data-snapshots/the-arts-advantage-in-chicago-public-schools/' target='_blank' rel='noopener noreferrer'>series of infographics published digitally and in print</a>. This study was commissioned by Ingenuity to advocate for arts-supportive policy and fundraising.", 
            "Ingenuity is a nonprofit organization based in Chicago, dedicated to ensuring all students in Chicago Public Schools (CPS) have access to high-quality arts education. Ingenuity is the leading arts education data authority in Chicago, collecting and analyzing CPS school-level data to influence sector-wide decision-making, support arts-supportive policies, and improve resource distribution.",
        ],
        responsibilities: ["Story design", "visual design", "data analysis", "data visualization design & development"],
        internalSlug: "project-case-for-arts",
        showExternalNav: true
    },
    {
        title: "The Dark Divide",
        imgSrc: "/images/covers/darkdivide_cover.png",
        clients: ["Gauteng City-Region Observatory"],
        clientLinks: ["https://www.gcro.ac.za/"],
        date: "October 2023",
        arts: false,
        tech: true,
        edu: false,
        technologies: ["QGIS", "Google Earth Engine", "R", "python", "d3", "Svelte"],
        hashtags: ["#dataviz", "#dataanalysis", "#maps", "#research", "#investigation", "#projectmanagement"],
        link: "https://mindalynworld.github.io/portfolio/projects/south-africa-energy",
        desc_short: "Investigative research using nighttime lights to study disparities in energy access amidst the energy crisis in South Africa.",
        responsibilities: ["Research design", "data wrangling & analysis", "data visualization design & development", "web development", "writing"]
    },
    {
        title: "Gender, Commuting, and Belonging",
        imgSrc: "/images/covers/mom_cover.png",
        clients: ["Gauteng City-Region Observatory"],
        clientLinks: ["https://www.gcro.ac.za/"],
        date: "August 2023",
        arts: false,
        tech: true,
        edu: false,
        technologies: ["QGIS", "R"],
        hashtags: ["#dataviz", "#maps", "#investigation", "datawrangling", "#dataanalysis"],
        link: "https://gcro.ac.za/outputs/map-of-the-month/detail/extended-urbanisation-gcr-gender-commuting-migration-and-belonging/",
        desc_short: "Report on gender disparities in commuting patterns in South Africa. Responsible for map visualizations in “Male-female Journeys to work” section.",
        responsibilities: ["Data wrangling & analysis", "data visualization design & development"]
    },
    {
        title: "My Year in Data 2025",
        imgSrc: "/images/covers/personal_data_cover.png",
        clients: ["Independent"],
        clientLinks: [],
        date: "March 2026",
        arts: true,
        tech: true,
        edu: false,
        technologies: ["d3", "R", "Figma", "Google Sheets"],
        hashtags: ["dataviz", "design", "storytelling", "personalproject"],
        link: "https://www.instagram.com/p/DWHthMBkuuh/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        desc_short: "What could I learn from exploring data about my own life? In 2025, I started collecting data about my daily habits (exercise, sleep, emotions, etc.) to see if I could find any interesting patterns.",
        desc_long: [
            "In 2025, I started collecting data about my daily habits (exercise, sleep, emotions, etc.). As a data visualization developer, I was curious... <b><i>what could I learn from looking at data about my own life?</i></b> I've had pretty bad insomnia and IBS for the past few years, so I wanted to see if any patterns existed between my symptoms and other lifestyle habits.",
            "These are some static visualizations of initial findings that I created for an Instagram carousel post. Interestingly, the process of collecting this info has already made me much more aware of my physical and emotional state, which has actually helped me regulate them better."
        ],
        responsibilities: ["Everything"],
        internalSlug: "project-my-year-in-data#top"
    },
    {
        title: "Fueling Flames: 40 years of daily temperatures in San Francisco",
        imgSrc: "/images/covers/temps_cover.png",
        clients: ["Independent"],
        clientLinks: [],
        date: "December 2025",
        arts: true,
        tech: true,
        edu: false,
        technologies: ["d3", "R"],
        hashtags: ["dataviz", "art", "storytelling", "personalproject"],
        link: "https://mindalynworld.github.io/portfolio/projects/temperatures",
        desc_short: "How have the daily average temperatures in San Francisco changed over 40 years. A visual timelapse of calendar heatmaps from 1980 to 2019.",
        responsibilities: ["Everything"]
    },
    {
        title: "Choreographing Attention: What can dance teach us about data storytelling?",
        imgSrc: "/images/covers/portland_cover.png",
        clients: ["Portland Design Thinkers"],
        clientLinks: [],
        date: "July 2026",
        arts: true,
        tech: true,
        edu: true,
        technologies: ["Figma"],
        hashtags: ["publicspeaking", "dataviz", "design"],
        link: "https://drive.google.com/file/d/16fRbXctEeCHAZxsWrDlKFuJpXnKD3jLt/view?usp=sharing",
        desc_short: "A talk for Portland Design Thinkers: Lightning Lessons Series on data visualization techniques. How can we go beyond simply presenting information to telling engaging, human-centered stories with data? In this talk, I share techniques that can help us guide what people notice, when they notice it, and how they build understanding and connection to the story over time.",
        responsibilities: ["Everything"]
    },
        {
        title: "Data by Hand",
        imgSrc: "/images/covers/databyhand_cover.png",
        clients: ["Independent"],
        clientLinks: [],
        date: "September 2026",
        arts: true,
        tech: false,
        edu: false,
        technologies: ["pen & paper"],
        hashtags: ["dataviz", "design", "dataart", "personalproject"],
        link: "",
        desc_short: "A series of hand-drawn data visualizations inspired by Giorgia Lupi and Stefanie Posavec's Dear Data project",
        desc_long: ["I'm in a long distance friendship between London and California with my data bestie, Guk. I met Guk in a master's program for Urban Spatial Data Science at University College London. We both struggle with creative blocks and imposter syndrome, while simultaneously holding the desire to make art, specifically art at the intersection of technology and data.",
            "<b><i>From across the pond, how could we find a way to both stay in touch and support each others creative journeys? </i></b>",
            "We got inspired by a project called <a href='https://www.dear-data.com/theproject' target='_blank' rel='noopener noreferrer'><i>Dear Data</i></a> in which two friends, Giorgia Lupi and Stefanie Posavec, chose one thing to track each week, and visualized it by hand on a post card to be mailed to each other. We used this structure as a challenge to be less precious and perfectionist about creating and sharing work.",
        ],
        responsibilities: ["Everything"],
        internalSlug: "project-data-by-hand#top"
    },
    {
        title: "Project Qute",
        imgSrc: "/images/covers/qute_cover.png",
        clients: ["CalTech", "Google Quantum AI", "Quantum Realm Games"],
        clientLinks: ["https://www.caltech.edu/", "https://quantumai.google/", "https://chess.quantumnative.io/#/"],
        date: "April 2022",
        arts: false,
        tech: true,
        edu: true,
        technologies: ["Google suite"],
        hashtags: ["#projectmanagement", "#STEMEducation"],
        link: "https://iqim.caltech.edu/quantime/",
        desc_short: "Project Qute was a collaboration between Google, Caltech and Quantum Realm Games to introduce quantum information science to high school students using the game of chess. As a project manager, I led the education team to develop a curriculum for an in-classroom workshop. It was delivered to over 10,000 students across the U.S. as a part of the U.S. National Quantum Initiative by the White House.",
        responsibilities: ["Project management"]
    },
    {
        title: "The Role of Mental Illness in Fatal Police Shootings",
        imgSrc: "/images/covers/police_cover.png",
        clients: ["Independent"],
        clientLinks: [],
        date: "January 2025",
        arts: false,
        tech: true,
        edu: false,
        technologies: ["Datawrapper", "R"],
        hashtags: ["dataviz", "dataanalysis", "investigation", "personalproject"],
        link: "https://mindalynworld.github.io/portfolio/projects/police-shootings",
        desc_short: "Should you call the police to de-escalate your mental health emergency? The data says no. This piece is a work in progress, showing an initial exploration of the Washington Post's police shootings database using various data visualizations to investigate the role mental illness plays in these shootings.",
        responsibilities: ["Everything"],
        exclude: true
    },

]