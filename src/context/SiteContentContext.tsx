import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { fetchSiteContent, isSanityConfigured } from "../lib/sanity";
import type { CmsPage, CmsSection, SiteSettings } from "../lib/sanity";

import { profilePages, profileSettings } from "../data/companyProfile";

type SiteContentValue = {
  pages: Record<string, CmsPage>;
  settings?: SiteSettings;
  isLoading: boolean;
};

const SiteContentContext = createContext<SiteContentValue | undefined>(undefined);

export const SiteContentProvider = ({ children }: { children: ReactNode }) => {
  const [pages, setPages] = useState<Record<string, CmsPage>>({});
  const [settings, setSettings] = useState<SiteSettings>();
  const [isLoading, setIsLoading] = useState(isSanityConfigured);

  useEffect(() => {
    if (!isSanityConfigured) return;
    let active = true;
    let requestInFlight = false;

    const refresh = async () => {
      if (requestInFlight) return;
      requestInFlight = true;
      try {
        const result = await fetchSiteContent();
        if (!active) return;
        setPages(Object.fromEntries(result.pages.map((page) => [page.pageKey, page])));
        setSettings(result.settings);
      } catch (error) {
        console.error("Could not load website content from Sanity.", error);
      } finally {
        requestInFlight = false;
        if (active) setIsLoading(false);
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    void refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    const timer = window.setInterval(refresh, 30_000);

    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      window.clearInterval(timer);
    };
  }, []);

  const value = useMemo(() => {
    const mergedPages = { ...pages };
    for (const profile of profilePages) {
      const cmsPage = pages[profile.pageKey];
      const sections = new Map(cmsPage?.sections?.map((section) => [section.key, section]));
      for (const section of profile.sections ?? []) {
        sections.set(section.key, { ...sections.get(section.key), ...section });
      }
      mergedPages[profile.pageKey] = {
        ...cmsPage,
        ...profile,
        hero: { ...cmsPage?.hero, ...profile.hero },
        sections: [...sections.values()],
      };
    }
    return { pages: mergedPages, settings: { ...settings, ...profileSettings }, isLoading };
  }, [pages, settings, isLoading]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSiteContent = () => {
  const context = useContext(SiteContentContext);
  if (!context) throw new Error("useSiteContent must be used inside SiteContentProvider");
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCmsPage = (pageKey: string) => useSiteContent().pages[pageKey];

// eslint-disable-next-line react-refresh/only-export-components
export const findCmsSection = (page: CmsPage | undefined, key: string): CmsSection | undefined =>
  page?.sections?.find((section) => section.key === key);
