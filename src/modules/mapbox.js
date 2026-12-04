import {loadJson} from './assets.js';
import {initEarth} from './scene.js';

const sdk = 'https://api.mapbox.com/mapbox-gl-js/v3.35.0';
const surabaya = [112.75, -7.25];

function loadResource(element) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(false), 12000);
    function finish(ok) {
      clearTimeout(timer);
      element.onload = element.onerror = null;
      if (ok) resolve();
      else {
        element.remove();
        reject(new Error('Sumber Mapbox belum tersedia.'));
      }
    }
    element.onload = () => finish(true);
    element.onerror = () => finish(false);
    document.head.append(element);
  });
}

async function loadSDK() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = sdk + '/mapbox-gl.css';
  const js = document.createElement('script');
  js.src = sdk + '/mapbox-gl.js';
  await Promise.all([loadResource(css), loadResource(js)]);
  return window.mapboxgl;
}

export async function initHeroGlobe() {
  const wrap = document.querySelector('#earth-wrap');
  const controls = document.querySelector('.earth-control');
  const status = document.querySelector('#earth-status');
  const fallback = () => initEarth().catch(() => {});
  if (document.querySelector('#packed-assets') || !['http:', 'https:'].includes(location.protocol)) {
    return fallback();
  }

  const config = await loadJson('src/data/mapbox.json').catch(() => null);
  const token = typeof config?.publicToken === 'string' ? config.publicToken.trim() : '';
  if (!token?.startsWith('pk.') || token.length < 4) return fallback();

  const container = document.createElement('div');
  container.id = 'mapbox-earth';
  container.className = 'mapbox-earth';
  container.setAttribute('aria-label', 'Globe Mapbox berpusat di Indonesia');
  let map, observer, timer, failed = false;

  function useLocalGlobe() {
    if (failed) return;
    failed = true;
    clearTimeout(timer);
    observer?.disconnect();
    map?.remove();
    container.remove();
    wrap.classList.remove('mapbox-ready');
    wrap.querySelector('.earth-fallback').hidden = false;
    controls.hidden = true;
    status.textContent = 'Mapbox belum tersedia. Menampilkan globe lokal.';
    status.hidden = false;
    void fallback();
  }

  try {
    const gl = await loadSDK();
    if (!gl?.supported()) return useLocalGlobe();
    wrap.append(container);
    map = new gl.Map({
      container, accessToken: token, style: config.style,
      projection: 'globe', center: [113, -4],
      zoom: Math.log2(Math.max(wrap.clientWidth, 180) / 180),
      minZoom: -1, maxZoom: 4, scrollZoom: false,
      attributionControl: true, cooperativeGestures: true
    });
    timer = setTimeout(useLocalGlobe, 18000);
    map.on('error', event => {
      if (!wrap.classList.contains('mapbox-ready') || [401, 403].includes(event.error?.status)) useLocalGlobe();
    });
    map.on('webglcontextlost', useLocalGlobe);
    map.once('load', () => {
      if (failed) return;
      clearTimeout(timer);
      const marker = document.createElement('span');
      marker.className = 'surabaya-marker';
      marker.textContent = 'Surabaya';
      new gl.Marker({element: marker, anchor: 'bottom'}).setLngLat(surabaya).addTo(map);
      wrap.classList.add('mapbox-ready');
      wrap.querySelector('.earth-fallback').hidden = true;
      controls.hidden = false;
      const turn = delta => {
        const center = map.getCenter();
        map.easeTo({center: [center.lng + delta, center.lat],
          duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350});
      };
      document.querySelector('#earth-prev').onclick = () => turn(-15);
      document.querySelector('#earth-next').onclick = () => turn(15);
      map.getCanvas().setAttribute('aria-label', 'Globe Mapbox. Gunakan tombol panah untuk menjelajah.');
      map.resize();
    });
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(() => map.resize());
      observer.observe(wrap);
    }
  } catch {
    useLocalGlobe();
  }
}
