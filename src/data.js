export const personalInfo = {
    name: "Cole Swinford",
    role: "Software Engineer",
    tagline: "I build things.",
    bio: "I like building practical software from scratch and keeping things simple, maintainable, and fast. Outside of work, I enjoy tinkering with Linux, self-hosting services on Raspberry Pis, and building small utilities to automate everyday friction.",
    email: "hello@coleswinford.com",
    socials: {
        github: "https://github.com/ColeSwinford",
        linkedin: "https://www.linkedin.com/in/steven-cole-swinford-94553b11b/"
    }
};

export const experience = [
    {
        id: "SIHO Insurance",
        title: "Software Engineer",
        company: "SIHO Insurance",
        link: "https://www.siho.org/",
        dates: "June 2025 - Present",
        bullets: [
            "Architected and delivered internal .NET / C#, Blazor Server, SQL, and MongoDB Atlas applications—automating CMS pharmacy directory generation, federal provider exclusion screening, and FHIR data workflows to cut multi-hour manual compliance tasks down to under a minute.",
            "Built standardized Docker and Azure DevOps CI/CD pipelines across Azure Functions, Data Factory, and on-prem IIS—adding automated E2E deployment gates, Entra managed-identity backups, and Serilog / Application Insights telemetry while cutting manual deployment overhead by 90%+."
        ]
    },
    {
        id: "IGear Co-op III",
        title: "Software Engineer Co-op III",
        company: "IGear",
        link: "https://www.IGear.com/",
        dates: "May - August 2024",
        bullets: [
            "Built full-stack C# and .NET features for the Squeaks platform, connecting desktop client interfaces with backend service logic.",
            "Expanded the production Microsoft Teams integration with richer event and notification workflows."
        ]
    },
    {
        id: "IGear Co-op II",
        title: "Software Engineer Co-op II",
        company: "IGear",
        link: "https://www.IGear.com/",
        dates: "August - December 2023",
        bullets: [
            "Built Squeaks' initial Microsoft Teams integration using TypeScript, .NET, C#, and custom Adaptive Cards alongside ASP.NET Core and Blazor web apps.",
            "Containerized and deployed internal services with Docker and Kubernetes."
        ]
    },
    {
        id: "IGear Co-op I",
        title: "Software Engineer Co-op I",
        company: "IGear",
        link: "https://www.IGear.com/",
        dates: "January - May 2023",
        bullets: [
            "Prototyped full-stack .NET and C# feature concepts on Windows to validate technical feasibility.",
            "Ran QA and UI testing for Android mobile builds using Android Studio and Kotlin."
        ]
    }
];

export const featuredProject = {
    title: "Local AI Video Compressor",
    description: "A browser-based video compressor that uses local AI models and WebCodecs hardware acceleration to hit exact file sizes with zero server uploads.",
    tech: "TypeScript • ONNX WebGPU • WebCodecs • WebAssembly",
    link: "https://video-compressor.coleswinford.com/",
    image: "/images/Local_AI_Video_Compressor.webp"
};

export const projects = [
    {
        title: "Spotify Backup",
        description: "A Dockerized Python tool that backs up your entire Spotify library and playlist metadata locally via the Spotify API.",
        tech: "Python • Docker • Bash • REST API",
        link: "https://github.com/ColeSwinford/spotify-backup",
        image: "/images/spotify-backup.svg",
        icon: "github"
    },
    {
        title: "Spotify Aggregator",
        description: "A React web app that combines multiple Spotify playlists into one searchable, exportable list.",
        tech: "React • JavaScript • REST API",
        link: "https://github.com/ColeSwinford/Spotify-Aggregator",
        image: "/images/Spotify_Aggregator.svg",
        icon: "github"
    },
    {
        title: "IG Analyzer",
        description: "A client-side tool that parses your Instagram data export to show unfollowers and account stats without third-party logins.",
        tech: "React • JavaScript",
        link: "https://github.com/ColeSwinford/IG-Analyzer",
        image: "/images/IG_Analyzer.svg",
        icon: "github"
    }
];
