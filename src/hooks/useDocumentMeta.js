import { useEffect, useRef } from 'react';
import { useScene } from '../context/SceneContext';

/**
 * useDocumentMeta — Dynamic Meta Tags & Virtual Routing (History API)
 */

const ROOM_META = {
    null: {
        path: '/',
        title: 'Zinthyn — Lead Software Architect | 3D Portfolio',
        description: 'Interactive 3D portfolio of Tobii "Zinthyn" Emerentiana — Lead Software Architect & Senior Systems Engineer specialized in Spec Ops Software.',
    },
    about: {
        path: '/about',
        title: 'About Me — Zinthyn Portfolio',
        description: 'Learn about Tobii "Zinthyn" Emerentiana — Senior Systems Engineer based in Serbia with 2.5+ years in FiveM/alt:V backend dev, cloud infrastructure, and cybersecurity.',
    },
    gallery: {
        path: '/gallery',
        title: 'Technical Projects — Zinthyn Portfolio',
        description: 'Browse technical projects by Zinthyn including Zinthyn_Garages, Zinthyn_Anticheat, RedPanda API, Zinthyn_NeuralWeather, Zinthyn_Radio, and Zinthyn_Multicharacter.',
    },
    studio: {
        path: '/studio',
        title: 'The Studio — Zinthyn Portfolio',
        description: 'Explore Zinthyn\'s showreel, graphic presets (NVE/QuantV), and engineering deep-dives displayed on floating 3D monitors.',
    },
    contact: {
        path: '/contact',
        title: 'Contact — Zinthyn Portfolio',
        description: 'Get in touch with Tobii "Zinthyn" Emerentiana on Discord (Zinthyn.) or GitHub (github.com/Zinthyn).',
    },
};

const PATH_TO_ROOM = {
    '/': null,
    '/about': 'about',
    '/gallery': 'gallery',
    '/studio': 'studio',
    '/contact': 'contact',
};

export function getInitialRoomFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_ROOM[path] !== undefined ? PATH_TO_ROOM[path] : null;
}

export function useDocumentMeta() {
    const { currentRoom, teleportTo, hasEntered } = useScene();
    const isHandlingPopState = useRef(false);
    const lastPushedRoom = useRef(undefined);

    useEffect(() => {
        const roomKey = currentRoom === null ? 'null' : currentRoom;
        const meta = ROOM_META[roomKey] || ROOM_META['null'];

        document.title = meta.title;

        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }

        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', meta.title);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', meta.description);

        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', `https://zinthyn.github.io${meta.path}`);

        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', `https://zinthyn.github.io${meta.path}`);
        }

        if (!isHandlingPopState.current && lastPushedRoom.current !== currentRoom) {
            if (lastPushedRoom.current === undefined) {
                window.history.replaceState({ room: currentRoom }, '', meta.path);
            } else {
                window.history.pushState({ room: currentRoom }, '', meta.path);
            }
            lastPushedRoom.current = currentRoom;
        }

        isHandlingPopState.current = false;
    }, [currentRoom]);

    useEffect(() => {
        const handlePopState = (event) => {
            isHandlingPopState.current = true;
            const targetRoom = event.state?.room ?? null;
            lastPushedRoom.current = targetRoom;

            if (targetRoom === null) {
                const meta = ROOM_META['null'];
                document.title = meta.title;
            } else if (hasEntered) {
                teleportTo(targetRoom);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [teleportTo, hasEntered]);
}
