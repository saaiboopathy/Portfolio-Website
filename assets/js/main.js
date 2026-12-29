import { initTheme } from './modules/theme.js';
import { initNavigation } from './modules/navigation.js';
import { initImages } from './modules/images.js';
import { initFlowBackground } from './modules/flow-background.js';
import { initReveal } from './modules/reveal.js';
import { initHeroPitch } from './modules/hero-pitch.js';
import { initProjectTabs } from './modules/project-tabs.js';
import { initDrills } from './modules/drills.js';
import { initLineup } from './modules/lineup.js';
import { initFlipCards } from './modules/flip-cards.js';
import { initResources } from './modules/resources.js';
import { initContactForm } from './modules/contact-form.js';
import { initCoach } from './modules/coach.js';
import { initFooter } from './modules/footer.js';

document.documentElement.classList.add('js');

// One broken feature should never stop the rest of the page.
for (const start of [
  initTheme,
  initNavigation,
  initImages,
  initFlowBackground,
  initReveal,
  initHeroPitch,
  initProjectTabs,
  initDrills,
  initLineup,
  initFlipCards,
  initResources,
  initContactForm,
  initCoach,
  initFooter,
]) {
  try {
    start();
  } catch (error) {
    console.error(start.name, error);
  }
}
