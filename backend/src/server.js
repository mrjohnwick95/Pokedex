import http from 'http';
import { parse } from 'url';
import { jsonResponse, notFound, requireJson } from './utils.js';
import { loginHandler } from './auth.js';
import { listPokemonsHandler, getPokemonHandler } from './pokeProxy.js';
import { saveSearchHandler, getUserSearchesHandler } from './pokedb.js';

const server = http.createServer(async (req, res) => {
  const url = parse(req.url, true);
  try {
    if (req.method === 'POST' && url.pathname === '/login') {
      await loginHandler(req, res);
      return;
    }
    if (req.method === 'GET' && url.pathname === '/pokemons') {
      await listPokemonsHandler(req, res, url.query);
      return;
    }
    if (req.method === 'GET' && url.pathname.startsWith('/pokemons/')) {
      await getPokemonHandler(req, res, url.pathname.split('/')[2]);
      return;
    }
    if (req.method === 'POST' && url.pathname === '/searches') {
      await saveSearchHandler(req, res);
      return;
    }
    if (req.method === 'GET' && url.pathname.startsWith('/users/') && url.pathname.endsWith('/searches')) {
      const userId = url.pathname.split('/')[2];
      await getUserSearchesHandler(req, res, userId);
      return;
    }
    notFound(res);
  } catch (err) {
    jsonResponse(res, 500, { error: String(err) });
  }
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Backend listening on', PORT));