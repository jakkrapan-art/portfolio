import { fireEvent, render, screen, within } from '@testing-library/react';
import ProjectShowcase from './components/project-showcase';
import Contact from './components/contact';
import { formatDate, formatDuration } from './utils/date';

const projectsYaml = `
- id: 1
  project_name: "Web Game"
  engine: "Unity"
  cover: "./cover-1.png"
  screenshots:
    - "./shot-1.png"
  description: "A game in the browser."
  my_responsibility:
    - "Gameplay"
  play:
    type: "game"
    url: "https://example.com/web-game"
- id: 2
  project_name: "Second Game"
  engine: "Unity"
  cover: "./cover-2.png"
  play:
    type: "game"
    url: "https://example.com/second-game"
- id: 3
  project_name: "Windows Game"
  engine: "Unity"
  cover: "./cover-3.png"
  play:
    type: "download"
    url: "https://example.com/download"
`;

const mockContentFile = (response: Partial<Response>) => {
  global.fetch = jest.fn().mockResolvedValue(response) as jest.Mock;
};

const findProject = async (name: string) =>
  within(await screen.findByRole('article', { name }));

describe('projects', () => {
  beforeEach(() => {
    mockContentFile({ ok: true, text: async () => projectsYaml });
  });

  test('shows the details without opening anything', async () => {
    render(<ProjectShowcase />);

    const project = await findProject('Web Game');
    expect(project.getByText('A game in the browser.')).toBeInTheDocument();
    expect(project.getByText('Gameplay')).toBeInTheDocument();
  });

  test('loads a game only after play is pressed, and unloads it on close', async () => {
    render(<ProjectShowcase />);

    const project = await findProject('Web Game');
    expect(project.queryByTitle('Web Game')).not.toBeInTheDocument();

    fireEvent.click(project.getByRole('button', { name: 'Play Web Game' }));
    expect(project.getByTitle('Web Game')).toHaveAttribute('src', 'https://example.com/web-game');

    fireEvent.click(project.getByRole('button', { name: 'Close Web Game' }));
    expect(project.queryByTitle('Web Game')).not.toBeInTheDocument();
  });

  test('starting a second game stops the first', async () => {
    render(<ProjectShowcase />);

    const first = await findProject('Web Game');
    const second = await findProject('Second Game');
    fireEvent.click(first.getByRole('button', { name: 'Play Web Game' }));
    fireEvent.click(second.getByRole('button', { name: 'Play Second Game' }));

    expect(first.queryByTitle('Web Game')).not.toBeInTheDocument();
    expect(second.getByTitle('Second Game')).toBeInTheDocument();
  });

  test('brings the game into view after its window has grown', async () => {
    const scrollIntoView = jest.fn(function (this: HTMLElement) {
      expect(this.querySelector('iframe')).not.toBeNull();
    });
    Element.prototype.scrollIntoView = scrollIntoView;
    render(<ProjectShowcase />);

    const project = await findProject('Web Game');
    expect(scrollIntoView).not.toHaveBeenCalled();
    fireEvent.click(project.getByRole('button', { name: 'Play Web Game' }));
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  test('a download project links out instead of playing', async () => {
    render(<ProjectShowcase />);

    const project = await findProject('Windows Game');
    const link = project.getByRole('link', { name: /download windows game/i });
    expect(link).toHaveAttribute('href', 'https://example.com/download');
    expect(project.queryByRole('button', { name: /play/i })).not.toBeInTheDocument();
  });

  test('choosing a screenshot changes the main picture', async () => {
    render(<ProjectShowcase />);

    const project = await findProject('Web Game');
    fireEvent.click(project.getByRole('button', { name: 'Show picture 2 of Web Game' }));
    expect(project.getByRole('img', { name: 'Web Game, picture 2' })).toHaveAttribute('src', './shot-1.png');
  });

  test('says so when the projects cannot be loaded', async () => {
    mockContentFile({ ok: false, status: 404, text: async () => 'not found' });
    render(<ProjectShowcase />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/projects could not be loaded/i);
  });
});

test('contact section keeps every way to get in touch', () => {
  render(<Contact />);

  expect(screen.getByRole('link', { name: 'jakkrapan.art@gmail.com' })).toHaveAttribute('href', 'mailto:jakkrapan.art@gmail.com');
  expect(screen.getByRole('link', { name: '086-750-1802' })).toHaveAttribute('href', 'tel:+66867501802');
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/jakkrapan-art');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/jakkrapan-thongphet-a81b30247/');
});

describe('dates', () => {
  test('formats a calendar date the same in every time zone', () => {
    expect(formatDate('2022-06-16')).toBe('June 16, 2022');
  });

  test.each([
    ['2026-12-31', '4 years 6 months'],
    ['2023-06-15', '0 years 11 months'],
    ['2023-06-16', '1 year 0 months'],
    ['2023-07-16', '1 year 1 month'],
  ])('duration from 2022-06-16 to %s is %s', (end, expected) => {
    expect(formatDuration('2022-06-16', new Date(end))).toBe(expected);
  });
});
