/* Guarda o conjunto inteiro ou nada. A versão anterior continua valendo até a nova estar completa e a pessoa aceitar. */
const VERSAO = 'f6704ecb';
const LISTA = [["assets/Ajustes-BBBrpv9S.js","2d77952c6d7a561d426f7da846ceb2da76e020215ee6153311f5a042be7529bb",3962],["assets/Antimicrobianos-BDptRIAS.js","3808b7531993ce1df1a01eca457c06535fd40a14a51795a8426e2fee5bb53bd5",4811],["assets/Atender-CSQjR6F3.js","9759e97a0d739cbd8e5bcc58a9cdb3842e8cd0404934003c74933a3d25db7762",5308],["assets/Biblioteca-DRF_Q3CB.js","722cd04bafd2ec3223d79b08e5ec3cc9f3f8bf5c69f07dd5572f982803a3536e",4172],["assets/Calculadoras-DF2puGcv.js","5efdc25caeb573860c6c4cec5c52e62bddca6da4d57bf49dc9a271f684c83e2b",6174],["assets/Conhecimento-lUHFh40n.js","037012e5ba94ed66d5929acd0bd8d977ad33320932e9e133f1e2bf53b60383cd",171048],["assets/Consulta-DJplJLCH.js","004ad19243632719aa97f7ebdffcff94d009e066517b6d6a637aeb753b8e15d2",4586],["assets/Documentos-M3BPRLUM.js","11fb9dafdb1b13c4315a92268f2b25a3d2f1f844974bbe0a4b06c2bfc04addd9",9950],["assets/Enfermaria-GJv47H8u.js","673d197457a43c34e7f6a1e782d2e6bbfa9b45da2b543dfc7e93dc968766cbde",4177],["assets/Exames-DEf_f738.js","ae6d93c6c5379997a151a6d3911cceb0c205ba7cc5cde18232e0670e1eff038b",4696],["assets/Farmacia-CadBucHr.js","64b93906b8acb626c0e7a69318c6ff1e4ac3792f20c4c687ddb0c2f77216dc91",7050],["assets/Ficha-Dybj_938.js","34fe2550c671b9b72dc5a68e9effa5b21924849a8586fa65249c26df19c44dba",2740],["assets/Formulario-ACM1LuGh.js","91d63bc6222004d29b48298e9f2b9ef0ba9f72941830268c4c744718c30b0f18",4007],["assets/Internato-BWfhowiv.js","decfe92471ecd48a212a61f0d60c86189ebdd77e08080b67d5808fa563403700",7266],["assets/Pediatria-Cp7FUbz1.js","6852b2523e0846db379ff775953d82293fe9a0e864afd6caf2261b1149a2ddf1",5349],["assets/Procedimentos-DD4GLSjG.js","2f96b8068fc18e8625921b247769b8d3a949fb57e1f2acb8b5bc715ab876d965",2356],["assets/Revisao-OAPmX2Hd.js","520b59c8676d67e8430ea222e71618bdb1c0b7978fac167a5583aeaa9c2ba16a",4784],["assets/atkinson-hyperlegible-next-latin-400-normal-HfCMGMWj.woff2","07a07cb711e05d38730200968b3b23ad1bd1667b8adc3f2a2046661b6da462ab",11508],["assets/atkinson-hyperlegible-next-latin-600-normal-B-wLSCE2.woff2","2c331a41b77952435f7ed3262e556dba8f540ac6c46f04cd2a88679e430da3ef",12056],["assets/main-D8T9405Z.css","ef793b5429dbae77cda7c43c0c3c359dc55188e41e8ba20f1cee0ca2dc5a678f",12939],["assets/main-d8V8suti.js","a72dd2c94375182c3640a369934962bad1015e38547d7b693ae066389d7e41c9",339684],["assets/pdf-DMamtlx1.js","bd7c95eaa311c0a649157717dd1af15ac31bf62413f929ac5e8f63e794d331cc",443918],["assets/pdf.worker.min-CIqJB0yW.mjs","1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa",1271915],["icone-192.png","e14c2f04473f6d0333eaffea8f3fa49939bbad63a979203dc77e6da46bd20590",4158],["icone-512.png","aae11bab9a9083b763f84fbe45e04239a378edf736a2061176bb0e9f06f27050",11633],["index.html","b3b4f4ba28dd6d27b8b21d9d536be7fbcba76459e31e4c51e3f04828007b292a",1143],["manifest.webmanifest","a4f80b32b137d1079474fd5c2cde7d78cd482760a64a5dbf1525bf3729510d70",470],["pocket-192.png","b6f6ad4567a2011c77acd2233fbaeec0a40db96577b624126da2be36cd63aef0",4209],["pocket-512.png","6c93fed602b4881ba262f55998d61d6657ef2366b8982569ec2b94283eb9160c",11975],["pocket.html","1b5389d94345f519ad1da5b49948c5f5b789752302150432aeb5e797a0f1a8d7",1194],["pocket.webmanifest","98d6d13e72e48c52d8b47a875d8b5b5a4c422fa6f56aff650adbd649e27b2e38",356]];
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
