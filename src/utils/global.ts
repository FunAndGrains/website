// Global Site Data
// Current Year
const currentYear = new Date().getFullYear();
// Site Data
export const siteData = {
    website: "Fun&Grains",
    author: "Viktorija Jakšić",
    lang: "en-GB",
    ogLang: "en_GB",
    langSchema: "en",
    copyright: `Fun&Grains - ${currentYear} | All Rights Reserved`,
    url: "https://funandgrains.com",
    cmsURL: "#",
    graphQL: "#"
}
// Define the MenuItem Interface
interface MenuItem {
    label: string
    href: string
    isExternal?: boolean
}
// Main Menu
export const mainMenu: MenuItem[] = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Recipes",
        href: "/recipes"
    },
    {
        label: "Tools",
        href: "/tools"
    },
    {
        label: "About",
        href: "/about"
    },
    {
        label: "Contact",
        href: "/tools"
    },
    {
        label: "Newsletter",
        href: "/#newsletter"
    }
]
// Contact Info
export const contactInfo = {
    email: "hello@funandgrains.com"
}
// Define the SocialMediaItem Interface
interface SocialMediaItem {
    label: string
    href: string
}
// Social Media
export const socialMedia: SocialMediaItem[] = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/filip.steficar"
    },
    {
        label: "Facebook",
        href: "https://www.instagram.com/filip.steficar"
    },
    {
        label: "LinkedIn",
        href: "https://www.instagram.com/filip.steficar"
    },
    {
        label: "Pinterest",
        href: "https://www.instagram.com/filip.steficar"
    },
    {
        label: "YouTube",
        href: "https://www.instagram.com/filip.steficar"
    },
    {
        label: "TikTok",
        href: "https://www.instagram.com/filip.steficar"
    }
]