import { Router } from 'express';
import * as landers from '../services/landers.js';
import { flash, HttpError } from '../lib/http.js';
import { MACRO_LIST } from '../lib/macros.js';

export const landersRouter = Router();
const blank = { name: '', url: '', weight: 100, status: 'active' };

landersRouter.get('/', async (req, res) => {
  const rows = await landers.list();
  res.render('landers/index', { title: 'Landers', rows });
});

landersRouter.get('/new', (req, res) => {
  res.render('landers/form', { title: 'New lander', isNew: true, item: blank, statuses: landers.STATUSES, macroList: MACRO_LIST });
});

landersRouter.post('/', async (req, res) => {
  try {
    await landers.create(req.body);
    flash(req, 'success', 'Lander created');
    res.redirect('/landers');
  } catch (err) {
    if (!(err instanceof HttpError)) throw err;
    res.status(err.status).render('landers/form', { title: 'New lander', isNew: true, item: req.body, statuses: landers.STATUSES, macroList: MACRO_LIST, error: err.message });
  }
});

landersRouter.get('/:id', (req, res) => res.redirect(`/landers/${req.params.id}/edit`));

landersRouter.get('/:id/edit', async (req, res) => {
  const item = await landers.getById(req.params.id);
  if (!item) throw new HttpError(404, 'Lander not found');
  res.render('landers/form', { title: 'Edit lander', isNew: false, item, statuses: landers.STATUSES, macroList: MACRO_LIST });
});

landersRouter.post('/:id', async (req, res) => {
  try {
    await landers.update(req.params.id, req.body);
    flash(req, 'success', 'Lander updated');
    res.redirect('/landers');
  } catch (err) {
    if (!(err instanceof HttpError)) throw err;
    res.status(err.status).render('landers/form', { title: 'Edit lander', isNew: false, item: { id: req.params.id, ...req.body }, statuses: landers.STATUSES, macroList: MACRO_LIST, error: err.message });
  }
});

landersRouter.post('/:id/delete', async (req, res) => {
  try {
    await landers.remove(req.params.id);
    flash(req, 'success', 'Lander deleted');
  } catch (err) {
    if (!(err instanceof HttpError)) throw err;
    flash(req, 'error', err.message);
  }
  res.redirect('/landers');
});
