"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Clock3,
  Compass,
  Dice5,
  Grid2X2,
  Heart,
  Home,
  Layers3,
  Menu,
  MessageCircle,
  NotebookTabs,
  PhoneCall,
  Search,
  Sparkles,
  Target,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  categories,
  Concept,
  concepts,
  type Category,
} from "@/data/concepts";

type View = "home" | "concepts" | "quick" | "favorites" | "categories";

const categoryStyles: Record<Category, string> = {
  Stratégie: "border-sky-200 bg-sky-50 text-sky-800",
  Prospection: "border-emerald-200 bg-emerald-50 text-emerald-800",
  Communication: "border-rose-200 bg-rose-50 text-rose-800",
  Outils: "border-amber-200 bg-amber-50 text-amber-800",
  IA: "border-violet-200 bg-violet-50 text-violet-800",
  Mémo: "border-slate-200 bg-slate-50 text-slate-700",
};

const cardStyles: Record<Category, string> = {
  Stratégie: "border-sky-100 bg-sky-50/60 shadow-sky-100/70",
  Prospection: "border-emerald-100 bg-emerald-50/60 shadow-emerald-100/70",
  Communication: "border-rose-100 bg-rose-50/60 shadow-rose-100/70",
  Outils: "border-amber-100 bg-amber-50/70 shadow-amber-100/70",
  IA: "border-violet-100 bg-violet-50/60 shadow-violet-100/70",
  Mémo: "border-slate-200 bg-slate-50/80 shadow-slate-200/60",
};

const iconStyles: Record<Category, string> = {
  Stratégie: "bg-sky-100 text-sky-700",
  Prospection: "bg-emerald-100 text-emerald-700",
  Communication: "bg-rose-100 text-rose-700",
  Outils: "bg-amber-100 text-amber-700",
  IA: "bg-violet-100 text-violet-700",
  Mémo: "bg-slate-100 text-slate-700",
};

const categoryIcons: Record<Category, React.ElementType> = {
  Stratégie: Target,
  Prospection: PhoneCall,
  Communication: MessageCircle,
  Outils: Wrench,
  IA: Bot,
  Mémo: NotebookTabs,
};

const navItems: { id: View; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Accueil", icon: Home },
  { id: "concepts", label: "Tous les concepts", icon: Grid2X2 },
  { id: "quick", label: "Révision rapide", icon: Sparkles },
  { id: "favorites", label: "Favoris", icon: Heart },
  { id: "categories", label: "Catégories", icon: Layers3 },
];

