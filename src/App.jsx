import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES, averageRating, seedPlaces } from './data/seedPlaces.js';

const STORAGE_KEY = 'mapa-lugares-resenas-v1';
const TIJUANA_CENTER = [32.5149, -117.0382];
const PLACEHOLDER_PHOTO =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80';

function createId(prefix = 'place') {
  if (crypto?.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function loadPlaces() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return seedPlaces;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : seedPlaces;
  } catch {
    return seedPlaces;
  }
}

function Stars({ value = 0, size = '1rem' }) {
  const rounded = Math.round(value);
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={`${value.toFixed(1)} de 5 estrellas`}>
      {'★'.repeat(rounded)}
      <span className="stars-empty">{'★'.repeat(Math.max(0, 5 - rounded))}</span>
    </span>
  );
}

function CategoryBadge({ category }) {
  const info = CATEGORIES[category] || { color: '#475569', icon: '📍' };
  return (
    <span className="badge" style={{ '--badge-color': info.color }}>
      <span aria-hidden="true">{info.icon}</span> {category}
    </span>
  );
}

function markerIcon(place, selected) {
  const info = CATEGORIES[place.category] || { color: '#475569', icon: '📍' };
  return L.divIcon({
    className: 'custom-marker-wrapper',
    html: `
      <div class="custom-marker ${selected ? 'is-selected' : ''}" style="--marker-color:${info.color}">
        <span>${info.icon}</span>
      </div>`,
    iconSize: selected ? [44, 44] : [36, 36],
    iconAnchor: selected ? [22, 42] : [18, 34],
    popupAnchor: [0, -36],
  });
}

function PlacesMap({ places, selectedId, onSelect, onMapClick, className = '' }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const markersRef = useRef(new Map());
  const clickHandlerRef = useRef(onMapClick);
  const selectHandlerRef = useRef(onSelect);

  clickHandlerRef.current = onMapClick;
  selectHandlerRef.current = onSelect;

  // Crear el mapa una sola vez.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: TIJUANA_CENTER,
      zoom: 12,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    map.on('click', (event) => {
      clickHandlerRef.current?.({
        lat: Number(event.latlng.lat.toFixed(6)),
        lng: Number(event.latlng.lng.toFixed(6)),
      });
    });

    mapRef.current = map;
    const timer = window.setTimeout(() => map.invalidateSize(), 100);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Dibujar / actualizar marcadores cuando cambian los filtros o la selección.
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;

    layer.clearLayers();
    markersRef.current.clear();

    places.forEach((place) => {
      const average = averageRating(place);
      const marker = L.marker([place.lat, place.lng], {
        icon: markerIcon(place, place.id === selectedId),
        title: place.name,
      });

      marker.bindPopup(`
        <div class="map-popup">
          <strong>${escapeHtml(place.name)}</strong>
          <span>${escapeHtml(place.category)} · ★ ${average ? average.toFixed(1) : 'Sin reseñas'}</span>
          <p>${escapeHtml(place.description)}</p>
          <a href="/place/${encodeURIComponent(place.id)}">Ver detalle y reseñas</a>
        </div>
      `);

      marker.on('click', () => selectHandlerRef.current?.(place.id));
      marker.addTo(layer);
      markersRef.current.set(place.id, marker);
    });
  }, [places, selectedId]);

  // Sincronización lista -> mapa: al seleccionar en la lista, el mapa se centra.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;
    const place = places.find((item) => item.id === selectedId);
    if (!place) return;

    map.flyTo([place.lat, place.lng], Math.max(map.getZoom(), 15), { duration: 0.8 });
    const timer = window.setTimeout(() => {
      markersRef.current.get(selectedId)?.openPopup();
    }, 850);
    return () => window.clearTimeout(timer);
  }, [selectedId, places]);

  return <div ref={containerRef} className={`map ${className}`} aria-label="Mapa interactivo de lugares" />;
}

async function fileToResizedBase64(file) {
  const originalDataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  // Reducir la imagen antes de guardarla evita llenar localStorage.
  const image = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = originalDataUrl;
  });

  const maxSide = 900;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  if (scale === 1 && file.size < 350_000) return originalDataUrl;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
}

