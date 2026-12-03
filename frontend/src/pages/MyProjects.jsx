import {
  DownloadCloud,
  NotebookPen,
  Globe2,
  Gamepad2,
  Monitor,
  Images,
  ArrowUpRight,
} from 'lucide-react';
import Section from '../components/Section';
import HudWindow from '../components/HudWindow';
import StaggerGrid from '../components/StaggerGrid';
import TickBar from '../components/TickBar';
import { useLanguage } from '../hooks/useLanguage';

const INTRO = `Here are some of the projects I've been working on. Check out the repositories below on GitHub to explore the code.`;

const PROJECTS = [
  {
    name: 'SmartOneDL',
    url: 'https://github.com/mali01001110/SmartOneDL',
    description: 'A basic download manager',
    stack: 'Python // Desktop',
    Icon: DownloadCloud,
  },
  {
    name: 'SmartOneNote',
    url: 'https://github.com/mali01001110/SmartOneNote',
    description: 'A standalone text editor',
    stack: 'Python // Desktop',
    Icon: NotebookPen,
  },
  {
    name: 'Servo Jeu Web',
    url: 'https://github.com/mali01001110/servo-jeu-web',
    description: 'A whack-a-mole game built with PixiJS',
    stack: 'JavaScript // PixiJS',
    Icon: Gamepad2,
  },
  {
    name: 'Portfolio Windows Desktop Y2K',
    url: 'https://github.com/mali01001110/Portfolio-Windows-Desktop-Y2K',
    description: 'A portfolio design inspired by retro Windows and Y2K',
    stack: 'React // TypeScript',
    Icon: Monitor,
  },
  {
    name: 'OVG Library',
    url: 'https://github.com/mali01001110/ovglibrary',
    description: 'A monochrome video game library browser powered by RAWG',
    stack: 'Next.js // TypeScript',
    Icon: Gamepad2,
  },
  {
    name: 'My Personal Website',
    url: 'https://github.com/mali01001110/yzwebsite',
    description: 'Professional portfolio website',
    stack: 'React // Django',
    Icon: Globe2,
  },
  {
    name: 'Aetherium Celeste',
    url: 'https://github.com/mali01001110/aetherium-web',
    description: 'A cinematic atlas of a fictional planetary system',
    stack: 'React // TypeScript',
    Icon: Globe2,
  },
  {
    name: 'PC Paradis',
    url: 'https://github.com/mali01001110/pc-paradis-ci',
    description: 'A PC hardware and gaming marketplace for Côte d’Ivoire',
    stack: 'React // Django REST',
    Icon: Monitor,
  },
  {
    name: 'Lyons Web Photo Gallery',
    url: 'https://github.com/mali01001110/lyons_web_photo_gallery',
    description: 'Family Photo Gallery React Web App',
    stack: 'React // TypeScript',
    Icon: Images,
  },
];

function MyProjects() {
  const { translate: t } = useLanguage();
  return (
    <Section id="projects" title="Projects" subtitle="System deployments // source available">
      <p className="prose">{t(INTRO)}</p>

      <HudWindow
        title="DEPLOYMENTS.EXE"
        tag={`${String(PROJECTS.length).padStart(2, '0')} ${t('FOUND')}`}
      >
        <StaggerGrid className="deploys">
          {PROJECTS.map(({ name, url, description, stack, Icon }, index) => (
            <article key={name} className="deploy">
              <span className="deploy__glyph" aria-hidden="true">
                <Icon size={26} />
              </span>

              <div className="deploy__body">
                <span className="deploy__id">
                  DEPLOY_{String(index + 1).padStart(3, '0')} // {stack}
                </span>
                <h3 className="deploy__name">&gt; {name}</h3>
                <p className="deploy__description">{t(description)}</p>
                <TickBar value={95} label="Build" />
              </div>

              <a
                className="deploy__action"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRight size={22} aria-hidden="true" />
                <span>{t('OPEN')}</span>
              </a>
            </article>
          ))}
        </StaggerGrid>
      </HudWindow>
    </Section>
  );
}

export default MyProjects;
