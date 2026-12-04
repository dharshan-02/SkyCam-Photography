import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OfflineScreen from "../components/OfflineScreen";
import { NavLink } from "../types";
import { api } from "../services/api";

const PublicLayout: React.FC = () => {
    const [activeLink, setActiveLink] = useState<string>(NavLink.HOME);
    const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

    useEffect(() => {
        api.incrementVisits();
    }, []);

    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView();
    }, []);

    // Online/offline
    useEffect(() => {
        const onOnline = () => setIsOnline(true);
        const onOffline = () => setIsOnline(false);
        window.addEventListener('online', onOnline);
        window.addEventListener('offline', onOffline);
        return () => {
            window.removeEventListener('online', onOnline);
            window.removeEventListener('offline', onOffline);
        };
    }, []);

    // Section observer
    useEffect(() => {
        const handleIntersect = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, {
            root: null,
            rootMargin: "-20% 0px -20% 0px",
            threshold: 0,
        });

        const sections = document.querySelectorAll("section");
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen relative bg-surface-950 flex flex-col">
            {!isOnline && <OfflineScreen onRetry={() => window.location.reload()} />}
            <Navbar
                activeLink={activeLink}
                scrollToSection={scrollToSection}
            />

            <main className="relative z-10 bg-surface-950 w-full flex-1">
                <Outlet context={{ scrollToSection }} />
            </main>

            <Footer />

        </div>
    );
};

export default PublicLayout;
