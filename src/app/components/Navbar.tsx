'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaGithub, FaWhatsapp } from 'react-icons/fa';
import { GrLinkedinOption } from 'react-icons/gr';
import { HiArrowNarrowRight, HiMenuAlt3, HiX } from 'react-icons/hi';
import { site } from '@/app/data/site';

const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
];

interface SocialLink {
    label: string;
    href: string;
    Icon: IconType;
    ariaLabel?: string;
    title?: string;
}

const socials: SocialLink[] = [
    { label: 'LinkedIn', href: site.socials.linkedin, Icon: GrLinkedinOption },
    { label: 'GitHub', href: site.socials.github, Icon: FaGithub },
    {
        label: 'WhatsApp',
        ariaLabel: 'Chat with me on WhatsApp',
        title: 'Chat with me on WhatsApp',
        href: site.socials.whatsapp,
        Icon: FaWhatsapp,
    },
];

const Navbar = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const isActive = (href: string) =>
        href === '/'
            ? pathname === '/'
            : pathname === href || pathname.startsWith(`${href}/`);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);

    // Close the mobile menu when the viewport crosses into the desktop nav so
    // the body scroll lock is released.
    useEffect(() => {
        const media = window.matchMedia('(min-width: 1024px)');
        const onChange = () => {
            if (media.matches) setOpen(false);
        };

        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    return (
        <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
            <nav
                aria-label="Main"
                className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/95 px-3 backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 sm:h-[68px] sm:px-4 lg:px-5 ${
                    scrolled
                        ? 'bg-ink shadow-lg shadow-black/20'
                        : 'shadow-md shadow-black/10'
                }`}
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
                    aria-label="Home"
                >
                    <Image
                        src="/logo.png"
                        alt=""
                        width={200}
                        height={200}
                        priority
                        className="h-8 w-auto grayscale brightness-125 sm:h-9"
                    />
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-1 rounded-full bg-white/5 p-1.5 lg:flex">
                    {links.map(({ label, href }) => {
                        const active = isActive(href);
                        return (
                            <li key={label}>
                                <Link
                                    href={href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
                                        active
                                            ? 'bg-accent-soft text-ink shadow-sm'
                                            : 'text-white/60 hover:text-white'
                                    }`}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Desktop CTA */}
                <Link
                    href="/contact"
                    className="group hidden shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-5 py-2.5 text-sm font-semibold text-ink transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:inline-flex"
                >
                    Let&apos;s Talk
                    <HiArrowNarrowRight
                        aria-hidden="true"
                        className="-rotate-45 text-base transition-transform duration-200 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                </Link>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-white/80 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:hidden"
                >
                    {open ? <HiX /> : <HiMenuAlt3 />}
                </button>
            </nav>

            {/* Mobile menu */}
            <div
                id="mobile-menu"
                inert={!open}
                aria-hidden={!open}
                className={`mx-auto grid max-w-[1240px] overflow-hidden transition-all duration-300 ease-out-quint lg:hidden ${
                    open
                        ? 'mt-3 grid-rows-[1fr] opacity-100'
                        : 'mt-0 grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <ul className="flex flex-col gap-1 rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-lg shadow-black/20 backdrop-blur-xl">
                        {links.map(({ label, href }) => {
                            const active = isActive(href);
                            return (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        onClick={() => setOpen(false)}
                                        aria-current={active ? 'page' : undefined}
                                        className={`block rounded-full px-4 py-3 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
                                            active
                                                ? 'bg-accent-soft text-ink'
                                                : 'text-white/70 hover:bg-white/5 hover:text-accent-soft'
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                        <li className="mt-2 flex items-center gap-3 px-3 pt-3">
                            {socials.map(({ label, href, Icon, ariaLabel, title }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={ariaLabel ?? label}
                                    title={title}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-accent-soft hover:bg-accent-soft hover:text-ink"
                                >
                                    <Icon className="text-lg" />
                                </a>
                            ))}
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
