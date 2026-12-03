import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.scrollTo = () => {};
});

test('shows the new content after entering', () => {
  render(<App skipIntro />);
  expect(screen.getAllByText(/Zatoon Gharbia/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/University of Calicut/).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /visit live site/i })[0].getAttribute('href')).toBe('https://nottica.in');
  const resume = screen.getAllByRole('link', { name: /download resume/i })[0];
  expect(resume.getAttribute('href')).toMatch(/Mohammed_Rafid_ATS_Resume_Final\.pdf$/);
});

test('door opens to show skill detail', () => {
  render(<App skipIntro />);
  const door = screen.getByRole('button', { name: /Web Design & Development/ });
  expect(door.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(door);
  expect(door.getAttribute('aria-expanded')).toBe('true');
});

test('chat answers about education', () => {
  render(<App skipIntro />);
  fireEvent.click(screen.getByRole('button', { name: /ask rafid/i }));
  const input = screen.getByPlaceholderText(/ask about rafid/i);
  fireEvent.change(input, { target: { value: 'What did he study?' } });
  fireEvent.submit(input.closest('form'));
  expect(screen.getAllByText(/BBA/).length).toBeGreaterThan(1);
});

test('pull cord switches between dark and light mode', () => {
  render(<App skipIntro />);
  const before = document.documentElement.dataset.theme;
  fireEvent.click(screen.getByRole('switch', { name: /switch to (light|dark) mode/i }));
  expect(document.documentElement.dataset.theme).not.toBe(before);
  expect(['light', 'dark']).toContain(document.documentElement.dataset.theme);
});
