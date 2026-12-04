// Team page: member names from src/content/team.js.
import { team } from '../../content/team.js';
import { fill, listItems } from '../util.js';

export function render() {
  fill('team', listItems(team));
}
