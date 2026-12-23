/**
 * Studio Content Data — Tobii "Zinthyn" Emerentiana
 *
 * Contains all content items for the Studio monitor tower.
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv',
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Dev Logs',
        shape: 'monitor',
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'Showcase',
        shape: 'phone',
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

const RAW_CONTENT_DATA = [
    // ============ YouTube / Video Showcases ============
    {
        id: 'yt-001',
        platform: 'youtube',
        title: 'Zinthyn Showreel — Mission Briefing',
        description: 'Official Zinthyn showreel showcasing high-concurrency FiveM systems, custom shaders, and visual modding work.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://www.youtube.com/watch?v=7jOA6sp0-40',
        date: '2026-01-10',
        views: '1.7K',
        duration: 'Showreel',
    },
    {
        id: 'yt-002',
        platform: 'youtube',
        title: 'Custom NVE & QuantV Graphic Presets',
        description: 'Pushing the boundaries of realism with custom raytracing, high-performance color correction, and dynamic weather LUTs.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://www.youtube.com/watch?v=7jOA6sp0-40',
        date: '2025-12-20',
        views: '1.2K',
        duration: 'Preset Demo',
    },
    {
        id: 'yt-003',
        platform: 'youtube',
        title: 'Zinthyn_NeuralWeather Engine Demo',
        description: 'Synchronizing real-world weather data with in-game atmospheric shaders using HLSL, Python, and C#.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-12-10',
        views: '980',
        duration: 'Demo',
    },
    {
        id: 'yt-004',
        platform: 'youtube',
        title: 'Zinthyn_Multicharacter Transitions',
        description: 'Seamless character selection interface featuring dynamic camera transitions and fast metadata loading in React & Lua.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-11-28',
        views: '1.1K',
        duration: 'Showcase',
    },

    // ============ Dev Logs / Architecture ============
    {
        id: 'blog-001',
        platform: 'blog',
        title: 'Zinthyn_Garages — Atomic SQL Caching',
        description: 'How I engineered a high-concurrency vehicle management system with SQL, Lua, and Redis to eliminate duplication exploits.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2026-01-08',
        readTime: '5 min',
    },
    {
        id: 'blog-002',
        platform: 'blog',
        title: 'Zinthyn_Anticheat — Exploit Mitigation',
        description: 'Blocking heuristic event injections using proprietary spatial hashing for prop detection and encrypted handshakes.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-12-18',
        readTime: '7 min',
    },
    {
        id: 'blog-003',
        platform: 'blog',
        title: 'RedPanda API — Distributed Microservices',
        description: 'Handling millions of player data points at scale with Go, gRPC, Docker, and Kubernetes.',
        thumbnail: null,
        url: 'https://www.redpanda.com',
        date: '2025-12-01',
        readTime: '6 min',
    },
    {
        id: 'blog-004',
        platform: 'blog',
        title: 'FiveM (Lua) & alt:V (TypeScript) Architecture',
        description: 'Lessons from 2.5+ years building resilient game backends and high-availability infrastructure.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-11-15',
        readTime: '8 min',
    },

    // ============ Quick Clips / Highlights ============
    {
        id: 'tt-001',
        platform: 'tiktok',
        title: 'Zinthyn_Radio — Spatialized VOIP',
        description: 'Simulated radio interference, frequency encryption, and real-time WebRTC audio processing.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2026-01-05',
        views: '3.2K',
        likes: '420',
    },
    {
        id: 'tt-002',
        platform: 'tiktok',
        title: 'Dynamic Weather LUTs & Shaders',
        description: 'High-performance color correction and raytraced lighting presets.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-12-22',
        views: '2.8K',
        likes: '360',
    },
    {
        id: 'tt-003',
        platform: 'tiktok',
        title: 'Database Cluster Scaling',
        description: 'Optimizing MongoDB, MySQL, and Redis clusters for high-concurrency workloads.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-12-08',
        views: '2.1K',
        likes: '290',
    },
    {
        id: 'tt-004',
        platform: 'tiktok',
        title: 'Check out GitHub // Zinthyn',
        description: 'Browse repositories, backend tools, and system experiments.',
        thumbnail: null,
        url: 'https://github.com/Zinthyn',
        date: '2025-11-20',
        views: '1.9K',
        likes: '250',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
