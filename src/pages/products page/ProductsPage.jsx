import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HeaderMenu from '../main page/components/headerMenu';
import Footer from '../main page/components/Footer'
import './ProductsPage.css';
import { useWindowSize } from '../../hooks/useWindowSize'
import logo from '/logo.png'
import { useNavigate } from "react-router-dom";

import { supabase } from '../../supabaseClient';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'wszystkie';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('name-asc');

  const { width, height } = useWindowSize();

     const goToPage = (path) => {
        navigate(path);
        window.scrollTo(0, 0);
    }

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setCategory(categoryFromUrl);
    } else {
      setCategory('wszystkie');
    }
  }, [searchParams]);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const { data } = await supabase.from('produkty').select('*');
      setProducts(data || []);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    if (newCategory === 'wszystkie') {
        setSearchParams({});
    } else {
        setSearchParams({ category: newCategory });
    }
  };

  const categories = [...new Set(products.map(p => p.kategoria))];

  const processedProducts = products
    .filter(p => category === 'wszystkie' ? true : p.kategoria === category)
    .filter(p => p.nazwa.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.cena - b.cena;
        case 'price-desc':
          return b.cena - a.cena;
        case 'name-asc':
        default:
          return a.nazwa.localeCompare(b.nazwa);
      }
    });


  if (loading) return <div className="loading-screen"><img src={logo} alt="" />Ładowanie...</div>;

  return (
    <div className="productsPageWrapper">
          <div>
                      <HeaderMenu />
                      {width < 768 ? <><img className='phoneLogo animation' onClick={() => goToPage("/")} src={logo} alt="HIGI24" /></> : <></>}

                </div>
      <div className="products-page">
       {width <= 1024 ? <h1 className='catH1'>{category === 'wszystkie' ? 'Wszystkie produkty' : category}</h1> : <></>}
        <aside className="sidebar">
          <h2>Kategorie</h2>
          <ul>
            <li
                className={category === 'wszystkie' ? 'active' : ''}
                onClick={() => handleCategoryChange('wszystkie')}
            >
                Wszystkie
            </li>
            {categories.map(cat => (
              <li
                key={cat}
                className={category === cat ? 'active' : ''}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        <main>
          {width > 1024 ? <h1 >{category === 'wszystkie' ? 'Wszystkie produkty' : category}</h1> : <></>}

          <div className="controls-container">
            <input
              type="text"
              placeholder="Szukaj produktu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />

            <div className="sort-wrapper">
              <label>Sortuj:</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="sort-select"
              >
                <option value="name-asc">Nazwa (A-Z)</option>
                <option value="price-asc">Cena (od najniższej)</option>
                <option value="price-desc">Cena (od najwyższej)</option>
              </select>
            </div>
          </div>

          <div className="products-grid">
            {processedProducts.length > 0 ? (
              processedProducts.map(p => (
                <div key={p.id} className="product-card">
                  <div className="img-container">
                      <img src={p.zdjecie} alt={p.nazwa} loading="lazy" />
                  </div>
                  <h3>{p.nazwa}</h3>
                  <p>{p.cena} PLN</p>
                  <a href={p.link_do_sklepu} target="_blank" rel="noopener noreferrer">Zobacz</a>
                </div>
              ))
            ) : (
              <div className="no-results">Nie znaleziono produktów.</div>
            )}
          </div>
        </main>

      </div>
      <Footer />
    </div>
  );
}
