import { useState } from "react";
import { Link } from "react-router-dom";
import TopNav from "../components/defaults/TopNav";
import Footer from "../components/defaults/Footer";
import { CalendarIcon, SmallAvatarIcon } from "../components/icons";
import { blogCategories } from "../data/blog";
import BlogImage from "../components/blog/BlogImage";
import { useBlogPosts } from "../context/BlogContext";
import { useCmsPage } from "../context/SiteContentContext";
import ImageReveal from "../components/defaults/ImageReveal";
import MotionIn from "../components/defaults/MotionIn";
import { motion, useReducedMotion } from "framer-motion";

const SiteBlog = () => {
  const [activeCategory, setActiveCategory] = useState<string>(blogCategories[0]);
  const { posts: blogPosts, isLoading } = useBlogPosts();
  const page = useCmsPage("blog");
  const prefersReducedMotion = useReducedMotion();
  const visibleItems =
    activeCategory === blogCategories[0]
      ? blogPosts
      : blogPosts.filter((item) => item.category === activeCategory);

  const selectCategory = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="flex justify-center px-4 py-6">
        <TopNav />
      </header>

      <div className="flex flex-col items-center justify-center space-y-3 px-5 py-10 text-center sm:py-14 lg:py-20">
        <MotionIn effect="zoom">
          <h1 className="lexend text-[38px] font-bold leading-tight sm:text-[50px]">
            {page?.hero?.title || "Blog Articles"}
          </h1>
        </MotionIn>
        <MotionIn effect="up" delay={0.12}>
          <p className="max-w-xl text-[16px] leading-7 text-[#0E2824] sm:text-[18px] lg:text-[22px]">
            {page?.hero?.subtitle || "Perspectives and practical insights on real estate"}
          </p>
        </MotionIn>
      </div>

      <main className="mx-auto my-6 flex w-[90%] max-w-7xl flex-col gap-8 sm:my-12 lg:my-10 lg:gap-12">
        <MotionIn effect="left" className="md:hidden">
          <label
            htmlFor="blog-category"
            className="mb-2 block text-sm font-semibold text-purple-20"
          >
            Browse category
          </label>
          <select
            id="blog-category"
            value={activeCategory}
            onChange={(event) => selectCategory(event.target.value)}
            className="w-full rounded-xl border border-[#ccc] bg-white px-4 py-3 font-semibold outline-none focus:ring-2 focus:ring-purple-20"
          >
            {blogCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </MotionIn>

        <MotionIn effect="down" delay={0.1}>
        <div
          className="mx-auto hidden w-[70%] items-end justify-center md:flex"
          role="tablist"
          aria-label="Blog categories"
        >
          {blogCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(category)}
                className={`min-h-14 flex-1 border-b px-2 pb-3 text-center text-[13px] font-semibold transition-[color,border-color,border-width] duration-300 lg:text-[14px] ${isActive ? "border-b-4 border-purple-20 text-black" : "border-[#ccc] text-[#808080] hover:border-purple-20/50 hover:text-purple-20"}`}
              >
                {category}
              </button>
            );
          })}
        </div>
        </MotionIn>

        <p className="text-sm text-[#606060]" aria-live="polite">
          {isLoading
            ? "Loading articles…"
            : visibleItems.length
              ? `Showing ${visibleItems.length} ${visibleItems.length === 1 ? "article" : "articles"}`
              : "No articles to show yet."}
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {visibleItems.map((item, index) => {
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: index % 2 === 0 ? 30 : -24, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (index % 6) * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#ccc] bg-white p-3 transition-[box-shadow] duration-300 hover:shadow-xl motion-reduce:transition-none"
              >
                <ImageReveal direction={index % 2 === 0 ? "left" : "right"}>
                  <BlogImage
                    src={item.img}
                    alt={item.imageAlt || ""}
                    className="h-[210px] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-[232px]"
                  />
                </ImageReveal>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <div className="flex items-center gap-2">
                    <SmallAvatarIcon />
                    <span className="text-[12px] text-[#1E1E2F]">{item.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon />
                    <time
                      dateTime={item.publishedAt}
                      className="text-[12px] text-[#1E1E2F]"
                    >
                      {item.displayDate}
                    </time>
                  </div>
                </div>
                <MotionIn effect="zoom">
                  <h2 className="lexend mt-2 text-[19px] font-semibold leading-7 sm:text-[20px]">
                    {item.title}
                  </h2>
                </MotionIn>
                <MotionIn effect="up" delay={0.12} className="mt-auto self-start pt-6">
                  <Link
                    to={`/blog/${item.slug}`}
                    className="micro-nav-link font-semibold text-purple-20 transition-colors hover:text-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-20"
                  >
                    <span>Read Article</span>
                  </Link>
                </MotionIn>
              </motion.article>
            );
          })}
        </div>
      </main>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
};

export default SiteBlog;
