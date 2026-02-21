export interface IdentityItem {
    title: string;
    aspectRatio: string;
    thumbs: { src: string; label: string }[];
}

export const identityData: IdentityItem[] = [
    {
        title: "Homenet Realty Inc.",
        aspectRatio: "aspect-[4/5]",
        thumbs: [
            { src: "/brand-homenet/1.jpg", label: "VI" },
            { src: "/brand-homenet/2.jpg", label: "Card" },
            { src: "/brand-homenet/3.jpg", label: "Sign" },
        ]
    },
    {
        title: "Rockbase Capital",
        aspectRatio: "aspect-[4/5]",
        thumbs: [
            { src: "/brand-Rockbase/1.jpg", label: "Logo" },
            { src: "/brand-Rockbase/2.jpg", label: "Print" },
            { src: "/brand-Rockbase/3.jpg", label: "Digital" },
        ]
    },
    {
        title: "IST Furniture",
        aspectRatio: "aspect-[4/5]",
        thumbs: [
            { src: "/brand-IST/1.jpg", label: "Main" },
            { src: "/brand-IST/2.jpg", label: "Detail" },
            { src: "/brand-IST/3.jpg", label: "Room" },
        ]
    }
];
