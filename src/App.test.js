import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { startAdminSession } from './lib/adminAuth';

beforeEach(() => {
  window.sessionStorage.clear();
  window.history.pushState({}, '', '/');
});

test('renders brand name in navigation', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/El Salto del Fraile/i);
  expect(brandElements.length).toBeGreaterThan(0);
});

test('public navigation opens the services page', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Servicios & Eventos' }));
  expect(screen.getByRole('heading', { name: 'Servicios y Eventos' })).toBeInTheDocument();
});

test('public navigation opens the administrative login', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Panel Admin' }));
  expect(screen.getByRole('heading', { name: 'Acceso administrativo' })).toBeInTheDocument();
});

test('administrative login accepts the configured credentials', () => {
  window.history.pushState({}, '', '/acceso');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Correo electrónico'), {
    target: { value: 'admin@admin.com.pe' },
  });
  fireEvent.change(screen.getByLabelText('Contraseña'), {
    target: { value: 'admin 123' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

  expect(screen.getByRole('heading', { name: 'Buen día, Administrador' })).toBeInTheDocument();
});

test('administrative login rejects incorrect credentials', () => {
  window.history.pushState({}, '', '/acceso');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Correo electrónico'), {
    target: { value: 'admin@admin.com.pe' },
  });
  fireEvent.change(screen.getByLabelText('Contraseña'), {
    target: { value: 'incorrecta' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

  expect(screen.getByRole('status')).toHaveTextContent('El correo o la contraseña no son correctos.');
});

test('admin route redirects visitors without a session to login', () => {
  window.history.pushState({}, '', '/admin');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Acceso administrativo' })).toBeInTheDocument();
});

test('admin navigation opens the reservations workspace', () => {
  startAdminSession();
  window.history.pushState({}, '', '/admin');
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /^Reservas/ }));
  expect(screen.getByRole('heading', { name: 'Control de Reservas & Mesas' })).toBeInTheDocument();
});
