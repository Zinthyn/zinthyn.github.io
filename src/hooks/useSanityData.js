import { useState, useEffect } from 'react';
import { CONTENT_DATA } from '../components/canvas/rooms/Studio/contentData';

// Disabled external Sanity CMS so Tomasz's live data does not overwrite your portfolio
export const isSanityConfigured = false;

const ZINTHYN_PROJECTS = [
    {
        id: 'zinthyn-garages',
        title: 'Zinthyn_Garages',
        url: 'https://github.com/Zinthyn',
        description: 'A world-class vehicle management system built for high-concurrency environments. Uses a custom SQL caching layer and atomic transactions to eliminate vehicle duplication exploits.',
        front: '/textures/gallery/monetuneprzod.webp',
        painted: '/textures/gallery/monetuneprzod_painted.webp',
        techStack: ['/textures/gallery/jslogo.webp', '/textures/gallery/reactlogo.webp'],
    },
    {
        id: 'zinthyn-anticheat',
        title: 'Zinthyn_Anticheat',
        url: 'https://github.com/Zinthyn',
        description: 'A high-level security shield designed to block heuristic event injections, employing proprietary spatial hashing for prop detection and encrypted handshakes.',
        front: '/textures/gallery/timberkittyprzod.webp',
        painted: '/textures/gallery/timberkittyprzod_painted.webp',
        techStack: ['/textures/gallery/jslogo.webp'],
    },
    {
        id: 'redpanda-api',
        title: 'RedPanda API',
        url: 'https://www.redpanda.com',
        description: 'A high-performance distributed API designed for handling millions of player data points. Built on a microservices architecture using Go, gRPC, Docker, and Kubernetes.',
        front: '/textures/gallery/youngmultiprzod.webp',
        painted: '/textures/gallery/youngmultiprzod_painted.webp',
        techStack: ['/textures/gallery/jslogo.webp', '/textures/gallery/firebaselogo.webp'],
    },
    {
        id: 'zinthyn-neuralweather',
        title: 'Zinthyn_NeuralWeather',
        url: 'https://github.com/Zinthyn',
        description: 'An advanced environment engine that synchronizes real-world weather data with in-game atmospheric shaders using custom LUTs (HLSL, Python, C#).',
        front: '/textures/gallery/bioprzod.webp',
        painted: '/textures/gallery/bioprzod_painted.webp',
        techStack: ['/textures/gallery/csslogo.webp', '/textures/gallery/htmllogo.webp'],
    },
    {
        id: 'zinthyn-radio',
        title: 'Zinthyn_Radio',
        url: 'https://github.com/Zinthyn',
        description: 'A spatialized VOIP communication system with simulated radio interference, frequency encryption, and real-time audio processing (WebRTC, TypeScript).',
        front: '/textures/gallery/monetuneprzod.webp',
        painted: '/textures/gallery/monetuneprzod_painted.webp',
        techStack: ['/textures/gallery/jslogo.webp', '/textures/gallery/reactlogo.webp'],
    },
    {
        id: 'zinthyn-multicharacter',
        title: 'Zinthyn_Multicharacter',
        url: 'https://github.com/Zinthyn',
        description: 'A seamless character selection interface featuring dynamic camera transitions and high-performance metadata character loading (React, Lua, UX Design).',
        front: '/textures/gallery/youngmultiprzod.webp',
        painted: '/textures/gallery/youngmultiprzod_painted.webp',
        techStack: ['/textures/gallery/reactlogo.webp', '/textures/gallery/tailwindlogo.webp'],
    },
];

const ZINTHYN_AWARDS = {
    sotd: {
        id: 'award-sotd',
        layout: 'certificate_grid',
        title: 'Core Engineering Milestones',
        items: [
            {
                label: 'Lead Software Architect — Spec Ops Software',
                date: '2.5+ Years Active',
                image: '/textures/about/SOTD.webp',
                url: 'https://github.com/Zinthyn',
            },
        ],
        platformConfig: { label: 'MILESTONE', color: '#1a1a1a', icon: '🏆' },
    },
    sotm: {
        id: 'award-sotm',
        layout: 'certificate_grid',
        title: 'Backend & Cloud Infrastructure',
        items: [
            {
                label: 'Operating @ RedPanda Data — High-Concurrency Systems',
                date: 'Active',
                image: '/textures/about/SOTM.webp',
                url: 'https://www.redpanda.com',
            },
        ],
        platformConfig: { label: 'SYSTEMS', color: '#1a1a1a', icon: '⚡' },
    },
    other: {
        id: 'award-other',
        layout: 'certificate_grid',
        title: 'Visual Modding & Security',
        items: [
            {
                label: 'Custom NVE/QuantV Presets & Exploit Mitigation',
                date: 'Active',
                image: '/textures/about/SOTY.webp',
                url: 'https://github.com/Zinthyn',
            },
        ],
        platformConfig: { label: 'SPECIALTY', color: '#1a1a1a', icon: '🛡️' },
    },
};

const cache = {
    projects: ZINTHYN_PROJECTS,
    content: CONTENT_DATA,
    awards: ZINTHYN_AWARDS,
    loading: false,
    loaded: true,
    error: null,
};

export function loadSanityData() {
    return Promise.resolve(cache);
}

export function isSanityDataLoaded() {
    return true;
}

export function useGalleryProjects() {
    const [projects] = useState(cache.projects);
    useEffect(() => {}, []);
    return projects;
}

export function useStudioContent() {
    const [content] = useState(cache.content);
    useEffect(() => {}, []);
    return content;
}

export function useAwards() {
    const [awardsData] = useState(cache.awards);
    useEffect(() => {}, []);
    return awardsData;
}
