import express from 'express';
import { albums } from './albums.js';

const port = 3001;
const server = express();

server.use(express.static('frontend'));
server.use(onEachRequest);
server.get('/api/test', onGetTest);
server.get('/api/test2', onGetTest2);
server.get('/api/failing', onGetFailing)
server.get('/api/albums', onGetAlbums)
server.get('/api/albums/:id', onGetAlbumsIndividual)
server.get('/api/firstAlbum', getFirstAlbumByArtist);
server.listen(port, onServerReady);

function onGetTest(request, response) {
    response.json("testing - testing");
}

function onGetTest2(request, response) {
    response.json(
        {"hello":"world",
        "42":parseInt(42),
        "what's up":"doc"}
    );
}

function onGetAlbums(request, response) {
    response.json(
        albums
    )
}



function onGetAlbumsIndividual(request, response) {
    const id = parseInt(request.params.id)
    let i = 0;
    while (i < albums.length) {
        if (albums[i].id === id){
            response.json(albums[i])
            return
        
        }
        i = i + 1;
    }
    response.status(404).send()    
}




function onGetFailing(request, response){
    response.json(
        failure
    )
}

function onEachRequest(request, response, next){
    console.log(new Date(), request.method, request.url);
    next()
}

function onServerReady() {
    console.log('webserver running on port', port)
}

function getFirstAlbumByArtist(req, res) {
  const { artist } = req.query;

  if (!artist) {
    return res.status(400).json({ error: 'Missing artist query parameter' });
  }

  // Filter albums by artist (case-insensitive)
  const artistAlbums = albums.filter(
    a => a.artist.toLowerCase() === artist.toLowerCase()
  );

  if (artistAlbums.length === 0) {
    return res.status(404).json({ error: `No albums found for artist "${artist}"` });
  }

  // Sort by year ascending
  artistAlbums.sort((a, b) => a.year - b.year);

  // Return the first one
  res.json(artistAlbums[0]);
}

