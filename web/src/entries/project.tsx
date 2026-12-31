import '../layout/base.css';
import '../pages/project/project.css';
import type { Slug } from '../pages/project/content';
import { ProjectPage } from '../pages/project/ProjectPage';
import { boot } from './boot';

boot(<ProjectPage slug={document.getElementById('root')!.dataset.project as Slug} />);
