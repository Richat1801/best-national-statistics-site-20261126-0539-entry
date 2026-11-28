// Indonesia in Numbers — router and boot.
//
// Hash routes, one per section: #/ (home), #/population, #/economy,
// #/health, #/education, #/regions, #/about. An unknown hash falls back to
// the home page. The nav highlights the page you are on.

import { homePage, populationPage, economyPage, healthPage, educationPage, regionsPage, aboutPage, mountPage } from './views.js';

const PAGES = {
  home: { render: homePage, title: 'Indonesia in Numbers' },
  population: { render: populationPage, title: 'Population — Indonesia in Numbers' },
  economy: { render: economyPage, title: 'Economy — Indonesia in Numbers' },
  health: { render: healthPage, title: 'Health — Indonesia in Numbers' },
  education: { render: educationPage, title: 'Education — Indonesia in Numbers' },
  regions: { render: regionsPage, title: 'Regions — Indonesia in Numbers' },
  about: { render: aboutPage, title: 'About — Indonesia in Numbers' },
};

const view = document.getElementById('view');

function routeFromHash() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '');
  return PAGES[hash] ? hash : 'home';
}

function render() {
  const route = routeFromHash();
  view.innerHTML = PAGES[route].render();
  document.title = PAGES[route].title;
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('current', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  mountPage(route);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
