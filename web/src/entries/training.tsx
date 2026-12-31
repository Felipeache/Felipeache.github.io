import '../layout/base.css';
import '../pages/training/training.css';
import { TrainingPage } from '../pages/training/TrainingPage';
import { boot } from './boot';

// The data files are plain scripts the page loads first; the daily jobs only rewrite those.
boot(<TrainingPage data={window.ATHLETE} best={window.TRAINING_DATA?.pbs?.best} recovery={window.ATHLETE_PRIVATE?.recovery} />);