export function SalesDeck() {
  const [view, setView] = useState<View>("home");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | "Tous">("Tous");
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStoredIds("iconoclass:favorites"),
  );
  const [reviewedIds, setReviewedIds] = useState<string[]>(() =>
    readStoredIds("iconoclass:reviewed"),
  );

  useEffect(() => {
    localStorage.setItem("iconoclass:favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem("iconoclass:reviewed", JSON.stringify(reviewedIds));
  }, [reviewedIds]);

  const filteredConcepts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return concepts
      .map((concept, index) => ({ concept, index }))
      .filter(({ concept }) => {
        const matchesCategory =
          activeCategory === "Tous" || concept.category === activeCategory;
        const matchesView =
          view !== "favorites" || favoriteIds.includes(concept.id);
        const matchesQuery =
          normalizedQuery.length === 0 ||
          [
            concept.title,
            concept.category,
            concept.summary,
            concept.takeaway,
            concept.scan.flashBack,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);

        return matchesCategory && matchesView && matchesQuery;
      });
  }, [activeCategory, favoriteIds, query, view]);

  const selectedConcept =
    selectedIndex === null ? null : concepts[selectedIndex] ?? concepts[0];
  const reviewedPercent = Math.round((reviewedIds.length / concepts.length) * 100);
  const recentConcepts = concepts.slice(0, 4).map((concept, index) => ({
    concept,
    index,
  }));

  function selectConcept(index: number) {
    setSelectedIndex(index);
    setMobileMenuOpen(false);
  }

  function goToRelativeConcept(direction: -1 | 1) {
    setSelectedIndex((currentIndex) => {
      const index = currentIndex ?? 0;
      return (index + direction + concepts.length) % concepts.length;
    });
  }

  function openRandomConcept() {
    const nextIndex = Math.floor(Math.random() * concepts.length);
    selectConcept(nextIndex);
  }

  function toggleFavorite(id: string) {
    setFavoriteIds((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }

  function toggleReviewed(id: string) {
    setReviewedIds((current) =>
      current.includes(id)
        ? current.filter((reviewedId) => reviewedId !== id)
        : [...current, id],
    );
  }

  function navigate(nextView: View) {
    setView(nextView);
    setSelectedIndex(null);
    setMobileMenuOpen(false);
    if (nextView !== "favorites") {
      setActiveCategory("Tous");
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-slate-950">
      <MobileTopbar onOpenMenu={() => setMobileMenuOpen(true)} />
      <AnimatePresence>
        {mobileMenuOpen ? (
          <MobileMenu
            view={view}
            onNavigate={navigate}
            onClose={() => setMobileMenuOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <div className="mx-auto flex w-full max-w-7xl lg:min-h-screen">
        <Sidebar view={view} onNavigate={navigate} />

        <section className="w-full px-4 pb-8 pt-4 sm:px-6 lg:ml-72 lg:px-8 lg:py-8">
          <AnimatePresence mode="wait">
            {selectedConcept && selectedIndex !== null ? (
              <ConceptSheet
                key={selectedConcept.id}
                concept={selectedConcept}
                position={selectedIndex + 1}
                total={concepts.length}
                isFavorite={favoriteIds.includes(selectedConcept.id)}
                isReviewed={reviewedIds.includes(selectedConcept.id)}
                reviewedPercent={reviewedPercent}
                onBack={() => setSelectedIndex(null)}
                onPrevious={() => goToRelativeConcept(-1)}
                onNext={() => goToRelativeConcept(1)}
                onToggleFavorite={() => toggleFavorite(selectedConcept.id)}
                onToggleReviewed={() => toggleReviewed(selectedConcept.id)}
                onRandom={openRandomConcept}
              />
            ) : view === "home" ? (
              <HomeView
                key="home"
                reviewedPercent={reviewedPercent}
                favoriteCount={favoriteIds.length}
                reviewedCount={reviewedIds.length}
                recentConcepts={recentConcepts}
                onOpenConcept={selectConcept}
                onRandom={openRandomConcept}
                onNavigate={navigate}
              />
            ) : view === "categories" ? (
              <CategoriesView
                key="categories"
                onSelectCategory={(category) => {
                  setActiveCategory(category);
                  setView("concepts");
                }}
              />
            ) : (
              <ConceptListView
                key={view}
                title={view === "quick" ? "Révision rapide" : view === "favorites" ? "Favoris" : "Tous les concepts"}
                subtitle={
                  view === "quick"
                    ? "Parcourez les notions en mode léger, puis ouvrez une fiche au hasard si besoin."
                    : view === "favorites"
                      ? "Vos notions sauvegardées pour réviser en priorité."
                      : "Recherchez, filtrez et ouvrez une notion à réviser."
                }
                view={view}
                query={query}
                activeCategory={activeCategory}
                filteredConcepts={filteredConcepts}
                reviewedIds={reviewedIds}
                favoriteIds={favoriteIds}
                onQueryChange={setQuery}
                onCategoryChange={setActiveCategory}
                onOpenConcept={selectConcept}
                onRandom={openRandomConcept}
              />
            )}
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}

function HomeView({
  reviewedPercent,
  favoriteCount,
  reviewedCount,
  recentConcepts,
  onOpenConcept,
  onRandom,
  onNavigate,
}: {
  reviewedPercent: number;
  favoriteCount: number;
  reviewedCount: number;
  recentConcepts: { concept: Concept; index: number }[];
  onOpenConcept: (index: number) => void;
  onRandom: () => void;
  onNavigate: (view: View) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22 }}
      className="mx-auto max-w-5xl space-y-6"
    >
      <section className="overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-slate-200/70 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-800">
              <Sparkles className="size-4" aria-hidden="true" />
              Mini-app de révision premium
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Révisez vos concepts commerciaux avec deux niveaux de lecture.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Une expérience douce, rapide et lisible pour préparer un rendez-vous,
              renforcer vos réflexes et revenir sur les notions clés.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate("concepts")}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5"
              >
                Reprendre la révision
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onRandom}
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
              >
                <Dice5 className="size-4" aria-hidden="true" />
                Concept aléatoire
              </button>
            </div>
          </div>

          <ProgressCard
            reviewedPercent={reviewedPercent}
            reviewedCount={reviewedCount}
            favoriteCount={favoriteCount}
          />
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Concepts" value={concepts.length.toString()} />
        <StatCard label="Catégories" value={categories.length.toString()} />
        <StatCard label="Révisés" value={`${reviewedPercent}%`} />
      </div>

      <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <Panel title="Concepts récents">
          <div className="grid gap-3">
            {recentConcepts.map(({ concept, index }) => (
              <CompactConceptRow
                key={concept.id}
                concept={concept}
                onClick={() => onOpenConcept(index)}
              />
            ))}
          </div>
        </Panel>

        <Panel title="Catégories visuelles">
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const count = concepts.filter(
                (concept) => concept.category === category,
              ).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onNavigate("concepts");
                  }}
                  className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className={`flex size-10 items-center justify-center rounded-xl ${iconStyles[category]}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-slate-950">
                    {category}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{count} notions</p>
                </button>
              );
            })}
          </div>
        </Panel>
      </section>
    </motion.div>
  );
}

function ConceptListView({
  title,
  subtitle,
  view,
  query,
  activeCategory,
  filteredConcepts,
  reviewedIds,
  favoriteIds,
  onQueryChange,
  onCategoryChange,
  onOpenConcept,
  onRandom,
}: {
  title: string;
  subtitle: string;
  view: View;
  query: string;
  activeCategory: Category | "Tous";
  filteredConcepts: { concept: Concept; index: number }[];
  reviewedIds: string[];
  favoriteIds: string[];
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: Category | "Tous") => void;
  onOpenConcept: (index: number) => void;
  onRandom: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-5xl"
    >
      <header className="mb-5 rounded-[1.35rem] border border-white/80 bg-white/75 p-4 shadow-lg shadow-slate-200/60 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onRandom}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
          >
            <Dice5 className="size-4" aria-hidden="true" />
            Aléatoire
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white px-3 shadow-sm">
          <div className="flex h-11 items-center gap-2">
            <Search className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Rechercher une notion..."
              className="h-full w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {view !== "favorites" ? (
          <nav className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {(["Tous", ...categories] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-sky-200 bg-sky-50 text-sky-800"
                    : "border-slate-200 bg-white/70 text-slate-600 hover:bg-white"
                }`}
              >
                {category}
              </button>
            ))}
          </nav>
        ) : null}
      </header>

      <section className="grid gap-3 sm:grid-cols-2">
        {filteredConcepts.map(({ concept, index }, visibleIndex) => (
          <ConceptCard
            key={concept.id}
            concept={concept}
            visibleIndex={visibleIndex}
            isFavorite={favoriteIds.includes(concept.id)}
            isReviewed={reviewedIds.includes(concept.id)}
            onClick={() => onOpenConcept(index)}
          />
        ))}
      </section>

      {filteredConcepts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white/85 p-5 text-sm leading-6 text-slate-600">
          Aucune notion à afficher pour le moment.
        </div>
      ) : null}
    </motion.div>
  );
}

