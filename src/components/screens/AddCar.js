import { useState } from 'react';
import { useCars } from '../../hooks/useCars';
import '../screens-css/AddCar.css';

const EMPTY_FORM = { make: '', model: '', year: '', vclass: '' };

const AddCar = () => {
  const { cars, setCars, loading, error } = useCars(15);
  const [form, setForm] = useState(EMPTY_FORM);
  const { make, model, year, vclass } = form;

  // One change handler for all inputs, based on the input's name
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!make.trim() || !model.trim()) {
      alert('Please enter at least a brand and a model');
      return;
    }
    const newCar = { make, model, year: parseInt(year, 10) || year, vclass };
    setCars((currentCars) => [...currentCars, newCar]);
    setForm(EMPTY_FORM);
    alert('Car added successfully!');
  };

  return (
    <div className="Cars">
      {error && <p className="error-message">{error}</p>}
      {loading ? (
        <p className="loading-message">Loading...</p>
      ) : (
        <>
          <div className="add-car-background pic-container">
            <div className="containerdivinput">
              <h1>Add Car</h1>
              <form onSubmit={handleSubmit}>
                <div>
                  <label>Brand Car :</label>
                  <input
                    type="text"
                    className="addcar"
                    name="make"
                    value={make}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label>Model Car :</label>
                  <input
                    type="text"
                    className="addcar"
                    name="model"
                    value={model}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label>Year Car :</label>
                  <input
                    type="text"
                    className="addcar"
                    name="year"
                    value={year}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label>Class Car :</label>
                  <input
                    type="text"
                    className="addcar"
                    name="vclass"
                    value={vclass}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="addcar">
                  Add Car
                </button>
              </form>
            </div>
          </div>
          <div className="car-list">
            {cars.map((car, index) => (
              <div key={index} className="car-item">
                <div className="car-property">Brand Car: {car.make}</div>
                <div className="car-property">Model Car: {car.model}</div>
                <div className="car-property">Year Car: {car.year}</div>
                <div className="car-property">Class Car: {car.vclass}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AddCar;
