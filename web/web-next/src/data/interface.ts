export interface WebThumb {
    src: string;
    label: string;
}

export interface InterfaceItem {
    title: string;
    sub: string;
    url: string;
    thumbs: WebThumb[];
}

export const interfaceData: InterfaceItem[] = [
    {
        title: "Super Vape",
        sub: "E-commerce / Web Design",
        url: "https://supervape.ca/",
        thumbs: [
            { src: "/web-super-vape/1.webp", label: "Main" },
            { src: "/web-super-vape/2.webp", label: "Detail" },
            { src: "/web-super-vape/3.webp", label: "Mobile" },
        ]
    },
    {
        title: "DME Studio",
        sub: "UX Design / WordPress",
        url: "https://dmestudio.net/",
        thumbs: [
            { src: "/web-DME-studio/1.webp", label: "Main" },
            { src: "/web-DME-studio/2.webp", label: "Mobile" },
            { src: "/web-DME-studio/3.webp", label: "UI Kit" },
        ]
    },
    {
        title: "IVYKEY Education",
        sub: "WordPress / Web Design",
        url: "https://myivykey.com/en/home/",
        thumbs: [
            { src: "/web-ivykey/1.webp", label: "Main" },
            { src: "/web-ivykey/2.webp", label: "Dashboard" },
            { src: "/web-ivykey/3.webp", label: "Flow" },
        ]
    },
    {
        title: "Harpers Capitals",
        sub: "Corporate Site / HTML",
        url: "https://www.harpers-capitals.com/en",
        thumbs: [
            { src: "/web-harpers-capitals/1.webp", label: "Main" },
            { src: "/web-harpers-capitals/2.webp", label: "Detail" },
            { src: "/web-harpers-capitals/3.webp", label: "Mobile" },
        ]
    },
    {
        title: "Glamour Season",
        sub: "E-commerce / Shopify",
        url: "https://glamourseason.com/",
        thumbs: [
            { src: "/web-glamour-season/1.webp", label: "Main" },
            { src: "/web-glamour-season/2.webp", label: "Checkout" },
        ]
    },
    {
        title: "GC Lashes",
        sub: "Tailwind CSS / Next.js",
        url: "https://dmestudio-gclashes-demo.netlify.app/",
        thumbs: [
            { src: "/web-gclashes/1.webp", label: "Main" },
            { src: "/web-gclashes/2.webp", label: "Detail" },
        ]
    },
    {
        title: "Association of Builders",
        sub: "Wordpress / Web Design",
        url: "https://acccdemo.dmeclient.top/en/home-2/",
        thumbs: [
            { src: "/web-ACCC/1.webp", label: "Main" },
            { src: "/web-ACCC/2.webp", label: "Detail" },
        ]
    }
];