function CategoriesView({
  onSelectCategory,
}: {
  onSelectCategory: (category: Category) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-5xl"
    >
      <header className="mb-5">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Catégories
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Choisissez un thème pour concentrer votre session de révision.
        </p>
      </header>
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = categoryIcons[category];
          const count = concepts.filter(
            (concept) => concept.category === category,
          ).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`rounded-3xl border p-5 text-left shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl ${cardStyles[category]}`}
            >
              <span
                className={`flex size-12 items-center justify-center rounded-2xl ${iconStyles[category]}`}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-slate-950">
                {category}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{count} concepts</p>
            </button>
          );
        })}
      </section>
    </motion.div>
  );
}

function ConceptCard({
  concept,
  visibleIndex,
  isFavorite,
  isReviewed,
  onClick,
}: {
  concept: Concept;
  visibleIndex: number;
  isFavorite: boolean;
  isReviewed: boolean;
  onClick: () => void;
}) {
  const Icon = categoryIcons[concept.category];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 10, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, delay: Math.min(visibleIndex * 0.018, 0.12) }}
      className={`group rounded-3xl border p-4 text-left shadow-lg transition hover:bg-white hover:shadow-xl ${cardStyles[concept.category]}`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${iconStyles[concept.category]}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className={categoryStyles[concept.category]}>
              {concept.category}
            </Badge>
            {isReviewed ? <StatusPill icon={Check} label="Révisé" /> : null}
            {isFavorite ? <StatusPill icon={Heart} label="Favori" /> : null}
          </div>
          <h2 className="text-lg font-semibold leading-6 text-slate-950">
            {concept.title}
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
            {concept.summary}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Clock3 className="size-3" aria-hidden="true" />
              {concept.timeToReview}
            </span>
            <ArrowRight
              className="size-4 transition group-hover:translate-x-0.5 group-hover:text-sky-600"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function ConceptSheet({
  concept,
  position,
  total,
  isFavorite,
  isReviewed,
  reviewedPercent,
  onBack,
  onPrevious,
  onNext,
  onToggleFavorite,
  onToggleReviewed,
  onRandom,
}: {
  concept: Concept;
  position: number;
  total: number;
  isFavorite: boolean;
  isReviewed: boolean;
  reviewedPercent: number;
  onBack: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggleFavorite: () => void;
  onToggleReviewed: () => void;
  onRandom: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-5xl"
    >
      <div className="sticky top-14 z-10 -mx-4 border-b border-slate-200/80 bg-[#f5f2eb]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:mx-0 lg:rounded-b-2xl lg:border-x">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Retour
          </button>
          <div className="flex items-center gap-2">
            <IconButton label="Concept aléatoire" onClick={onRandom}>
              <Dice5 className="size-4" aria-hidden="true" />
            </IconButton>
            <IconButton label="Favori" onClick={onToggleFavorite} active={isFavorite}>
              <Heart className="size-4" aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </div>

      <header className="py-5 sm:py-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge className={categoryStyles[concept.category]}>
            {concept.category}
          </Badge>
          <span className="rounded-md border border-slate-200 bg-white/70 px-2 py-1 text-xs text-slate-500">
            {concept.timeToReview}
          </span>
          <span className="rounded-md border border-slate-200 bg-white/70 px-2 py-1 text-xs text-slate-500">
            {concept.level}
          </span>
        </div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
          {concept.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          {concept.takeaway}
        </p>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Progression générale</span>
            <span>
              {position}/{total} · {reviewedPercent}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full rounded-full bg-sky-500"
              initial={false}
              animate={{ width: `${reviewedPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <div>
          <p className="text-sm font-medium text-sky-700">
            Deux niveaux de lecture
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
            Choisissez votre rythme
          </h2>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2">
          <article className="flex h-full flex-col rounded-[1.4rem] border border-slate-200/80 bg-white/95 p-5 shadow-xl shadow-slate-200/70">
            <ReadingCardTitle
              label="Projet A"
              title="Comprendre"
              subtitle="Fiche détaillée courte"
            />
            <div className="mt-5 flex-1">
              <p className="text-sm leading-6 text-slate-700">
                {concept.detailed.objective}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {concept.detailed.whyItMatters}
              </p>

              <h3 className="mt-5 text-sm font-semibold text-slate-950">
                Points clés
              </h3>
              <ul className="mt-3 space-y-3">
                {concept.detailed.method.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-slate-700"
                  >
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-xs font-medium uppercase text-slate-500">
                  Exemple terrain
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {concept.detailed.example}
                </p>
              </div>
            </div>
          </article>

          <article className="flex h-full flex-col rounded-[1.4rem] border border-sky-200 bg-sky-50/80 p-5 shadow-xl shadow-sky-100">
            <ReadingCardTitle
              label="Projet B"
              title="Réviser vite"
              subtitle="Fiche ultra scannable"
            />

            <div className="mt-5 grid flex-1 content-start gap-3">
              <MiniBlock label="Version très courte" value={concept.summary} />
              <MiniBlock label="À retenir" value={concept.scan.flashBack} strong />
              <div className="rounded-2xl border border-sky-100 bg-white/75 p-4">
                <p className="text-xs font-medium uppercase text-slate-500">
                  Mots-clés
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {concept.scan.checklist.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              <MiniBlock label="Lecture 20 secondes" value={concept.scan.script} />
            </div>
          </article>
        </div>
      </section>

      <nav className="mt-5 grid grid-cols-2 gap-3 pb-6 sm:grid-cols-3">
        <button
          type="button"
          onClick={onPrevious}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 text-sm font-medium text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Précédente
        </button>
        <button
          type="button"
          onClick={onToggleReviewed}
          className={`col-span-2 flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold shadow-sm transition sm:col-span-1 ${
            isReviewed
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white/90 text-slate-700 hover:border-emerald-200 hover:text-emerald-700"
          }`}
        >
          <Check className="size-4" aria-hidden="true" />
          {isReviewed ? "Révisé" : "Marquer révisé"}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 text-sm font-medium text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
        >
          Suivante
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </nav>
    </motion.div>
  );
}

function Sidebar({
  view,
  onNavigate,
}: {
  view: View;
  onNavigate: (view: View) => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200/80 bg-white/55 p-5 backdrop-blur-xl lg:block">
      <div className="flex h-full flex-col">
        <div className="rounded-3xl border border-white/80 bg-white/80 p-4 shadow-lg shadow-slate-200/70">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <Compass className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-slate-950">Iconoclass</p>
              <p className="text-xs text-slate-500">Sales Deck</p>
            </div>
          </div>
        </div>

        <nav className="mt-5 space-y-1">
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={view === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
}

function MobileTopbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#f5f2eb]/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-950">Iconoclass</p>
          <p className="text-xs text-slate-500">Sales Deck</p>
        </div>
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 shadow-sm"
          aria-label="Ouvrir le menu"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function MobileMenu({
  view,
  onNavigate,
  onClose,
}: {
  view: View;
  onNavigate: (view: View) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-sm lg:hidden"
    >
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-80 max-w-[86vw] bg-[#f8f5ee] p-4 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-950">Iconoclass</p>
            <p className="text-xs text-slate-500">Navigation</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
            aria-label="Fermer le menu"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={view === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </nav>
      </motion.aside>
    </motion.div>
  );
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: { id: View; label: string; icon: React.ElementType };
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-sm font-medium transition ${
        active
          ? "bg-slate-950 text-white shadow-lg shadow-slate-300"
          : "text-slate-600 hover:bg-white/80 hover:text-slate-950"
      }`}
    >
      <Icon className="size-4" aria-hidden="true" />
      {item.label}
    </button>
  );
}

function ProgressCard({
  reviewedPercent,
  reviewedCount,
  favoriteCount,
}: {
  reviewedPercent: number;
  reviewedCount: number;
  favoriteCount: number;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-[#f8f5ee] p-5 shadow-inner">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-950">Progression</p>
        <span className="text-sm font-semibold text-sky-700">
          {reviewedPercent}%
        </span>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
        <motion.div
          className="h-full rounded-full bg-sky-500"
          initial={{ width: 0 }}
          animate={{ width: `${reviewedPercent}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <MiniStat label="Révisés" value={reviewedCount.toString()} />
        <MiniStat label="Favoris" value={favoriteCount.toString()} />
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.35rem] border border-white/80 bg-white/75 p-4 shadow-lg shadow-slate-200/60 sm:p-5">
      <h2 className="mb-4 text-lg font-semibold text-slate-950">{title}</h2>
      {children}
    </section>
  );
}

function CompactConceptRow({
  concept,
  onClick,
}: {
  concept: Concept;
  onClick: () => void;
}) {
  const Icon = categoryIcons[concept.category];

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3 text-left transition hover:border-sky-200 hover:shadow-sm"
    >
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${iconStyles[concept.category]}`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-950">
          {concept.title}
        </p>
        <p className="truncate text-xs text-slate-500">{concept.category}</p>
      </div>
    </button>
  );
}

function ReadingCardTitle({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
        <Layers3 className="size-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-medium uppercase text-slate-500">{label}</p>
        <h3 className="mt-1 text-2xl font-semibold leading-7 text-slate-950">
          {title}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}

function MiniBlock({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white/75 p-4">
      <p className="text-xs font-medium uppercase text-slate-500">{label}</p>
      <p
        className={`mt-2 text-sm leading-6 ${
          strong ? "font-semibold text-slate-950" : "text-slate-700"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/80 bg-white/75 p-5 shadow-lg shadow-slate-200/60">
      <p className="text-3xl font-semibold text-slate-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/80 p-3">
      <p className="text-xl font-semibold text-slate-950">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

function StatusPill({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-white/80 bg-white/65 px-2 py-1 text-xs font-medium text-slate-600">
      <Icon className="size-3" aria-hidden="true" />
      {label}
    </span>
  );
}

function IconButton({
  label,
  onClick,
  active = false,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex size-10 items-center justify-center rounded-xl border shadow-sm transition ${
        active
          ? "border-rose-200 bg-rose-50 text-rose-700"
          : "border-slate-200 bg-white/85 text-slate-700 hover:border-sky-200 hover:text-sky-700"
      }`}
    >
      {children}
    </button>
  );
}

function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <span className={`rounded-md border px-2 py-1 text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

function readStoredIds(key: string) {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    const parsedValue = storedValue ? JSON.parse(storedValue) : [];
    return Array.isArray(parsedValue)
      ? parsedValue.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}
