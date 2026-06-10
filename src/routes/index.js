import { Router } from 'express';
import routesRouter from './routes/index.js';
import scenariosRouter from './scenarios.js';

const router = Router();

const homePage = (req, res) => {
    res.render('home', { title: 'Kizuna Rail' });
};

const aboutPage = (req, res) => {
    res.render('about', { title: 'About' });
};

const testErrorPage = (req, res, next) => {
    const err = new Error('This is a test error so you can see what it looks like.');
    err.status = 500;
    next(err);
};

router.get('/', homePage);
router.get('/about', aboutPage);
router.get('/404', (req, res) => res.status(404).render('errors/404', { title: 'Page Not Found' }));
router.get('/500', testErrorPage);
router.use('/routes', routesRouter);
router.use('/scenarios', scenariosRouter);

export default router;