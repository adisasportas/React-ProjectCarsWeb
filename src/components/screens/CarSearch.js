import React, { useState, useEffect } from 'react';
import "../screens-css/CarsSearch.css";

// Filters by brand, and also by year when the year filter is open
export const filterCars = (cars, brand, year, filterByYear) => {
  const b = brand.trim().toLowerCase();
  const y = year.trim();
  return cars.filter(car => {
    const brandMatch = String(car.make ?? '').toLowerCase().includes(b);
    const yearMatch = !filterByYear || String(car.year ?? '').includes(y);
    return brandMatch && yearMatch;
  });
};

const CarsSearch = () => {
  const [cars, setCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [yearSearchTerm, setYearSearchTerm] = useState('');
  const [showYearSearch, setShowYearSearch] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    fetch("https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records?limit=35")
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setCars(data.results || []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setError('Error fetching data');
        setLoading(false);
      });
  }, []);

  const visibleCars = filterCars(cars, searchTerm, yearSearchTerm, showYearSearch);

  return (
    <div className="CarsSearchcars-page">
      <div className="CarsSearchcontainer">
        <div className="CarsSearch-container">
          <input
            className="CarsSearchSearch-input"
            type="text"
            placeholder="Enter the desired brand"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <p className="textMoreFilter">*By clicking the button you can filter the year of manufacture of the brand you entered</p>
          <button className="CarsSearchButton" onClick={() => setShowYearSearch(!showYearSearch)}>
            Search by Year
          </button>
          {showYearSearch && (
            <input
              className="CarsSearchSearch-input"
              type="text"
              placeholder="Enter the desired year"
              value={yearSearchTerm}
              onChange={e => setYearSearchTerm(e.target.value)}
            />
          )}
        </div>
        {error && <p className="CarsSearcherror-message">Error: {error}</p>}
        {loading ? (
          <p className="CarsSearchloading-message">Loading...</p>
        ) : (
          <div className="CarsSearch-list">
            {visibleCars.length === 0 && <p>No cars match your search.</p>}
            {visibleCars.map((car, index) => {
              const isSelected = selectedCar === car;
              return (
                <div
                  key={`${car.make}-${car.model}-${car.year}-${index}`}
                  className={`CarsSearch-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCar(car)}
                >
                  <div className="CarsSearch-property">Brand Car: {car.make}</div>
                  {showYearSearch && <div className="CarsSearch-property">Year Car: {car.year}</div>}
                  {isSelected && (
                    <div className="additional-details">
                      <div className="CarsSearch-property">Model Car: {car.model}</div>
                      <div className="CarsSearch-property">VClass Car: {car.vclass}</div>
                      <button className="close-button" onClick={(e) => { e.stopPropagation(); setSelectedCar(null); }}>Close</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarsSearch;
