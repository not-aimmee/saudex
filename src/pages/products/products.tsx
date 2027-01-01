import { Fragment, useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  Image as ImageIcon,
  PackageOpen,
  Search,
  X,
} from "lucide-react";
import { SEO } from "../../components/SEO";
import categoryData from "./categories.json";

type Product = {
  id: string;
  name: string;
  category: string;
  brand?: string;
  description?: string;
  sku?: string;
  image?: string;
  sourcing?: boolean;
  origin?: string;
};

type CategoryConfig = {
  name: string;
  group?: string;
  image?: string;
};

const categoryConfig = categoryData as CategoryConfig[];
const PAGE_SIZE = 60;
const categoryImages = new Map(
  categoryConfig.map((item) => [item.name, item.image]),
);

function getPageNumbers(currentPage: number, pageCount: number) {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(pageCount - 1, currentPage + 1);

  if (start > 2) pages.push("ellipsis");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < pageCount - 1) pages.push("ellipsis");
  pages.push(pageCount);
  return pages;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [brandSearch, setBrandSearch] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [brandsOpen, setBrandsOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const deferredSearch = useDeferredValue(search.trim().toLowerCase());

  useEffect(() => {
    import("./products.json")
      .then((module) => {
        setProducts(module.default as Product[]);
        setLoadState("ready");
      })
      .catch(() => setLoadState("error"));
  }, []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    const firstImages = new Map<string, string>();

    products.forEach((product) => {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
      if (product.image && !firstImages.has(product.category)) {
        firstImages.set(product.category, product.image);
      }
    });

    const configuredNames = new Set(categoryConfig.map((item) => item.name));
    const configured = categoryConfig
      .filter((item) => counts.has(item.name))
      .map((item) => ({
        name: item.name,
        group: item.group || "Other",
        count: counts.get(item.name) ?? 0,
        image: item.image || firstImages.get(item.name) || "",
      }));
    const unconfigured = Array.from(counts)
      .filter(([name]) => !configuredNames.has(name))
      .map(([name, count]) => ({
        name,
        group: "Other",
        count,
        image: firstImages.get(name) || "",
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    return [...configured, ...unconfigured];
  }, [products]);

  const brands = useMemo(
    () =>
      Array.from(
        new Set(
          products
            .map((product) => product.brand)
            .filter((brand): brand is string => Boolean(brand)),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    [products],
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          !selectedCategory || product.category === selectedCategory;
        const matchesBrand =
          selectedBrands.length === 0 ||
          (product.brand ? selectedBrands.includes(product.brand) : false);
        const searchableText =
          `${product.name} ${product.category} ${product.brand ?? ""} ${product.description ?? ""} ${product.sku ?? ""}`.toLowerCase();
        const matchesSearch =
          deferredSearch.length === 0 ||
          searchableText.includes(deferredSearch);

        return matchesCategory && matchesBrand && matchesSearch;
      }),
    [products, deferredSearch, selectedBrands, selectedCategory],
  );

  const visibleCategories = useMemo(() => {
    if (!deferredSearch) return categories;
    const matchingCategoryNames = new Set(
      filteredProducts.map((product) => product.category),
    );
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(deferredSearch) ||
        matchingCategoryNames.has(category.name),
    );
  }, [categories, deferredSearch, filteredProducts]);

  const showProducts =
    selectedCategory !== null ||
    selectedBrands.length > 0 ||
    deferredSearch.length > 0;
  const pageCount = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [deferredSearch, selectedBrands, selectedCategory]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(null);
    setSelectedBrands([]);
  };

  const showAllCategories = () => {
    clearFilters();
    window.requestAnimationFrame(() => {
      document
        .getElementById("catalog-content")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const chooseCategory = (category: string) => {
    setSelectedCategory(category);
    setSearch("");
    window.requestAnimationFrame(() => {
      document
        .getElementById("catalog-content")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.requestAnimationFrame(() => {
      document
        .getElementById("catalog-content")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <SEO
        title="Logistics Products and Solutions | SAUDEX GLOBAL"
        description="Explore the Saudex Global product catalogue by category."
        canonical="https://saudexglobal.com/products/"
      />

      <main className="min-h-screen bg-white text-[#031926]">
        <div className="h-20 bg-[#031926]" aria-hidden="true" />

        <div className="mx-auto max-w-screen-2xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
          <h1 className="font-sentient text-4xl font-light tracking-[-0.025em] sm:text-5xl">
            Category
          </h1>

          <div className="mt-5 grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:gap-10">
            <aside className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-7rem)] lg:flex-col">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products"
                  className="h-11 w-full rounded-md border border-[#dce7e4] bg-white pl-3.5 pr-11 font-generalsans text-sm text-[#031926] outline-none transition placeholder:text-[#99aaa9] focus:border-[#468189] focus:ring-4 focus:ring-[#468189]/10"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#526b70] hover:bg-[#edf3f1]"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <Search
                    className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#031926]"
                    aria-hidden="true"
                  />
                )}
              </label>

              <div className="mt-4">
                <h2 className="border-b border-[#dce7e4] pb-3 font-generalsans text-sm font-medium">
                  Category
                </h2>
                <nav
                  className="max-h-72 overflow-y-auto py-2 pr-2 lg:max-h-[38vh]"
                  aria-label="Product categories"
                >
                  {categories.map((category, index) => (
                    <Fragment key={category.name}>
                      {category.group !== categories[index - 1]?.group && (
                        <h3 className="pb-1 pt-3 font-generalsans text-xs font-semibold uppercase tracking-[0.1em] text-[#031926]">
                          {category.group}
                        </h3>
                      )}
                    <button
                      type="button"
                      onClick={() => chooseCategory(category.name)}
                      className={`group flex w-full items-center gap-2 py-2 text-left font-generalsans text-[13px] uppercase leading-5 transition ${
                        selectedCategory === category.name
                          ? "font-medium text-[#468189]"
                          : "font-light text-[#40575b] hover:text-[#468189]"
                      }`}
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{category.name}</span>
                    </button>
                    </Fragment>
                  ))}
                  <button
                    type="button"
                    onClick={showAllCategories}
                    className="flex w-full items-center gap-2 py-2 text-left font-generalsans text-[13px] font-medium uppercase text-[#468189] transition hover:text-[#244d53]"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    View all
                  </button>
                </nav>
              </div>

              {brands.length > 0 && (
                <div className="mt-4 border-t border-[#dce7e4] lg:flex lg:min-h-160 lg:flex-1 lg:flex-col">
                  <button
                    type="button"
                    onClick={() => setBrandsOpen((open) => !open)}
                    className="flex w-full items-center justify-between py-3 font-generalsans text-sm font-medium"
                    aria-expanded={brandsOpen}
                  >
                    Brand
                    <ChevronDown
                      className={`h-4 w-4 text-[#468189] transition ${
                        brandsOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {brandsOpen && (
                    <div className="pb-3 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
                      <input
                        type="search"
                        value={brandSearch}
                        onChange={(event) => setBrandSearch(event.target.value)}
                        placeholder="Find a brand"
                        aria-label="Find a brand"
                        className="mb-3 h-9 w-full rounded-md border border-[#dce7e4] px-3 font-generalsans text-sm outline-none focus:border-[#468189]"
                      />
                      <div className="max-h-64 space-y-2 overflow-y-auto pr-2 lg:max-h-none lg:min-h-0 lg:flex-1">
                      {brands
                        .filter((brand) =>
                          brand
                            .toLowerCase()
                            .includes(brandSearch.trim().toLowerCase()),
                        )
                        .map((brand) => (
                        <label
                          key={brand}
                          className="flex cursor-pointer items-center gap-2.5 font-generalsans text-sm font-light text-[#526b70]"
                        >
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="h-4 w-4 rounded border-[#b9cac7] accent-[#468189]"
                          />
                          {brand}
                        </label>
                      ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </aside>

            <section id="catalog-content" className="min-w-0 scroll-mt-28">
              <nav
                className="mb-7 flex min-h-11 items-center gap-2 border-b border-[#edf2f1] pb-4 font-generalsans text-xs"
                aria-label="Breadcrumb"
              >
                <button
                  type="button"
                  onClick={showAllCategories}
                  className="text-[#6e8589] transition hover:text-[#468189]"
                  aria-label="All product categories"
                >
                  <Home className="h-3.5 w-3.5" />
                </button>
                <ChevronRight
                  className="h-3 w-3 text-[#9badaa]"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={showAllCategories}
                  className="font-medium text-[#468189] hover:text-[#244d53]"
                >
                  Our Products
                </button>
                {selectedCategory && (
                  <>
                    <ChevronRight
                      className="h-3 w-3 text-[#9badaa]"
                      aria-hidden="true"
                    />
                    <span className="text-[#526b70]">{selectedCategory}</span>
                  </>
                )}
              </nav>

              {loadState !== "ready" ? (
                <p
                  role="status"
                  className="py-20 text-center font-generalsans text-sm text-[#6e8589]"
                >
                  {loadState === "loading"
                    ? "Loading products…"
                    : "Products could not be loaded. Please refresh the page."}
                </p>
              ) : !showProducts ? (
                visibleCategories.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {visibleCategories.map((category) => (
                      <button
                        key={category.name}
                        type="button"
                        onClick={() => chooseCategory(category.name)}
                        className="group min-w-0 text-center"
                      >
                        <div className="aspect-square overflow-hidden  bg-[#f7faf9] transition duration-300 group-hover:border-[#9dbebb] group-hover:shadow-[0_12px_35px_rgba(3,25,38,0.08)]">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-3 text-[#91a7a5]">
                              <span className="grid h-14 w-14 place-items-center rounded-full bg-white">
                                <ImageIcon
                                  className="h-6 w-6"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="font-generalsans text-[10px] uppercase tracking-[0.14em]">
                                Add category image
                              </span>
                            </div>
                          )}
                        </div>
                        <h2 className="mt-3 truncate font-generalsans text-sm font-medium uppercase leading-5 text-[#031926] sm:text-base">
                          {category.name}
                        </h2>
                        <p className="font-generalsans text-xs font-light text-[#849795] sm:text-sm">
                          {category.count.toLocaleString()}{" "}
                          {category.count === 1 ? "Product" : "Products"}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <EmptyState onClear={clearFilters} />
                )
              ) : (
                <>
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="font-sentient text-3xl font-light tracking-[-0.02em]">
                        {selectedCategory ?? "Products"}
                      </h2>
                      <p className="mt-1 font-generalsans text-sm font-light text-[#6e8589]">
                        {filteredProducts.length.toLocaleString()}{" "}
                        {filteredProducts.length === 1 ? "product" : "products"}
                      </p>
                    </div>
                    {(selectedCategory ||
                      selectedBrands.length > 0 ||
                      search) && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="font-generalsans text-xs font-medium uppercase tracking-[0.08em] text-[#468189] hover:text-[#244d53]"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>

                  {visibleProducts.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                      {visibleProducts.map((product) => (
                        <article key={product.id} className="group min-w-0">
                          <div className="aspect-square overflow-hidden border border-[#e2eae8] bg-[#f7faf9]">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                              />
                            ) : categoryImages.get(product.category) ? (
                              <img
                                src={categoryImages.get(product.category)}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-contain p-5 opacity-60"
                              />
                            ) : (
                              <div className="flex h-full flex-col items-center justify-center gap-3 text-[#91a7a5]">
                                <ImageIcon
                                  className="h-7 w-7"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                                <span className="font-generalsans text-[10px] uppercase tracking-[0.14em]">
                                  Image coming soon
                                </span>
                              </div>
                            )}
                          </div>
                          <p className="mt-3 truncate font-generalsans text-[10px] uppercase tracking-[0.12em] text-[#849795]">
                            {product.sourcing
                              ? `Available to source · ${product.origin}`
                              : product.brand || product.category}
                          </p>
                          <h3 className="mt-1 font-generalsans text-sm font-medium leading-5 text-[#031926] sm:text-base">
                            {product.name}
                          </h3>
                          {product.sku && (
                            <p className="mt-1 font-generalsans text-xs font-light text-[#849795]">
                              SKU {product.sku}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  ) : (
                    <EmptyState onClear={clearFilters} />
                  )}

                  {pageCount > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      pageCount={pageCount}
                      onPageChange={goToPage}
                    />
                  )}
                </>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center border border-dashed border-[#c8d8d5] bg-[#f9fbfa] px-5 text-center">
      <PackageOpen
        className="mb-4 h-8 w-8 text-[#468189]"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <h2 className="font-sentient text-2xl font-light">No products found</h2>
      <p className="mt-2 font-generalsans text-sm font-light text-[#6e8589]">
        Try another search or clear the current filters.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 rounded-full bg-[#031926] px-5 py-2.5 font-generalsans text-sm text-white transition hover:bg-[#244d53]"
      >
        Clear filters
      </button>
    </div>
  );
}

function Pagination({
  currentPage,
  pageCount,
  onPageChange,
}: {
  currentPage: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <nav
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
      aria-label="Product catalogue pages"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="grid h-10 w-10 place-items-center rounded-full border border-[#dce7e4] transition hover:border-[#9dbebb] disabled:opacity-35"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {getPageNumbers(currentPage, pageCount).map((page, index) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="grid h-10 w-8 place-items-center text-[#849795]"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`grid h-10 min-w-10 place-items-center rounded-full px-3 font-generalsans text-sm ${
              currentPage === page
                ? "bg-[#031926] text-white"
                : "border border-[#dce7e4] text-[#526b70] hover:border-[#9dbebb]"
            }`}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === pageCount}
        className="grid h-10 w-10 place-items-center rounded-full border border-[#dce7e4] transition hover:border-[#9dbebb] disabled:opacity-35"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}