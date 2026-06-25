import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import './AdminPanel.css';

export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('wszystkie');
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nazwa, setNazwa] = useState('');
  const [kategoria, setKategoria] = useState('');
  const [cena, setCena] = useState('');
  const [linkDoSklepu, setLinkDoSklepu] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProducts();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
    if (session?.user) {
      await loadProducts();
    }
    setLoading(false);
  };

  const showAlert = (message, type = 'success') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      showAlert('Zalogowano pomyślnie!');
    } catch (error) {
      showAlert(error.message, 'error');
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setProducts([]);
      setCategories([]);
      showAlert('Wylogowano pomyślnie!');
    } catch (error) {
      showAlert(error.message, 'error');
    }
  };

  const compressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800;
          const scale = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scale;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          canvas.toBlob((blob) => {
            resolve(new File([blob], file.name, { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.85);
        };
      };
    });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const compressedFile = await compressImage(file);
      setImageFile(compressedFile);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(compressedFile);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      showAlert('Wybierz zdjęcie produktu!', 'error');
      return;
    }

    if (!kategoria.trim()) {
      showAlert('Wpisz kategorię produktu!', 'error');
      return;
    }

    try {
      showAlert('Dodawanie produktu...', 'success');

      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, imageFile);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('products')
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from('produkty')
        .insert([
          {
            nazwa: nazwa,
            kategoria: kategoria.trim(),
            cena: parseFloat(cena),
            zdjecie: urlData.publicUrl,
            link_do_sklepu: linkDoSklepu,
          },
        ]);

      if (insertError) throw insertError;

      showAlert('Produkt dodany pomyślnie!');

      setNazwa('');
      setKategoria('');
      setCena('');
      setLinkDoSklepu('');
      setImageFile(null);
      setImagePreview('');

      await loadProducts();
    } catch (error) {
      showAlert('Błąd: ' + error.message, 'error');
    }
  };

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('produkty')
        .select('*')
        .order('data', { ascending: false });

      if (error) throw error;

      const productsData = data || [];
      setProducts(productsData);

      const uniqueCategories = [...new Set(productsData.map(p => p.kategoria))];
      setCategories(uniqueCategories.sort());

    } catch (error) {
      showAlert('Błąd ładowania produktów: ' + error.message, 'error');
    }
  };

  const handleDeleteProduct = async (id, zdjecieUrl) => {
    if (!window.confirm('Czy na pewno chcesz usunąć ten produkt?')) return;

    try {
      if (zdjecieUrl) {
        const fileName = zdjecieUrl.split('/').pop();
        await supabase.storage.from('products').remove([fileName]);
      }

      const { error } = await supabase
        .from('produkty')
        .delete()
        .eq('id', id);

      if (error) throw error;

      showAlert('Produkt usunięty!');
      await loadProducts();
    } catch (error) {
      showAlert('Błąd usuwania: ' + error.message, 'error');
    }
  };

  const filteredProducts = selectedCategory === 'wszystkie'
    ? products
    : products.filter(p => p.kategoria === selectedCategory);

  const getCategoryCount = (cat) => {
    return products.filter(p => p.kategoria === cat).length;
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-text">Ładowanie...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="login-screen">
        <div className="login-container">
          <h1 className="login-title">Panel Admina</h1>

          {alert.show && (
            <div className={`alert ${alert.type === 'error' ? 'alert-error' : 'alert-success'}`}>
              {alert.message}
            </div>
          )}

          <div className="login-form">
            <div className="form-group">
              <label className="form-label">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="form-input"
                placeholder="admin@example.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Hasło:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="form-input"
                placeholder="••••••••"
              />
            </div>
            <button onClick={handleLogin} className="btn btn-primary">
              Zaloguj się
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-container">
        <div className="admin-card">

          <div className="admin-header">
            <h1 className="admin-title">Panel Zarządzania Produktami</h1>
            <button onClick={handleLogout} className="btn btn-logout">
              Wyloguj się
            </button>
          </div>

          {alert.show && (
            <div className={`alert ${alert.type === 'error' ? 'alert-error' : 'alert-success'}`}>
              {alert.message}
            </div>
          )}

          <div className="add-product-section">
            <h2 className="section-title">
              Dodaj Nowy Produkt
            </h2>

            <div className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Kategoria: <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={kategoria}
                    onChange={(e) => setKategoria(e.target.value)}
                    className="form-input"
                    placeholder="np. Elektronika, Odzież"
                    required
                  />
                  <p className="form-hint">Kategoria automatycznie pojawi się w filtrach</p>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Nazwa produktu: <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    value={nazwa}
                    onChange={(e) => setNazwa(e.target.value)}
                    className="form-input"
                    placeholder="Nazwa produktu"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Cena (PLN): <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={cena}
                    onChange={(e) => setCena(e.target.value)}
                    className="form-input"
                    placeholder="99.99"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Link do sklepu: <span className="required">*</span>
                  </label>
                  <input
                    type="url"
                    value={linkDoSklepu}
                    onChange={(e) => setLinkDoSklepu(e.target.value)}
                    className="form-input"
                    placeholder="https://twoj-sklep.com/produkt"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Zdjęcie produktu: <span className="required">*</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="form-input-file"
                  required
                />
                {imagePreview && (
                  <div className="image-preview-container">
                    <p className="preview-label">Mały podgląd:</p>
                    <img src={imagePreview} alt="Preview" className="image-preview" />
                  </div>
                )}
              </div>

              {(nazwa || kategoria || cena || imagePreview) && (
                <div className="preview-section">
                  <p className="preview-title">Podgląd jak będzie wyglądać produkt:</p>
                  <div className="preview-card">
                    <div className="preview-image-container">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="preview-image" />
                      ) : (
                        <div className="preview-placeholder">Wybierz zdjęcie</div>
                      )}

                    </div>
                    <div className="preview-content">
                       {cena && (
                        <div className="preview-price">
                          {parseFloat(cena).toFixed(2)} PLN
                        </div>
                      )}
                      <h3 className="preview-name">
                        {nazwa || 'Nazwa produktu'}
                      </h3>
                       <a
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="product-link"
                      >
                        Zobacz
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <button onClick={handleAddProduct} className="btn btn-primary btn-full">
                Dodaj Produkt
              </button>
            </div>
          </div>

          <div className="categories-section">
            <h2 className="section-title">
              Filtry Kategorii
            </h2>

            {categories.length === 0 ? (
              <p className="empty-message">Dodaj pierwszy produkt, aby zobaczyć kategorie</p>
            ) : (
              <div className="categories-grid">
                <button
                  onClick={() => setSelectedCategory('wszystkie')}
                  className={`category-btn ${selectedCategory === 'wszystkie' ? 'active' : ''}`}
                >
                  Wszystkie ({products.length})
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  >
                    {cat} ({getCategoryCount(cat)})
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="products-section">
            <h2 className="section-title">
              {selectedCategory === 'wszystkie'
                ? `Wszystkie Produkty (${filteredProducts.length})`
                : `${selectedCategory} (${filteredProducts.length})`
              }
            </h2>

            {filteredProducts.length === 0 ? (
              <div className="empty-products">
                <p className="empty-message">
                  {selectedCategory === 'wszystkie'
                    ? 'Brak produktów. Dodaj pierwszy produkt!'
                    : `Brak produktów w kategorii "${selectedCategory}"`
                  }
                </p>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="product-card">
                    <div className="product-image-container">
                      <img
                        src={product.zdjecie}
                        alt={product.nazwa}
                        className="product-image"
                      />

                    </div>

                    <div className="product-content">


                      <h3 className="product-name">
                        {product.nazwa}
                      </h3>
                       <div className="preview-price">
                        {product.cena.toFixed(2)} PLN
                      </div>
                      <a
                        href={product.link_do_sklepu}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="product-link"
                      >
                         Zobacz
                      </a>

                      <button
                        onClick={() => handleDeleteProduct(product.id, product.zdjecie)}
                        className="btn btn-delete btn-full"
                      >
                        Usuń
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
