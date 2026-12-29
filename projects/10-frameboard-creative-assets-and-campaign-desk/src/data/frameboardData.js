// src/data/frameboardData.js contains the small, fictional campaign workspace.
const createArtwork = (title, colors, mark) => {
    const [base, accent, highlight] = colors;
    const label = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620">
            <defs>
                <linearGradient id="g" x2="1" y2="1">
                    <stop stop-color="${base}" />
                    <stop offset="1" stop-color="${accent}" />
                </linearGradient>
                <radialGradient id="r">
                    <stop stop-color="${highlight}" stop-opacity=".9" />
                    <stop offset="1" stop-color="${highlight}" stop-opacity="0" />
                </radialGradient>
            </defs>
            <rect width="900" height="620" fill="url(#g)" />
            <circle cx="680" cy="210" r="260" fill="url(#r)" />
            <path d="M0 460 370 200 610 390 900 115v505H0Z" fill="${highlight}" opacity=".3" />
            <path d="M0 515 240 360l185 105 270-235 205 160v230H0Z" fill="${base}" opacity=".45" />
            <circle
                cx="180"
                cy="170"
                r="84"
                fill="none"
                stroke="#fff"
                stroke-opacity=".35"
                stroke-width="2"
            />
            <text
                x="54"
                y="535"
                fill="#fff"
                font-size="32"
                font-family="Arial, sans-serif"
                font-weight="700"
            >
                ${label}
            </text>
            <text
                x="58"
                y="573"
                fill="#fff"
                fill-opacity=".8"
                font-size="15"
                font-family="Arial, sans-serif"
                letter-spacing="5"
            >
                ${mark}
            </text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const initialFolders = [
    { id: "all", label: "All assets", parentId: null },
    { id: "brand", label: "Brand system", parentId: null },
    { id: "brand-identity", label: "Identity", parentId: "brand" },
    { id: "brand-type", label: "Typography", parentId: "brand" },
    { id: "campaigns", label: "Campaigns", parentId: null },
    { id: "spring", label: "Spring launch", parentId: "campaigns" },
    { id: "fieldnotes", label: "Field notes", parentId: "campaigns" },
    { id: "social", label: "Social formats", parentId: null },
];

export const initialAssets = [
    {
        id: "asset-1",
        title: "First light campaign",
        type: "Campaign art",
        folderId: "spring",
        campaignId: "campaign-1",
        format: "Hero image",
        dimensions: "2400 × 1600",
        updated: "Today, 10:42 AM",
        owner: "Maya Chen",
        status: "Approved",
        colors: ["#344e63", "#b36d52", "#f3c985"],
        ratio: "landscape",
        version: 4,
    },
    {
        id: "asset-2",
        title: "A softer kind of morning",
        type: "Social post",
        folderId: "social",
        campaignId: "campaign-1",
        format: "Instagram · 4:5",
        dimensions: "1080 × 1350",
        updated: "Today, 9:18 AM",
        owner: "Noah Kim",
        status: "In review",
        colors: ["#677d68", "#c59064", "#f1d3a6"],
        ratio: "portrait",
        version: 3,
    },
    {
        id: "asset-3",
        title: "Studio wordmark",
        type: "Logo",
        folderId: "brand-identity",
        campaignId: "campaign-3",
        format: "SVG · dark",
        dimensions: "Vector",
        updated: "Yesterday",
        owner: "Ari Patel",
        status: "Approved",
        colors: ["#272941", "#6868ab", "#e8b36f"],
        ratio: "square",
        version: 2,
    },
    {
        id: "asset-4",
        title: "Everyday objects, considered",
        type: "Campaign art",
        folderId: "fieldnotes",
        campaignId: "campaign-2",
        format: "Editorial spread",
        dimensions: "2200 × 1480",
        updated: "Yesterday",
        owner: "Maya Chen",
        status: "In review",
        colors: ["#476c78", "#b5a477", "#e8d5ae"],
        ratio: "landscape",
        version: 5,
    },
    {
        id: "asset-5",
        title: "Colour study 04",
        type: "Moodboard",
        folderId: "brand-identity",
        campaignId: "campaign-3",
        format: "Board",
        dimensions: "1600 × 1200",
        updated: "18 Dec",
        owner: "Iris Bell",
        status: "Approved",
        colors: ["#936353", "#d3a575", "#e9d2a8"],
        ratio: "landscape",
        version: 1,
    },
    {
        id: "asset-6",
        title: "Type in motion",
        type: "Typography",
        folderId: "brand-type",
        campaignId: "campaign-3",
        format: "Motion frame",
        dimensions: "1920 × 1080",
        updated: "17 Dec",
        owner: "Noah Kim",
        status: "Draft",
        colors: ["#3c3d62", "#7b6ca9", "#e2a375"],
        ratio: "landscape",
        version: 2,
    },
    {
        id: "asset-7",
        title: "Weekend field guide",
        type: "Social post",
        folderId: "social",
        campaignId: "campaign-2",
        format: "Story · 9:16",
        dimensions: "1080 × 1920",
        updated: "16 Dec",
        owner: "Ari Patel",
        status: "Approved",
        colors: ["#4c736d", "#9fb08b", "#ebd49c"],
        ratio: "portrait",
        version: 6,
    },
    {
        id: "asset-8",
        title: "Little rituals, big days",
        type: "Campaign art",
        folderId: "spring",
        campaignId: "campaign-1",
        format: "Email header",
        dimensions: "1800 × 900",
        updated: "15 Dec",
        owner: "Iris Bell",
        status: "Draft",
        colors: ["#6d4d58", "#c67965", "#e9bb8b"],
        ratio: "landscape",
        version: 1,
    },
    {
        id: "asset-9",
        title: "Campaign mark · spring",
        type: "Logo",
        folderId: "spring",
        campaignId: "campaign-1",
        format: "SVG · color",
        dimensions: "Vector",
        updated: "14 Dec",
        owner: "Maya Chen",
        status: "Approved",
        colors: ["#415e75", "#728a93", "#f4ce9a"],
        ratio: "square",
        version: 2,
    },
    {
        id: "asset-10",
        title: "The quiet collection",
        type: "Moodboard",
        folderId: "fieldnotes",
        campaignId: "campaign-2",
        format: "Board",
        dimensions: "1600 × 1200",
        updated: "12 Dec",
        owner: "Noah Kim",
        status: "In review",
        colors: ["#5e7362", "#9c896e", "#dfc997"],
        ratio: "landscape",
        version: 3,
    },
    {
        id: "asset-11",
        title: "Product close-up",
        type: "Photography",
        folderId: "spring",
        campaignId: "campaign-1",
        format: "JPG · original",
        dimensions: "3000 × 2000",
        updated: "11 Dec",
        owner: "Ari Patel",
        status: "Approved",
        colors: ["#657d80", "#c0a87e", "#e7d4ae"],
        ratio: "landscape",
        version: 1,
    },
    {
        id: "asset-12",
        title: "Field notes cover",
        type: "Campaign art",
        folderId: "fieldnotes",
        campaignId: "campaign-2",
        format: "Cover image",
        dimensions: "2400 × 1600",
        updated: "10 Dec",
        owner: "Iris Bell",
        status: "Approved",
        colors: ["#586b7a", "#9c6656", "#e7c99b"],
        ratio: "landscape",
        version: 4,
    },
];

export const initialCampaigns = [
    {
        id: "campaign-1",
        name: "First light",
        client: "Northstar Home",
        type: "Spring collection",
        owner: "Maya Chen",
        status: "In review",
        due: "Jan 18, 2027",
        budget: 18000,
        spend: 12450,
        reach: 16400,
        approvals: "2 of 3",
        color: "#e8ae78",
        history: [
            { date: "Today · 10:42 AM", title: "Hero image approved", person: "Iris Bell" },
            {
                date: "Yesterday · 4:16 PM",
                title: "Copy and art sent for review",
                person: "Maya Chen",
            },
            { date: "Dec 16 · 11:08 AM", title: "Campaign brief created", person: "Maya Chen" },
        ],
    },
    {
        id: "campaign-2",
        name: "Field notes",
        client: "Kinfolk Market",
        type: "Editorial campaign",
        owner: "Noah Kim",
        status: "In progress",
        due: "Jan 24, 2027",
        budget: 24000,
        spend: 8300,
        reach: 11200,
        approvals: "1 of 4",
        color: "#83a08a",
        history: [
            { date: "Today · 9:10 AM", title: "Editorial layout updated", person: "Noah Kim" },
            { date: "Dec 18 · 2:20 PM", title: "Moodboard approved", person: "Ari Patel" },
            { date: "Dec 12 · 1:30 PM", title: "Campaign brief created", person: "Noah Kim" },
        ],
    },
    {
        id: "campaign-3",
        name: "Studio essentials",
        client: "Frameboard Studio",
        type: "Brand refresh",
        owner: "Ari Patel",
        status: "Planning",
        due: "Feb 02, 2027",
        budget: 12000,
        spend: 2100,
        reach: 6800,
        approvals: "0 of 2",
        color: "#8880c8",
        history: [
            { date: "Yesterday · 1:40 PM", title: "Kick-off notes added", person: "Ari Patel" },
            { date: "Dec 19 · 10:05 AM", title: "Campaign brief created", person: "Ari Patel" },
        ],
    },
    {
        id: "campaign-4",
        name: "Good things grow",
        client: "Sunday Supply",
        type: "Seasonal launch",
        owner: "Iris Bell",
        status: "Ready",
        due: "Feb 10, 2027",
        budget: 16000,
        spend: 14900,
        reach: 23100,
        approvals: "4 of 4",
        color: "#d68768",
        history: [
            { date: "Today · 8:54 AM", title: "Final review complete", person: "Iris Bell" },
            { date: "Dec 20 · 3:00 PM", title: "Campaign approved", person: "Maya Chen" },
        ],
    },
];

export const teamMembers = ["Maya Chen", "Noah Kim", "Ari Patel", "Iris Bell"];

export const assetsWithArtwork = (assets) =>
    assets.map((asset) => ({
        ...asset,
        cover: createArtwork(asset.title, asset.colors, asset.type.toUpperCase()),
    }));
