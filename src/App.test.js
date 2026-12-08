import { render, screen, fireEvent } from '@testing-library/react';
import CarSearch, { filterCars } from './components/screens/CarSearch';

const cars = [
  { make: 'Toyota', model: 'Corolla', year: '2003', vclass: 'Compact' },
  { make: 'Toyota', model: 'Sequoia', year: '2010', vclass: 'SUV' },
  { make: 'Volkswagen', model: 'Jetta', year: '2003', vclass: 'Wagon' },
  { make: null, model: 'Unknown', year: 1999, vclass: '' },
];

test('filters by brand only', () => {
  expect(filterCars(cars, 'toy', '', false)).toHaveLength(2);
});

test('filters by brand and year together', () => {
  const result = filterCars(cars, 'toyota', '2003', true);
  expect(result).toHaveLength(1);
  expect(result[0].model).toBe('Corolla');
});

test('does not crash on missing make or numeric year', () => {
  expect(() => filterCars(cars, 'x', '19', true)).not.toThrow();
});

test('search page renders fetched cars and opens details', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ results: cars.slice(0, 3) }) })
  );
  render(<CarSearch />);
  fireEvent.click(await screen.findByText('Brand Car: Volkswagen'));
  expect(screen.getByText('Model Car: Jetta')).toBeInTheDocument();
});

test('add car form adds a car to the list', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ results: [] }) })
  );
  window.alert = jest.fn();
  const AddCar = require('./components/screens/AddCar').default;
  render(<AddCar />);
  const inputs = await screen.findAllByRole('textbox');
  fireEvent.change(inputs[0], { target: { name: 'make', value: 'Mazda' } });
  fireEvent.change(inputs[1], { target: { name: 'model', value: '3' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add Car' }));
  expect(screen.getByText('Brand Car: Mazda')).toBeInTheDocument();
});
