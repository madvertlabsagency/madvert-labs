import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

const handle = delayRender('Loading brand fonts');
const faces = [
  new FontFace('Fraunces', `url(${staticFile('fonts/Fraunces.ttf')}) format('truetype')`, {weight: '100 900'}),
  new FontFace('Oswald', `url(${staticFile('fonts/Oswald.ttf')}) format('truetype')`, {weight: '200 700'}),
  new FontFace('Inter', `url(${staticFile('fonts/Inter.ttf')}) format('truetype')`, {weight: '100 900'}),
  new FontFace('Bebas Neue', `url(${staticFile('fonts/BebasNeue.ttf')}) format('truetype')`, {weight: '400'}),
  new FontFace('Manrope', `url(${staticFile('fonts/Manrope.ttf')}) format('truetype')`, {weight: '200 800'}),
  new FontFace('Cinzel', `url(${staticFile('fonts/Cinzel.ttf')}) format('truetype')`, {weight: '400 900'}),
  new FontFace('Montserrat', `url(${staticFile('fonts/Montserrat.ttf')}) format('truetype')`, {weight: '100 900'}),
  new FontFace('Outfit', `url(${staticFile('fonts/Outfit.woff2')}) format('woff2')`, {weight: '100 900'}), // Panther Patch (from their site)
];
Promise.all(faces.map((f) => f.load()))
  .then((loaded) => {
    loaded.forEach((f) => document.fonts.add(f));
    continueRender(handle);
  })
  .catch((err) => cancelRender(err));
