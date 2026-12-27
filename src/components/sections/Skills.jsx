import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';

const SKILL_GALLERY_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Python & Flask', link: '#projects' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'React & Tailwind', link: '#projects' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'AI & Machine Learning', link: '#projects' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'SQL & Supabase', link: '#projects' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Git, n8n & Docker', link: '#projects' },
];

const Skills = () => {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills & Technologies"
        subtitle="Core technologies I use to design, build, and deploy full-stack and AI applications."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Animated Skills AccordionGallery */}
        <div className="lg:col-span-7">
          <AccordionGallery
            items={SKILL_GALLERY_ITEMS}
            defaultIndex={2}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#ffffff"
            overlayColor="#0b0b0c"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.5}
            tilt={8}
            stagger={0.06}
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
          />
        </div>

        {/* Right Side: Reserved for upcoming project-usage demonstration */}
        <div className="lg:col-span-5" />
      </div>
    </section>
  );
};

export default Skills;
