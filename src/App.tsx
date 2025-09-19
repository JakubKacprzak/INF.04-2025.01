import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Category } from "./types";

const App: React.FC = () => {
  const images = [
    { id: 0, alt: "Mak", filename: "obraz1.jpg", category: 1, downloads: 35 },
    {
      id: 1,
      alt: "Bukiet",
      filename: "obraz2.jpg",
      category: 1,
      downloads: 43,
    },
    {
      id: 2,
      alt: "Dalmatyńczyk",
      filename: "obraz3.jpg",
      category: 2,
      downloads: 2,
    },
    {
      id: 3,
      alt: "Świnka morska",
      filename: "obraz4.jpg",
      category: 2,
      downloads: 53,
    },
    {
      id: 4,
      alt: "Rotwailer",
      filename: "obraz5.jpg",
      category: 2,
      downloads: 43,
    },
    { id: 5, alt: "Audi", filename: "obraz6.jpg", category: 3, downloads: 11 },
    { id: 6, alt: "kotki", filename: "obraz7.jpg", category: 2, downloads: 22 },
    { id: 7, alt: "Róża", filename: "obraz8.jpg", category: 1, downloads: 33 },
    {
      id: 8,
      alt: "Świnka morska",
      filename: "obraz9.jpg",
      category: 2,
      downloads: 123,
    },
    {
      id: 9,
      alt: "Foksterier",
      filename: "obraz10.jpg",
      category: 2,
      downloads: 22,
    },
    {
      id: 10,
      alt: "Szczeniak",
      filename: "obraz11.jpg",
      category: 2,
      downloads: 12,
    },
    {
      id: 11,
      alt: "Garbus",
      filename: "obraz12.jpg",
      category: 3,
      downloads: 321,
    },
  ];

  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "Kwiaty", isOn: true },
    { id: 2, name: "Zwierzęta", isOn: true },
    { id: 3, name: "Samochody", isOn: true },
  ]);

  const [photos, setPhotos] = useState(images);

  const toggleCategory = (id: number) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, isOn: !cat.isOn } : cat))
    );
  };

  const incrementDownloads = (id: number) => {
    setPhotos((prev) =>
      prev.map((photo) =>
        photo.id === id ? { ...photo, downloads: photo.downloads + 1 } : photo
      )
    );
  };

  const activeCategories = categories.filter((c) => c.isOn).map((c) => c.id);
  const filteredImages = photos.filter((photo) =>
    activeCategories.includes(photo.category)
  );

  return (
    <div className="p-5">
      <h1>Kategorie zdjęć</h1>
      {categories.map((category) => (
        <div key={category.id} className="form-check-inline form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id={`cat-${category.id}`}
            checked={category.isOn}
            onClick={() => toggleCategory(category.id)}
          />
          <label className="form-check-label" htmlFor={category.name}>
            {category.name}
          </label>
        </div>
      ))}
      <div className="row g-0">
        {filteredImages.map((image) => (
          <div key={image.id} className="col-md-auto g-0 p-1 mb-2">
            <img
              src={`${process.env.PUBLIC_URL}/assets/${image.filename}`}
              alt={image.alt}
              className="rounded"
            />
            <h4>Pobrań: {image.downloads}</h4>
            <button
              type="button"
              className="btn btn-success"
              onClick={() => {
                incrementDownloads(image.id);
              }}
            >
              Pobierz
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
