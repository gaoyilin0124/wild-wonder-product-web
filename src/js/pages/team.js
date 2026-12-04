// Team page: member names from src/content/team.js.
import { team } from '../../content/team.js';
import { esc, mount } from '../util.js';

export function render() {
  mount('[data-render="team"]', team.members.map((name) => `<li class="member" data-reveal><h2>${esc(name)}</h2></li>`).join(''));
}
