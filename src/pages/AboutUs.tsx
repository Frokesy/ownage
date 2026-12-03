import Footer from "../components/defaults/Footer";
import TopNav from "../components/defaults/TopNav";
import {
  ExpertiseIcon,
  MissionIcon,
  ValuesIcon,
  VisionIcon,
} from "../components/icons";
import { findCmsSection, useCmsPage } from "../context/SiteContentContext";
import ImageReveal from "../components/defaults/ImageReveal";
import MotionIn from "../components/defaults/MotionIn";
import { motion, useReducedMotion } from "framer-motion";

const AboutUs = () => {
  const prefersReducedMotion = useReducedMotion();
  const page = useCmsPage("about");
  const intro = findCmsSection(page, "intro");
  const principles = findCmsSection(page, "principles");
  const story = findCmsSection(page, "story");
  const principleIcons = [<MissionIcon />, <VisionIcon />, <ExpertiseIcon />, <ValuesIcon />];
  const items = (principles?.items ?? []).map((item, index) => ({
    id: item._key || index,
    icon: principleIcons[index % principleIcons.length],
    title: item.title,
    subtext: item.text,
  }));
  const introImages = intro?.images || [];
  const storyImages = story?.images || [];
  return (
    <div className="min-h-screen bg-white">
      <header className="flex justify-center px-4 py-6">
        <TopNav />
      </header>

      <div className="flex flex-col items-center justify-center space-y-3 px-5 py-10 text-center sm:py-14 lg:py-20">
        <MotionIn effect="zoom">
          <h1 className="lexend text-[38px] font-bold leading-tight sm:text-[50px]">
            {page?.hero?.title || <>About <span className="text-purple-20">Us</span></>}
          </h1>
        </MotionIn>
        <MotionIn effect="up" delay={0.12}>
          <p className="max-w-xl text-[16px] leading-7 text-[#0E2824] sm:text-[18px] lg:text-[22px]">
            {page?.hero?.subtitle || "We're building more than properties—we are building legacies."}
          </p>
        </MotionIn>
      </div>

      <main>
        <section className="mx-auto mt-8 flex w-[90%] max-w-7xl flex-col items-center justify-between gap-10 sm:mt-12 lg:mt-20 lg:flex-row lg:gap-12">
          <ImageReveal direction="left" className="w-full space-y-3 sm:space-y-4 lg:w-[50%]">
            <img
              src={introImages[0]?.url || "/about/img-one.png"}
              alt={introImages[0]?.alt || "Ownage Group development"}
              className="micro-image h-[260px] w-full rounded-xl object-cover sm:h-auto"
            />
            <div className="flex gap-3 sm:gap-5">
              <img
                src={introImages[1]?.url || "/about/img-two.png"}
                alt={introImages[1]?.alt || "Modern property exterior"}
                className="micro-image h-[150px] w-[40%] rounded-xl object-cover sm:h-auto"
              />
              <img
                src={introImages[2]?.url || "/about/img-three.png"}
                alt={introImages[2]?.alt || "Ownage residential development"}
                className="micro-image h-[150px] min-w-0 flex-1 rounded-xl object-cover sm:h-auto"
              />
            </div>
          </ImageReveal>

          <div className="space-y-5 lg:w-[50%] lg:space-y-8">
            <MotionIn effect="down">
              <h2 className="lexend lg:text-[18px] text-purple-20 font-semibold uppercase">
                {intro?.eyebrow || "About Ownage group"}
              </h2>
            </MotionIn>
            <MotionIn effect="up" delay={0.08}>
              <p className="text-[16px] leading-8 sm:text-[20px] lg:text-[24px] lg:leading-10">
                {intro?.body?.[0] || "Ownage Group is a real estate development company committed to creating exceptional spaces that inspire, connect and grow in value overtime."}
              </p>
            </MotionIn>
            <MotionIn effect="down" delay={0.16}>
              <p className="text-[16px] leading-7 sm:text-[18px] lg:text-[24px] lg:leading-10">
                {intro?.body?.[1] || "From strategic locations to quality construction, we build more than properties, we build lifestyles and secure futures."}
              </p>
            </MotionIn>
            <MotionIn effect="up" delay={0.24}>
              <p className="text-[16px] leading-7 sm:text-[18px] lg:text-[24px] lg:leading-10">
                {intro?.body?.[2] || "From our humble beginnings to the growing communities we've built today, our journey is driven by a simple belief: everyone deserves a place they are proud to call their own."}
              </p>
            </MotionIn>
          </div>
        </section>

        <section
          aria-label="Our core values"
          className="scrollbar-hide mx-auto my-14 flex w-[90%] max-w-7xl snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-5 sm:my-16 lg:my-20 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
        >
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: index % 2 === 0 ? 30 : -24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.015 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
              className="w-[84vw] max-w-[340px] shrink-0 snap-start space-y-4 rounded-xl bg-white p-5 shadow-md transition-shadow duration-300 hover:shadow-2xl sm:w-[320px] lg:w-auto lg:max-w-none"
            >
              <div aria-hidden="true">{item.icon}</div>
              <h2 className="lexend text-[20px] font-semibold uppercase lg:text-[24px]">
                {item.title}
              </h2>
              <p className="text-[14px] leading-6 text-[#383838]">
                {item.subtext}
              </p>
            </motion.article>
          ))}
        </section>

        <section className="bg-[#FCCB0714] py-12 lg:py-20">
          <div className="mx-auto flex w-[90%] max-w-7xl flex-col items-center justify-between gap-9 lg:flex-row lg:gap-12">
            <div className="space-y-4 lg:w-[50%]">
              <MotionIn effect="zoom">
                <h2 className="lexend lg:text-[18px] text-purple-20 font-semibold uppercase">
                  {story?.eyebrow || "Our Story"}
                </h2>
              </MotionIn>
              <MotionIn effect="up" delay={0.08}>
                <p className="text-[16px] leading-7 lg:text-[20px] lg:leading-8">
                  {story?.body?.[0] || "From a vision to impactful developments, Ownage Group was founded with a clear vision: to redefine real estate development by focusing on quality, integrity, and long-term value."}
                </p>
              </MotionIn>
              <MotionIn effect="down" delay={0.16}>
                <p className="text-[16px] leading-7 lg:text-[20px] lg:leading-8">
                  {story?.body?.[1] || "What started as a small team with big dreams has grown into a strong brand known for delivering quality properties in prime locations."}
                </p>
              </MotionIn>
              <MotionIn effect="up" delay={0.24}>
                <p className="text-[16px] leading-7 lg:text-[20px] lg:leading-8">
                  {story?.body?.[2] || "Today, we continue to push boundaries, raise standards, and create communities where people can truly thrive."}
                </p>
              </MotionIn>
            </div>

            <ImageReveal direction="right" className="flex w-full gap-3 sm:gap-4 lg:w-[50%]">
              <img
                src={storyImages[0]?.url || "/about/img-four.png"}
                alt={storyImages[0]?.alt || "A completed Ownage property"}
                className="micro-image h-[260px] min-w-0 flex-1 rounded-xl object-cover sm:h-auto"
              />
              <img
                src={storyImages[1]?.url || "/about/img-five.png"}
                alt={storyImages[1]?.alt || "An Ownage development site"}
                className="micro-image h-[260px] min-w-0 flex-1 rounded-xl object-cover sm:h-auto"
              />
            </ImageReveal>
          </div>
        </section>

      </main>

      <div className="lg:mt-20 mt-10">
        <Footer />
      </div>
    </div>
  );
};

export default AboutUs;
