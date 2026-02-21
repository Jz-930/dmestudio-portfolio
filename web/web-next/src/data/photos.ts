export interface GalleryItem {
    cover: string;
    slides: string[];
    title: string;
    meta: string;
}

const getPath = (folder: string, file: string) => `/${folder}/${file}`;

export const galleries: Record<string, GalleryItem> = {
    portrait: {
        title: "Portraits",
        meta: "Founder & Team",
        cover: getPath('photo-5', 'cover.webp'),
        slides: [
            'LRadjusted-12.webp', 'LRadjusted-17.webp', 'LRadjusted-28.webp',
            'LRadjusted-31.webp', 'LRadjusted-33.webp', 'LRadjusted-35.webp', 'LRadjusted-37.webp',
            'LRadjusted-38.webp', 'LRadjusted-41.webp', 'LRadjusted-5.webp'
        ].map(f => getPath('photo-5', f))
    },
    event: {
        title: "City Impressions",
        meta: "Lifestyle & Location",
        cover: getPath('photo-1', 'cover.webp'),
        slides: [
            'IMG_4576.webp', 'IMG_4578.webp', 'IMG_4581.webp', 'IMG_6484.webp',
            'IMG_6487.webp', 'IMG_6488.webp', 'IMG_6490.webp',
            'LRadjusted-11-standard-scale-2_00x.webp', 'LRadjusted-12-standard-scale-2_00x.webp'
        ].map(f => getPath('photo-1', f))
    },
    architecture: {
        title: "Outdoor Celebration",
        meta: "Event Storytelling",
        cover: getPath('photo-2', 'cover.webp'),
        slides: [
            'IMG_6508.webp', 'IMG_6512.webp', 'IMG_6513.webp', 'IMG_6518.webp',
            'IMG_6519.webp', 'IMG_6520.webp', 'IMG_6524.webp', 'IMG_6525.webp', 'IMG_6527.webp',
            'IMG_6531.webp', 'IMG_6533.webp', 'IMG_6541.webp', 'IMG_6543.webp', 'IMG_6554.webp'
        ].map(f => getPath('photo-2', f))
    },
    product: {
        title: "Winter Ledger",
        meta: "Editorial Atmosphere",
        cover: getPath('photo-3', 'cover.webp'),
        slides: [
            'IMG_6564.webp', 'IMG_6565.webp', 'IMG_6566.webp', 'IMG_6570.webp',
            'IMG_6574.webp', 'IMG_6576.webp', 'IMG_6577.webp', 'IMG_6579.webp', 'IMG_6580.webp',
            'IMG_6582.webp'
        ].map(f => getPath('photo-3', f))
    },
    team: {
        title: "Warehouse",
        meta: "Industrial & Commercial",
        cover: getPath('photo-7', 'cover.webp'),
        slides: [
            'Fin-1-gigapixel-standard-scale-1_00x.webp', 'Fin-10-gigapixel-standard-scale-1_00x.webp',
            'Fin-15-gigapixel-standard-scale-1_00x.webp', 'Fin-16-gigapixel-standard-scale-1_00x.webp',
            'Fin-17-gigapixel-standard-scale-1_00x.webp', 'Fin-19-gigapixel-standard-scale-1_00x.webp',
            'Fin-2-gigapixel-standard-scale-1_00x.webp', 'Fin-21-gigapixel-standard-scale-1_00x.webp',
            'Fin-4-gigapixel-standard-scale-1_00x.webp', 'Fin-7-gigapixel-standard-scale-1_00x.webp',
            'Fin-9-gigapixel-standard-scale-1_00x.webp'
        ].map(f => getPath('photo-7', f))
    },
    abstract: {
        title: "New Beginnings",
        meta: "Family Milestones",
        cover: getPath('photo-4', 'cover.webp'),
        slides: [
            'IMG_6584.webp', 'IMG_6585.webp', 'IMG_6586.webp', 'IMG_6587.webp',
            'IMG_6588.webp', 'IMG_6589.webp', 'IMG_6590.webp', 'IMG_6591.webp', 'IMG_6592.webp',
            'IMG_6593.webp', 'IMG_6594.webp'
        ].map(f => getPath('photo-4', f))
    },
    light: {
        title: "Stages",
        meta: "Live Performance",
        cover: getPath('photo-6', 'cover.webp'),
        slides: [
            'DSC05677-gigapixel-very_compressed-scale-1_00x.webp',
            'DSC05767-gigapixel-very_compressed-scale-1_00x.webp', 'DSC05969-gigapixel-very_compressed-scale-1_00x.webp',
            'DSC06170-gigapixel-very_compressed-scale-1_00x.webp', 'DSC06177-gigapixel-very_compressed-scale-1_00x.webp',
            'DSC06179-gigapixel-very_compressed-scale-1_00x.webp', 'DSC06219-gigapixel-very_compressed-scale-1_00x.webp',
            'DSC06232-gigapixel-very_compressed-scale-1_00x.webp', 'aFin-17-gigapixel-very_compressed-scale-1_00x.webp'
        ].map(f => getPath('photo-6', f))
    },
    gallery1: {
        title: "Event Coverage",
        meta: "Product Launches",
        cover: getPath('photo-8', 'cover.webp'),
        slides: [
            'Fin-111.webp', 'Fin-118.webp', 'Fin-121.webp', 'Fin-126.webp',
            'Fin-135.webp', 'Fin-136.webp', 'Fin-138.webp', 'Fin-141.webp', 'Fin-143.webp',
            'Fin-150.webp', 'Fin-151.webp', 'Fin-155.webp', 'Fin-162.webp', 'Fin-170.webp',
            'Fin-18.webp', 'Fin-20.webp', 'Fin-23.webp', 'Fin-40.webp', 'Fin-56.webp',
            'Fin-70.webp', 'Fin-71.webp', 'Fin-73.webp', 'Fin-80.webp'
        ].map(f => getPath('photo-8', f))
    },
    gallery2: {
        title: "Aerial View",
        meta: "Commercial Real Estate",
        cover: getPath('photo-9', 'Cover.webp'),
        slides: [
            'adjusted--19.webp', 'adjusted--23.webp', 'adjusted--27.webp',
            'adjusted--41.webp', 'adjusted--51.webp', 'adjusted--52.webp', 'adjusted--9.webp',
            'adjusted-.webp'
        ].map(f => getPath('photo-9', f))
    },
    gallery3: {
        title: "Baby Growth",
        meta: "Lifestyle Portraits",
        cover: getPath('photo-10', 'cover.webp'),
        slides: [
            'Fin-15.webp', 'Fin-22.webp', 'Fin-5.webp', 'LRadjusted-15.webp',
            'LRadjusted-18.webp', 'LRadjusted-24.webp', 'LRadjusted-25.webp', 'LRadjusted-26.webp',
            'LRadjusted-31.webp', 'LRadjusted-35.webp', 'LRadjusted-46.webp',
            '微信图片_20250615115001.webp', '微信图片_20250615115030.webp', '微信图片_20250615115035.webp'
        ].map(f => getPath('photo-10', f))
    },
    gallery4: {
        title: "Housing Tour",
        meta: "Real Estate Listing",
        cover: getPath('photo-11', 'cover.webp'),
        slides: [
            'adjusted-1-very_compressed-scale-1_20x.webp', 'adjusted-11-very_compressed-scale-1_20x.webp',
            'adjusted-15-very_compressed-scale-1_20x.webp', 'adjusted-17-very_compressed-scale-1_20x.webp',
            'adjusted-21-very_compressed-scale-1_20x.webp', 'adjusted-22-very_compressed-scale-1_20x.webp',
            'adjusted-23-very_compressed-scale-1_20x.webp', 'adjusted-24-very_compressed-scale-1_20x.webp',
            'adjusted-27-very_compressed-scale-1_20x.webp', 'adjusted-3-very_compressed-scale-1_20x.webp',
            'adjusted-31-very_compressed-scale-1_20x.webp', 'adjusted-32-very_compressed-scale-1_20x.webp',
            'adjusted-33-very_compressed-scale-1_20x.webp', 'adjusted-37-very_compressed-scale-1_20x.webp',
            'adjusted-40-very_compressed-scale-1_20x.webp', 'adjusted-41-very_compressed-scale-1_20x.webp',
            'adjusted-53-very_compressed-scale-1_20x.webp', 'adjusted-54-very_compressed-scale-1_20x.webp',
            'adjusted-62-very_compressed-scale-1_20x.webp', 'adjusted-66-very_compressed-scale-1_20x.webp',
            'adjusted-8-very_compressed-scale-1_20x.webp', 'adjusted-9-very_compressed-scale-1_20x.webp'
        ].map(f => getPath('photo-11', f))
    }
};
