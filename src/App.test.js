import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// La API se simula: el login solo acepta la contraseña configurada y el resto devuelve listas vacías.
beforeEach(() => {
  window.fetch = async (url, options = {}) => {
    if (url === '/api/login') {
      const { password } = JSON.parse(options.body);
      return password === 'admin 123'
        ? { ok: true, status: 200, json: async () => ({ token: 'token-de-prueba' }) }
        : { ok: false, status: 401, json: async () => ({ error: 'El correo o la contraseña no son correctos.' }) };
    }
    return { ok: true, status: 200, json: async () => [] };
  };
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

test('administrative login accepts the configured credentials', async () => {
  window.history.pushState({}, '', '/acceso');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Correo electrónico'), {
    target: { value: 'admin@admin.com.pe' },
  });
  fireEvent.change(screen.getByLabelText('Contraseña'), {
    target: { value: 'admin 123' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

  expect(await screen.findByRole('heading', { name: 'Buen día, Administrador' })).toBeInTheDocument();
});

test('administrative login rejects incorrect credentials', async () => {
  window.history.pushState({}, '', '/acceso');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Correo electrónico'), {
    target: { value: 'admin@admin.com.pe' },
  });
  fireEvent.change(screen.getByLabelText('Contraseña'), {
    target: { value: 'incorrecta' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

  expect(await screen.findByText('El correo o la contraseña no son correctos.')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('El correo o la contraseña no son correctos.');
});

test('admin route redirects visitors without a session to login', () => {
  window.history.pushState({}, '', '/admin');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Acceso administrativo' })).toBeInTheDocument();
});

test('admin navigation opens the reservations workspace', () => {
  window.sessionStorage.setItem('admin-session', 'token-de-prueba');
  window.history.pushState({}, '', '/admin');
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /^Reservas/ }));
  expect(screen.getByRole('heading', { name: 'Control de Reservas & Mesas' })).toBeInTheDocument();
});
