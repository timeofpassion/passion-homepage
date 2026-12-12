"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/nav";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  function closeNavigation() {
    setDrawerOpen(false);
    setOpenMenu(null);
  }

  function closeDrawer() {
    closeNavigation();
    burgerRef.current?.focus();
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    const handleOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        setOpenMenu(null);
        burgerRef.current?.focus();
      }
      if (event.key === "Tab") {
        const elements = Array.from(navRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []).filter((el) => el.getClientRects().length > 0);
        const first = elements[0];
        const last = elements.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => { if (desktop.matches) { setDrawerOpen(false); setOpenMenu(null); } };
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleResize);
    };
  }, [drawerOpen]);

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <Link href="/time" className={styles.brand} aria-label="열정의시간 홈">열정의시간</Link>
      <button ref={burgerRef} type="button" className={styles.burger} aria-label="메뉴 열기" aria-expanded={drawerOpen} aria-controls="site-navigation" onClick={() => setDrawerOpen(true)}>
        <span /><span /><span />
      </button>
      {drawerOpen && <button type="button" className={styles.backdrop} aria-label="메뉴 닫기" tabIndex={-1} onClick={closeDrawer} />}
      <div ref={navRef} id="site-navigation" className={`${styles.navigation} ${drawerOpen ? styles.open : ""}`} role={drawerOpen ? "dialog" : undefined} aria-modal={drawerOpen || undefined} aria-label={drawerOpen ? "모바일 메뉴" : undefined}>
        <button type="button" className={styles.close} aria-label="메뉴 닫기" onClick={closeDrawer}>✕</button>
        <nav className={styles.nav} aria-label="주 메뉴">
          {navItems.filter((item) => item.ready).map((item) => {
            if (!item.items && !item.groups) return (
              <Link key={item.href} href={item.href} onClick={closeNavigation}>{item.label}</Link>
            );
            const expanded = openMenu === item.href;
            const id = `nav-${item.href.split("/").at(-1)}`;
            return (
              <div key={item.href} className={styles.group} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu((current) => current === item.href ? null : current); }} onKeyDown={(event) => {
                if (event.key === "Escape" && expanded) {
                  event.preventDefault(); event.stopPropagation(); setOpenMenu(null);
                  event.currentTarget.querySelector<HTMLButtonElement>("button")?.focus();
                }
                if (event.key === "ArrowDown" && event.target === event.currentTarget.querySelector("button")) {
                  event.preventDefault(); setOpenMenu(item.href);
                  const group = event.currentTarget;
                  requestAnimationFrame(() => group.querySelector<HTMLAnchorElement>("a")?.focus());
                }
              }}>
                <button type="button" className={styles.toggle} aria-expanded={expanded} aria-controls={id} onClick={() => setOpenMenu(expanded ? null : item.href)}>{item.label} <span aria-hidden="true">▾</span></button>
                <div id={id} className={styles.dropdown} hidden={!expanded}>
                  {item.items?.filter((link) => link.ready).map((link) => <Link key={link.href} href={link.href} onClick={closeNavigation}>{link.label}</Link>)}
                  {item.groups?.map((group) => (
                    <div key={group.id} className={styles.mediaGroup}>
                      <p>{group.label}</p>
                      {group.items.map((link) => link.ready
                        ? <Link key={link.href} href={link.href} onClick={closeNavigation}>{link.label}</Link>
                        : <span key={link.href} className={styles.pending}>{link.label} <small>준비 중</small></span>)}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
