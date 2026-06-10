import { getAllRoutes, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const region = typeof req.query.region === 'string' ? req.query.region.toLowerCase() : '';
    const season = typeof req.query.season === 'string' ? req.query.season.toLowerCase() : '';
    const regions = await getListOfRegions();
    const seasons = await getListOfSeasons();
    const routes = await getAllRoutes();

    const filteredRoutes = routes.filter((route) => {
        const matchesRegion = !region || region === 'all' || route.region.toLowerCase() === region;
        const matchesSeason = !season || season === 'all' || route.bestSeason.toLowerCase() === season;

        return matchesRegion && matchesSeason;
    });

    res.render('routes/list', {
        title: 'Scenic Train Routes',
        regions,
        routes: filteredRoutes,
        seasons,
        query: {
            region,
            season
        }
    });
};