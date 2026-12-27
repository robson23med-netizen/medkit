/* Guarda o conjunto inteiro ou nada. A versão anterior continua valendo até a nova estar completa e a pessoa aceitar. */
const VERSAO = '1cb9125f';
const LISTA = [["assets/Ajustes-B9rlvqFY.js","9a39ad6bfe14b54fa07fa325a036fbe8a2775035ad98243c855be84056fb22a2",3962],["assets/Antimicrobianos-hyuBtedB.js","ee0ddbf00c428a441044b358cf53cf88d314d0320efc242fd77b926cdf927895",4811],["assets/Atender-CBxJ3zCM.js","45266a52eb019e7b15897310945080e762d7d84df811fc90e767fbaf401e124f",6397],["assets/Biblioteca-B8sGljO8.js","0d656148f72f60118ef3a7082c562ca911fae5759d3c410f67c38c4ae3ff128d",4172],["assets/Calculadoras-BS6i2gkw.js","c921919f6108590abd89695dd72e314c255043d013fca6fbbcddde0ab6d3229b",6179],["assets/Conhecimento-ytjA9tx8.js","29762d665f521983338f8c3cc6003afd34a51e5b5a0af921d8db6ea3d219c4ed",171057],["assets/Consulta-BYDLx3O-.js","da5e5a28914272c7fdbd0d4e0c2164303964cd5b1e3b7fe2f2287fd50e192e35",4581],["assets/Documentos-DJ_ifcfY.js","421b371fcbc2e518462f2eddd0899f19d1603767bc2da6e91046af860c04d555",9961],["assets/Enfermaria-BS2zkfZ7.js","895912e70647feb7fe08acccaaec093ac534df10bb11f481778d55aa58e2ca27",4184],["assets/Exames-JyOwSD5E.js","c8d301bd2368c2580fd69823bbebf24ee87fb6bf9a0455f5cbbee219ac41be05",4696],["assets/Farmacia-DenGM7t2.js","fe712c97435e9232b5429ba5b10dc67c72cbb1cca3d4af5b9816d06d8be99388",7113],["assets/Ficha-D6hqkvlH.js","8f7f34871a3c11e3a7dee0ff0b1c41efe6563d575ed2703a32addc5723a270f6",2696],["assets/Formulario-aoFitNtt.js","0852380f9e5f15d1d1b3ccee24d005e5cde5e15dc527b6825f7641e212ef5d60",4007],["assets/Internato-C4dWKOkf.js","dd26e8fa02bf5f9236cf8b36213c45fe8a021948df04d6cb19944e5c1ffce32d",7271],["assets/Pediatria-CXOC1BSi.js","ca0e160ae7cbde1b87f6c2d2b308e3f1e09033e23bf2faac53b0de7f1153d23c",5352],["assets/Procedimentos-DdeZlbjo.js","e421b30b6946b8a557f2793e84820f726ef6e9d7e66e1e9575f3f0cbce2ccdf7",2356],["assets/Revisao-w77sHgwn.js","b485af518284a1aa3f44ea21d25ca93f57ddbb43cdc7d2bc4cf65df2a8bc7863",4784],["assets/atkinson-hyperlegible-next-latin-400-normal-HfCMGMWj.woff2","07a07cb711e05d38730200968b3b23ad1bd1667b8adc3f2a2046661b6da462ab",11508],["assets/atkinson-hyperlegible-next-latin-600-normal-B-wLSCE2.woff2","2c331a41b77952435f7ed3262e556dba8f540ac6c46f04cd2a88679e430da3ef",12056],["assets/main-BErTadUv.js","7686894ce877465c7f0992cb10f82e395509cab4fac03a51fc644b0c8032a563",343964],["assets/main-lWAJ-hrv.css","de84825936ac00ecba6694e6109f37286d5755e5f96475de61498b9bbd240f17",14541],["assets/pdf-DMamtlx1.js","bd7c95eaa311c0a649157717dd1af15ac31bf62413f929ac5e8f63e794d331cc",443918],["assets/pdf.worker.min-CIqJB0yW.mjs","1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa",1271915],["icone-192.png","e14c2f04473f6d0333eaffea8f3fa49939bbad63a979203dc77e6da46bd20590",4158],["icone-512.png","aae11bab9a9083b763f84fbe45e04239a378edf736a2061176bb0e9f06f27050",11633],["index.html","22300dd8da26fdb7ba6962e0090e3aa9a134601577d80c907c06ca10cfae2033",1143],["manifest.webmanifest","a4f80b32b137d1079474fd5c2cde7d78cd482760a64a5dbf1525bf3729510d70",470],["pocket-192.png","b6f6ad4567a2011c77acd2233fbaeec0a40db96577b624126da2be36cd63aef0",4209],["pocket-512.png","6c93fed602b4881ba262f55998d61d6657ef2366b8982569ec2b94283eb9160c",11975],["pocket.html","25dbf620fbc01b20d56b5ec48cdc7cab2d9c89955ea4e0bcf92195e484795cd9",1194],["pocket.webmanifest","98d6d13e72e48c52d8b47a875d8b5b5a4c422fa6f56aff650adbd649e27b2e38",356],["MedKit-Atender.html","2ceb065e37dfb1ad046bcff0ba279e0d53ff4c13997ba5b4f353462761290e57",31842]];
const CACHE = `medkit-${VERSAO}`;
const url = (f) => new URL(f, self.registration.scope).href;
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

async function instalar() {
  const c = await caches.open(CACHE);
  try {
    for (let i = 0; i < LISTA.length; i += 6) {
      await Promise.all(LISTA.slice(i, i + 6).map(async ([f, soma]) => {
        const r = await fetch(url(f), { cache: 'reload' });
        if (!r.ok) throw new Error(f);
        const corpo = await r.arrayBuffer();
        if (hex(await crypto.subtle.digest('SHA-256', corpo)) !== soma) throw new Error(`${f} não confere`);
        await c.put(url(f), new Response(corpo, { headers: { 'content-type': r.headers.get('content-type') ?? '' } }));
      }));
    }
  } catch (e) { await caches.delete(CACHE); throw e; }
}
self.addEventListener('install', (e) => e.waitUntil(instalar()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('medkit-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => {
  if (e.data === 'ativar') self.skipWaiting();
  if (e.data === 'conferir') e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const tem = new Set((await c.keys()).map((r) => r.url));
    e.ports[0].postMessage({ completo: LISTA.every(([f]) => tem.has(url(f))), arquivos: LISTA.length, bytes: LISTA.reduce((s, x) => s + x[2], 0), versao: VERSAO });
  })());
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/suspensoes.json')) return;
  u.search = ''; u.hash = '';
  if (u.pathname.endsWith('/')) u.pathname += 'index.html';
  else if (u.pathname.endsWith('/pocket')) u.pathname += '.html';
  e.respondWith((async () => (await (await caches.open(CACHE)).match(u.href)) ?? fetch(e.request))());
});

