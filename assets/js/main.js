import { initTheme } from './modules/theme.js';
import { initNavigation } from './modules/navigation.js';
import { initImages } from './modules/images.js';
import { initFlowBackground } from './modules/flow-background.js';
import { initReveal } from './modules/reveal.js';
import { initHeroPitch } from './modules/hero-pitch.js';
import { initHeroKick } from './modules/hero-kick.js';
import { initPortraitClip } from './modules/portraits.js';
import { initCutOut } from './modules/portraits.js';
import { initProjectAccess } from './modules/project-access.js';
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
  initHeroKick,
  initPortraitClip,
  initCutOut,
  initProjectAccess,
  initDrills,
  initLineup,
  initFlipCards,
  initResources,
  initContactForm,
  initCoach,
  initFooter,
]) {
  try {
    Promise.resolve(start()).catch((error) => console.error(start.name, error));
  } catch (error) {
    console.error(start.name, error);
  }
}
