import '../layout/base.css';
import '../pages/metro/metro.css';
import { MetroPage } from '../pages/metro/MetroPage';
import { boot } from './boot';

// data/metro.js is a plain script the page loads first; the sync job only rewrites that.
boot(<MetroPage data={window.METRO_DATA} />);