function PlaceFormModal({ initialPlace, coordinates, onClose, onSave }) {
  const isEditing = Boolean(initialPlace);
  const [form, setForm] = useState(() => ({
    name: initialPlace?.name || '',
    category: initialPlace?.category || 'Restaurante',
    description: initialPlace?.description || '',
    photoUrl: initialPlace?.photo?.startsWith('data:') ? '' : initialPlace?.photo || '',
    photoData: initialPlace?.photo?.startsWith('data:') ? initialPlace.photo : '',
    lat: initialPlace?.lat ?? coordinates?.lat ?? TIJUANA_CENTER[0],
    lng: initialPlace?.lng ?? coordinates?.lng ?? TIJUANA_CENTER[1],
  }));
  const [error, setError] = useState('');
  const [readingPhoto, setReadingPhoto] = useState(false);
  const preview = form.photoData || form.photoUrl || PLACEHOLDER_PHOTO;

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handlePhotoFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Selecciona un archivo de imagen válido.');
      return;
    }
    try {
      setReadingPhoto(true);
      const base64 = await fileToResizedBase64(file);
      update('photoData', base64);
      setError('');
    } catch {
      setError('No se pudo leer la foto. Intenta con otra imagen.');
    } finally {
      setReadingPhoto(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      setError('Completa el nombre y la descripción del lugar.');
      return;
    }
    const lat = Number(form.lat);
    const lng = Number(form.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setError('Revisa las coordenadas: latitud entre -90 y 90, longitud entre -180 y 180.');
      return;
    }

    onSave({
      ...(initialPlace || {}),
      id: initialPlace?.id || createId('place'),
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      photo: form.photoData || form.photoUrl.trim() || PLACEHOLDER_PHOTO,
      lat,
      lng,
      isOwn: true,
      reviews: initialPlace?.reviews || [],
      createdAt: initialPlace?.createdAt || new Date().toISOString(),
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="place-form-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">{isEditing ? 'Editar lugar propio' : 'Nuevo lugar'}</p>
            <h2 id="place-form-title">{isEditing ? 'Editar lugar' : 'Agregar un lugar'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar formulario">×</button>
        </div>

        <form onSubmit={handleSubmit} className="place-form">
          <img className="form-preview" src={preview} alt="Vista previa del lugar" />

          <label>
            Nombre *
            <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Ej. Café del centro" required />
          </label>

          <label>
            Categoría *
            <select value={form.category} onChange={(e) => update('category', e.target.value)}>
              {Object.keys(CATEGORIES).map((category) => (
                <option key={category} value={category}>
                  {CATEGORIES[category].icon} {category}
                </option>
              ))}
            </select>
          </label>

          <label className="full-width">
            Descripción *
            <textarea
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Cuenta qué hace especial a este lugar..."
              rows="3"
              required
            />
          </label>

          <label>
            Foto por URL
            <input
              type="url"
              value={form.photoUrl}
              onChange={(e) => {
                update('photoUrl', e.target.value);
                update('photoData', '');
              }}
              placeholder="https://ejemplo.com/foto.jpg"
            />
          </label>

          <label>
            O foto desde archivo (base64)
            <input type="file" accept="image/*" onChange={handlePhotoFile} />
            <small>{readingPhoto ? 'Procesando imagen...' : 'La imagen se reduce y se guarda en localStorage.'}</small>
          </label>

          <label>
            Latitud
            <input type="number" step="any" value={form.lat} onChange={(e) => update('lat', e.target.value)} required />
          </label>

          <label>
            Longitud
            <input type="number" step="any" value={form.lng} onChange={(e) => update('lng', e.target.value)} required />
          </label>

          {error && <p className="form-error full-width">{error}</p>}

          <div className="modal-actions full-width">
            <button className="button secondary" type="button" onClick={onClose}>Cancelar</button>
            <button className="button primary" type="submit" disabled={readingPhoto}>
              {isEditing ? 'Guardar cambios' : 'Agregar lugar'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function ReviewForm({ onAddReview }) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!comment.trim()) {
      setError('Escribe un comentario para publicar tu reseña.');
      return;
    }
    onAddReview({
      id: createId('review'),
      author: author.trim() || 'Anónimo',
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setAuthor('');
    setRating(5);
    setComment('');
    setError('');
  };

  return (
    <form className="review-form" onSubmit={submit}>
      <h3>Escribir una reseña</h3>
      <label>
        Tu nombre
        <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Nombre (opcional)" />
      </label>

      <div>
        <span className="field-label">Calificación</span>
        <div className="rating-picker" aria-label="Seleccionar calificación">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              className={value <= rating ? 'active' : ''}
              onClick={() => setRating(value)}
              aria-label={`${value} estrellas`}
            >
              ★
            </button>
          ))}
          <strong>{rating}.0</strong>
        </div>
      </div>

      <label>
        Comentario *
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows="3" placeholder="¿Cómo fue tu experiencia?" />
      </label>

      {error && <p className="form-error">{error}</p>}
      <button className="button primary" type="submit">Publicar reseña</button>
    </form>
  );
}

function HomePage({ places, savePlace, deletePlace, notify }) {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(seedPlaces[0].id);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todas');
  const [minRating, setMinRating] = useState(0);
  const [pendingCoordinates, setPendingCoordinates] = useState(null);
  const [editingPlace, setEditingPlace] = useState(null);

  const filteredPlaces = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return places
      .filter((place) => category === 'Todas' || place.category === category)
      .filter((place) => averageRating(place) >= Number(minRating))
      .filter((place) => {
        if (!normalizedQuery) return true;
        return [place.name, place.category, place.description]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((a, b) => averageRating(b) - averageRating(a) || a.name.localeCompare(b.name));
  }, [places, query, category, minRating]);

  const selectedPlace = places.find((place) => place.id === selectedId);

  // Sincronización mapa -> lista: al tocar un marcador, la tarjeta se desplaza a la vista.
  useEffect(() => {
    if (!selectedId) return;
    document
      .getElementById(`place-card-${selectedId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedId]);

  const handleSave = (place) => {
    savePlace(place);
    setSelectedId(place.id);
    setPendingCoordinates(null);
    setEditingPlace(null);
    notify(editingPlace ? 'Lugar actualizado correctamente.' : 'Lugar agregado al mapa.');
  };

  const handleDelete = (place) => {
    if (!window.confirm(`¿Eliminar “${place.name}”? Esta acción no se puede deshacer.`)) return;
    deletePlace(place.id);
    if (selectedId === place.id) setSelectedId(null);
    notify('Lugar eliminado.');
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('Todas');
    setMinRating(0);
  };

  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">Frontend II · Leaflet + OpenStreetMap</p>
          <h1>Mapa de lugares con reseñas</h1>
          <p>
            Explora {places.length} lugares, filtra por categoría o calificación y haz clic en
            cualquier punto del mapa para agregar un lugar propio.
          </p>
        </div>
        <button
          className="button primary hero-button"
          type="button"
          onClick={() => setPendingCoordinates({ lat: TIJUANA_CENTER[0], lng: TIJUANA_CENTER[1] })}
        >
          + Agregar un lugar
        </button>
      </section>

      <section className="filters" aria-label="Filtros de lugares">
        <label>
          Buscar por texto
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nombre, categoría o descripción..."
          />
        </label>

        <label>
          Categoría
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Todas</option>
            {Object.keys(CATEGORIES).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Calificación mínima
          <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
            <option value="0">Todas</option>
            <option value="3">3 estrellas o más</option>
            <option value="4">4 estrellas o más</option>
            <option value="4.5">4.5 estrellas o más</option>
          </select>
        </label>

        <button className="button secondary clear-button" type="button" onClick={clearFilters}>
          Limpiar filtros
        </button>
      </section>

      <div className="legend" aria-label="Leyenda de categorías">
        {Object.entries(CATEGORIES).map(([name, info]) => (
          <button
            key={name}
            type="button"
            className={category === name ? 'active' : ''}
            onClick={() => setCategory(category === name ? 'Todas' : name)}
          >
            <span className="legend-dot" style={{ background: info.color }}>{info.icon}</span>
            {name}
          </button>
        ))}
      </div>

      <section className="map-layout">
        <div className="map-panel">
          <PlacesMap
            places={filteredPlaces}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onMapClick={setPendingCoordinates}
          />
          <p className="map-hint">Haz clic en el mapa para crear un lugar en ese punto exacto.</p>
        </div>

        <aside className="places-panel" aria-label="Listado de lugares">
          <div className="panel-header">
            <div>
              <h2>Lugares</h2>
              <p>{filteredPlaces.length} resultado{filteredPlaces.length === 1 ? '' : 's'}</p>
            </div>
            {selectedPlace && <span className="selected-label">Seleccionado: {selectedPlace.name}</span>}
          </div>

          <div className="places-list">
            {filteredPlaces.map((place) => {
              const average = averageRating(place);
              const isSelected = place.id === selectedId;
              return (
                <article
                  key={place.id}
                  id={`place-card-${place.id}`}
                  className={`place-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedId(place.id)}
                >
                  <img src={place.photo || PLACEHOLDER_PHOTO} alt={`Foto de ${place.name}`} loading="lazy" />
                  <div className="place-card-body">
                    <div className="card-topline">
                      <CategoryBadge category={place.category} />
                      {place.isOwn && <span className="own-label">Mi lugar</span>}
                    </div>
                    <h3>{place.name}</h3>
                    <p className="rating-line">
                      <Stars value={average} />{' '}
                      <strong>{average ? average.toFixed(1) : '—'}</strong>
                      <span>({place.reviews.length} reseña{place.reviews.length === 1 ? '' : 's'})</span>
                    </p>
                    <p className="description">{place.description}</p>
                    <div className="card-actions" onClick={(event) => event.stopPropagation()}>
                      <button className="button small primary" type="button" onClick={() => navigate(`/place/${place.id}`)}>
                        Ver detalle
                      </button>
                      {place.isOwn && (
                        <>
                          <button className="button small secondary" type="button" onClick={() => setEditingPlace(place)}>
                            Editar
                          </button>
                          <button className="button small danger" type="button" onClick={() => handleDelete(place)}>
                            Eliminar
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {!filteredPlaces.length && (
              <div className="empty-state">
                <h3>No se encontraron lugares</h3>
                <p>Prueba con otro texto o limpia los filtros.</p>
                <button className="button secondary" type="button" onClick={clearFilters}>Limpiar filtros</button>
              </div>
            )}
          </div>
        </aside>
      </section>

      {(pendingCoordinates || editingPlace) && (
        <PlaceFormModal
          initialPlace={editingPlace}
          coordinates={pendingCoordinates}
          onClose={() => {
            setPendingCoordinates(null);
            setEditingPlace(null);
          }}
          onSave={handleSave}
        />
      )}
    </main>
  );
}

function PlaceDetailPage({ places, savePlace, deletePlace, addReview, notify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const place = places.find((item) => item.id === id);

  if (!place) {
    return (
      <main className="detail-page">
        <div className="empty-state large">
          <h1>Lugar no encontrado</h1>
          <p>Puede que haya sido eliminado o que el enlace no sea correcto.</p>
          <Link className="button primary" to="/">Volver al mapa</Link>
        </div>
      </main>
    );
  }

  const average = averageRating(place);

  const handleDelete = () => {
    if (!window.confirm(`¿Eliminar “${place.name}”?`)) return;
    deletePlace(place.id);
    notify('Lugar eliminado.');
    navigate('/');
  };

  return (
    <main className="detail-page">
      <Link className="back-link" to="/">← Volver al mapa</Link>

      <section className="detail-hero">
        <img src={place.photo || PLACEHOLDER_PHOTO} alt={`Foto de ${place.name}`} />
        <div className="detail-summary">
          <div className="card-topline">
            <CategoryBadge category={place.category} />
            {place.isOwn && <span className="own-label">Mi lugar</span>}
          </div>
          <h1>{place.name}</h1>
          <p className="rating-line large">
            <Stars value={average} size="1.35rem" />
            <strong>{average ? average.toFixed(1) : 'Sin calificación'}</strong>
            <span>· {place.reviews.length} reseña{place.reviews.length === 1 ? '' : 's'}</span>
          </p>
          <p className="detail-description">{place.description}</p>
          <dl className="coordinates">
            <div><dt>Latitud</dt><dd>{place.lat}</dd></div>
            <div><dt>Longitud</dt><dd>{place.lng}</dd></div>
          </dl>

          {place.isOwn ? (
            <div className="card-actions">
              <button className="button primary" type="button" onClick={() => setEditing(true)}>Editar lugar</button>
              <button className="button danger" type="button" onClick={handleDelete}>Eliminar</button>
            </div>
          ) : (
            <p className="seed-note">Lugar precargado: puedes reseñarlo, pero no editarlo ni eliminarlo.</p>
          )}
        </div>
      </section>

      <section className="detail-grid">
        <div>
          <h2>Ubicación</h2>
          <PlacesMap
            places={[place]}
            selectedId={place.id}
            onSelect={() => {}}
            onMapClick={() => {}}
            className="detail-map"
          />
        </div>

        <div>
          <div className="reviews-header">
            <h2>Reseñas</h2>
            <span>Promedio: {average ? `${average.toFixed(1)} / 5` : 'sin reseñas'}</span>
          </div>

          <div className="reviews-list">
            {place.reviews.map((item) => (
              <article className="review-card" key={item.id}>
                <div className="review-topline">
                  <strong>{item.author}</strong>
                  <time>{item.date}</time>
                </div>
                <Stars value={item.rating} />
                <p>{item.comment}</p>
              </article>
            ))}
            {!place.reviews.length && <p className="empty-text">Todavía no hay reseñas. Sé la primera persona en opinar.</p>}
          </div>

          <ReviewForm
            onAddReview={(newReview) => {
              addReview(place.id, newReview);
              notify('Reseña publicada. El promedio se actualizó.');
            }}
          />
        </div>
      </section>

      {editing && (
        <PlaceFormModal
          initialPlace={place}
          coordinates={{ lat: place.lat, lng: place.lng }}
          onClose={() => setEditing(false)}
          onSave={(updatedPlace) => {
            savePlace(updatedPlace);
            setEditing(false);
            notify('Lugar actualizado correctamente.');
          }}
        />
      )}
    </main>
  );
}

export default function App() {
  const [places, setPlaces] = useState(loadPlaces);
  const [toast, setToast] = useState('');

  // Persistencia en localStorage: lugares, ediciones, eliminaciones y reseñas.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
    } catch {
      setToast('No se pudo guardar en localStorage. Revisa el tamaño de las fotos.');
    }
  }, [places]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const savePlace = (placeToSave) => {
    setPlaces((current) => {
      const exists = current.some((place) => place.id === placeToSave.id);
      return exists
        ? current.map((place) => (place.id === placeToSave.id ? placeToSave : place))
        : [placeToSave, ...current];
    });
  };

  const deletePlace = (placeId) => {
    setPlaces((current) => current.filter((place) => !(place.id === placeId && place.isOwn)));
  };

  const addReview = (placeId, newReview) => {
    setPlaces((current) =>
      current.map((place) =>
        place.id === placeId
          ? { ...place, reviews: [newReview, ...place.reviews] }
          : place,
      ),
    );
  };

  const resetData = () => {
    if (!window.confirm('¿Restablecer los 32 lugares precargados y borrar tus cambios?')) return;
    setPlaces(seedPlaces);
    setToast('Datos restablecidos.');
  };

  const totalReviews = places.reduce((sum, place) => sum + place.reviews.length, 0);
  const generalAverage = places.length
    ? places.reduce((sum, place) => sum + averageRating(place), 0) / places.length
    : 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link className="brand" to="/">
          <span className="brand-icon">📍</span>
          <span>
            <strong>Mapa de lugares</strong>
            <small>Frontend II · Reseñas</small>
          </span>
        </Link>

        <div className="header-stats">
          <span><strong>{places.length}</strong> lugares</span>
          <span><strong>{totalReviews}</strong> reseñas</span>
          <span><strong>{generalAverage.toFixed(1)} ★</strong> promedio</span>
          <button className="button small secondary" type="button" onClick={resetData}>
            Restablecer datos
          </button>
        </div>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              places={places}
              savePlace={savePlace}
              deletePlace={deletePlace}
              notify={setToast}
            />
          }
        />
        <Route
          path="/place/:id"
          element={
            <PlaceDetailPage
              places={places}
              savePlace={savePlace}
              deletePlace={deletePlace}
              addReview={addReview}
              notify={setToast}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer>
        Mapa con Leaflet y tiles de OpenStreetMap · Los datos se guardan en tu navegador con localStorage.
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
