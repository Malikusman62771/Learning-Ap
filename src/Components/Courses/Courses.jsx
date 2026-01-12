
import { useEffect, useMemo, useState } from "react";
import courses from "../data/courses";
import CourseCard from "../Course-card/card";

const PAGE_STEP = 6;
export default function Courses() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [limit, setLimit] = useState(PAGE_STEP);

  // favorites persisted in localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lp_favs") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("lp_favs", JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category));
    return ["All", ...Array.from(set)];
  }, []);

  const applyFilters = () => {
    const q = query.trim().toLowerCase();
    let list = courses.filter((c) => category === "All" || c.category === category);
    if (q) list = list.filter((c) => [c.title, c.instructor, c.description].join(" ").toLowerCase().includes(q));

    if (sort === "price-asc") list = list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = list.sort((a, b) => b.price - a.price);
    else if (sort === "title") list = list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  };

  const filtered = applyFilters();
  const visible = filtered.slice(0, limit);

  const toggleFavorite = (id) => {
    setFavorites((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  };

  return (
    <section className="page">
      <div className="page-container">
        <div className="courses-hero">
          <div>
            <h1 className="section-title">All Courses</h1>
            <p className="section-subtitle">Browse our free and premium learning programs</p>
          </div>

          <div className="controls">
            <div className="search">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses, instructors, topics..." />
            </div>

            <div className="sort">
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low &uarr;</option>
                <option value="price-desc">Price: High &darr;</option>
                <option value="title">Title A-Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="chips">
          {categories.map((cat) => (
            <button key={cat} className={`chip ${cat === category ? "active" : ""}`} onClick={() => { setCategory(cat); setLimit(PAGE_STEP); }}>
              {cat}
            </button>
          ))}
        </div>

        <div className="results-info">{filtered.length} courses found</div>

        <div className="course-grid">
          {visible.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isFavorite={favorites.includes(course.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>

        {filtered.length > visible.length && (
          <div className="more-wrap">
            <button className="btn" onClick={() => setLimit((l) => l + PAGE_STEP)}>Load more</button>
          </div>
        )}
      </div>
    </section>
  );
}
