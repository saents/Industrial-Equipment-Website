"use client";

import { useState, useEffect, useRef } from "react";
import { ProductsSectionProps, ProductCategory } from "@/types";
import styles from "./ProductsSection.module.scss";

/**
 * Products section component with search functionality and category listings
 */
export default function ProductsSection({
  title,
  searchConfig,
  categories,
}: ProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);
  const searchOffsetRef = useRef(0);
  const searchWidthRef = useRef(0);

  useEffect(() => {
    // Calculate the element's position from the top of the document
    const getElementOffset = (element: HTMLElement) => {
      let top = 0;
      let el: HTMLElement | null = element;
      while (el) {
        top += el.offsetTop;
        el = el.offsetParent as HTMLElement;
      }
      return top;
    };

    const handleScroll = () => {
      if (searchRef.current && searchOffsetRef.current > 0) {
        // Check if we've scrolled past the element's original position
        const shouldBeSticky = window.scrollY >= searchOffsetRef.current - 4;
        setIsSticky(shouldBeSticky);
      }
    };

    // Set initial offset and width after component mounts
    const timer = setTimeout(() => {
      if (searchRef.current) {
        const offset = getElementOffset(searchRef.current);
        // Get the parent container's full width including padding
        const parentElement = searchRef.current.parentElement;
        if (parentElement) {
          const computedStyle = window.getComputedStyle(parentElement);
          const parentWidth = parentElement.clientWidth;
          const paddingLeft = parseFloat(computedStyle.paddingLeft);
          const paddingRight = parseFloat(computedStyle.paddingRight);
          searchWidthRef.current = parentWidth - paddingLeft - paddingRight;
        } else {
          searchWidthRef.current = searchRef.current.offsetWidth;
        }
        searchOffsetRef.current = offset;
      }
    }, 100);

    window.addEventListener("scroll", handleScroll);

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchConfig.onSearch(searchQuery.trim());
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const renderCategoryRow = (category: ProductCategory) => {
    if (!category.children || category.children.length === 0) {
      return (
        <div className={styles.categoryRow}>
          <div className={styles.categoryTitleColumn}>
            <h3 className={styles.categoryTitle}>{category.title}</h3>
          </div>
          <div className={styles.categoryItemsColumn}>
            <a
              href={`/products/${category.id}`}
              className={styles.categoryItem}
            >
              {category.title}
            </a>
          </div>
          <div className={styles.categoryItemsColumn}></div>
        </div>
      );
    }

    // Split children into two columns (max 4 items per column)
    const firstColumnItems = category.children.slice(0, 4);
    const secondColumnItems = category.children.slice(4, 8);

    return (
      <div className={styles.categoryRow}>
        <div className={styles.categoryTitleColumn}>
          <h3 className={styles.categoryTitle}>{category.title}</h3>
        </div>

        <div className={styles.categoryItemsColumn}>
          {firstColumnItems.map((child: ProductCategory) => (
            <a
              key={child.id}
              href={`/products/${child.id}`}
              className={styles.categoryItem}
            >
              {child.title}
            </a>
          ))}
        </div>

        <div className={styles.categoryItemsColumn}>
          {secondColumnItems.map((child: ProductCategory) => (
            <a
              key={child.id}
              href={`/products/${child.id}`}
              className={styles.categoryItem}
            >
              {child.title}
            </a>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className={styles.productsSection}>
      <h2 className={styles.productsTitle}>{title}</h2>

      <div className={styles.productsSearch}>
        <form
          ref={searchRef}
          className={`${styles.searchBar} ${isSticky ? styles.stuck : ""}`}
          onSubmit={handleSearchSubmit}
          style={
            isSticky
              ? {
                  position: "fixed",
                  top: "4px",
                  zIndex: 999,
                  width: `${searchWidthRef.current}px`,
                }
              : {}
          }
        >
          <svg
            className={styles.searchIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            className={styles.searchInput}
            placeholder={searchConfig.placeholder}
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search products"
          />
        </form>
      </div>

      <div className={styles.categoriesList}>
        {categories.map((category) => (
          <div key={category.id}>{renderCategoryRow(category)}</div>
        ))}
      </div>
    </section>
  );
}
