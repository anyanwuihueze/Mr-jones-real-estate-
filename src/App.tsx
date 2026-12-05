import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AbiaStateSection } from './components/AbiaStateSection';
import { ContactSection } from './components/ContactSection';
import { DevelopmentPartnershipsSection } from './components/DevelopmentPartnershipsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { TransformationShowcase } from './components/TransformationShowcase';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  DEFAULT_ABIA_OPPORTUNITIES,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PROJECTS,
  PHOTO_ASSETS,
} from './data/companyData';
import {
  mergeProjectUpdates,
  type AbiaOpportunityItem,
  type GalleryItem,
  type ProjectRecord,
  type ProjectStageKey,
} from './utils/portfolio';

const STORAGE_KEY = 'mega_ej_portfolio_state_v1';

interface PersistedPortfolioState {
  projectOverrides: Record<string, Partial<ProjectRecord>>;
  galleryImageOverrides: Record<string, string>;
  transformationOverrides?: Partial<Record<ProjectStageKey, string>>;
  abiaOpportunities?: AbiaOpportunityItem[];
}

export default function App() {
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [transformationStages, setTransformationStages] = useState({
    before: PHOTO_ASSETS.beforeSite,
    during: PHOTO_ASSETS.duringFrame,
    completed: PHOTO_ASSETS.afterDuplex,
  });
  const [isCustomTransformation, setIsCustomTransformation] = useState(false);
  const [abiaOpportunities, setAbiaOpportunities] = useState<AbiaOpportunityItem[]>(
    DEFAULT_ABIA_OPPORTUNITIES
  );
  const [enquiryTopic, setEnquiryTopic] = useState<string | undefined>(undefined);

  const applyPersistedState = (state: PersistedPortfolioState) => {
    if (state.projectOverrides) {
      setProjects(mergeProjectUpdates(DEFAULT_PROJECTS, state.projectOverrides));
    }
    if (state.galleryImageOverrides) {
      setGalleryItems(
        DEFAULT_GALLERY_ITEMS.map((item) =>
          state.galleryImageOverrides[item.id]
            ? {
                ...item,
                imageUrl: state.galleryImageOverrides[item.id],
                isIllustrative: false,
              }
            : item
        )
      );
    }
    if (state.transformationOverrides && Object.keys(state.transformationOverrides).length > 0) {
      setTransformationStages({
        before: state.transformationOverrides.before || PHOTO_ASSETS.beforeSite,
        during: state.transformationOverrides.during || PHOTO_ASSETS.duringFrame,
        completed: state.transformationOverrides.completed || PHOTO_ASSETS.afterDuplex,
      });
      setIsCustomTransformation(true);
    }
    if (Array.isArray(state.abiaOpportunities)) {
      setAbiaOpportunities(state.abiaOpportunities);
    }
  };

  useEffect(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        applyPersistedState(JSON.parse(cached) as PersistedPortfolioState);
      }
    } catch {
      // Ignore storage parse failure
    }

    fetch('/api/portfolio-state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.ok && data.state) {
          applyPersistedState(data.state as PersistedPortfolioState);
        }
      })
      .catch(() => {
        // Offline / PWA mode uses localStorage
      });
  }, []);

  const persistState = (next: {
    nextProjects?: ProjectRecord[];
    nextGallery?: GalleryItem[];
    nextTransformation?: { before: string; during: string; completed: string };
    nextCustomTrans?: boolean;
    nextOpportunities?: AbiaOpportunityItem[];
  }) => {
    const targetProjects = next.nextProjects ?? projects;
    const targetGallery = next.nextGallery ?? galleryItems;
    const targetTrans = next.nextTransformation ?? transformationStages;
    const targetCustomTrans = next.nextCustomTrans ?? isCustomTransformation;
    const targetOpps = next.nextOpportunities ?? abiaOpportunities;

    const projectOverrides: Record<string, Partial<ProjectRecord>> = {};
    targetProjects.forEach((proj) => {
      projectOverrides[proj.id] = proj;
    });

    const galleryImageOverrides: Record<string, string> = {};
    targetGallery.forEach((item) => {
      if (!item.isIllustrative) {
        galleryImageOverrides[item.id] = item.imageUrl;
      }
    });

    const payload: PersistedPortfolioState = {
      projectOverrides,
      galleryImageOverrides,
      transformationOverrides: targetCustomTrans ? targetTrans : undefined,
      abiaOpportunities: targetOpps,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota warnings
    }

    fetch('/api/portfolio-state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Safe offline ignore
    });
  };

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setEnquiryTopic(topic);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateProject = (projectId: string, updated: ProjectRecord) => {
    const nextProjects = projects.map((p) => (p.id === projectId ? updated : p));
    setProjects(nextProjects);
    persistState({ nextProjects });
  };

  const handleReplaceGalleryImage = (itemId: string, dataUrl: string) => {
    const nextGallery = galleryItems.map((item) =>
      item.id === itemId ? { ...item, imageUrl: dataUrl, isIllustrative: false } : item
    );
    setGalleryItems(nextGallery);
    persistState({ nextGallery });
  };

  const handleUploadTransformationStage = (stage: ProjectStageKey, dataUrl: string) => {
    const nextTransformation = { ...transformationStages, [stage]: dataUrl };
    setTransformationStages(nextTransformation);
    setIsCustomTransformation(true);
    persistState({ nextTransformation, nextCustomTrans: true });
  };

  const handleResetTransformation = () => {
    const defaults = {
      before: PHOTO_ASSETS.beforeSite,
      during: PHOTO_ASSETS.duringFrame,
      completed: PHOTO_ASSETS.afterDuplex,
    };
    setTransformationStages(defaults);
    setIsCustomTransformation(false);
    persistState({ nextTransformation: defaults, nextCustomTrans: false });
  };

  const handleAddAbiaOpportunity = (item: AbiaOpportunityItem) => {
    const nextOpportunities = [item, ...abiaOpportunities];
    setAbiaOpportunities(nextOpportunities);
    persistState({ nextOpportunities });
  };

  const handleRemoveAbiaOpportunity = (id: string) => {
    const nextOpportunities = abiaOpportunities.filter((item) => item.id !== id);
    setAbiaOpportunities(nextOpportunities);
    persistState({ nextOpportunities });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1F2937]">
      <Navbar onDiscussProject={() => scrollToContact()} />

      <main>
        <HeroSection
          onDiscussProject={() => scrollToContact()}
          onExploreProjects={scrollToProjects}
        />

        <AboutSection />

        <TransformationShowcase
          stages={transformationStages}
          isCustom={isCustomTransformation}
          onUploadStageImage={handleUploadTransformationStage}
          onResetStages={handleResetTransformation}
        />

        <ServicesSection onSelectService={(serviceTitle) => scrollToContact(serviceTitle)} />

        <WhyChooseSection />

        <ProjectsSection
          projects={projects}
          onUpdateProject={handleUpdateProject}
          onEnquireProject={(title) => scrollToContact(`Project Enquiry: ${title}`)}
        />

        <DevelopmentPartnershipsSection
          onEnquire={() => scrollToContact('Development & Investment Partnership')}
        />

        <AbiaStateSection
          opportunities={abiaOpportunities}
          onAddOpportunity={handleAddAbiaOpportunity}
          onRemoveOpportunity={handleRemoveAbiaOpportunity}
          onDiscussAbiaProject={() => scrollToContact('Abia State')}
        />

        <GallerySection
          items={galleryItems}
          onReplaceGalleryImage={handleReplaceGalleryImage}
        />

        <ContactSection preselectedTopic={enquiryTopic} />
      </main>

      <Footer />
      <OfflineIndicator />
    </div>
  );
}
