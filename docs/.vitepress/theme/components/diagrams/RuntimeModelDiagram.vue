<template>
  <DiagramFrame caption="Bir JavaScript çalışma zamanının parçaları: motor (bellek yığını ve çağrı yığını), host API'leri, görev kuyruğu, mikro görev kuyruğu ve olay döngüsü. Olay döngüsü, çağrı yığını boşaldığında önce bütün mikro görevleri, sonra sıradaki tek görevi yığına alır.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="rm-title rm-desc">
      <title id="rm-title">JavaScript çalışma zamanı modeli</title>
      <desc id="rm-desc">Solda JavaScript motoru: bellek yığını (heap) ve çağrı yığını (call stack). Sağda host API'leri: zamanlayıcılar, ağ, DOM olayları, dosya sistemi. Host API'lerinden görev kuyruğuna ok iner. Altta görev kuyruğu ve mikro görev kuyruğu, soldaki olay döngüsü kutusuna bağlanır; olay döngüsünden çağrı yığınına vurgulu bir ok çıkar.</desc>
      <defs>
        <marker id="rm-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="rm-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="rm-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="330" height="210" rx="6" />
      <text class="t-b" x="185" y="38">JavaScript motoru (V8, SpiderMonkey…)</text>

      <rect class="n-plain" x="36" y="56" width="150" height="160" rx="6" />
      <text class="t-b" x="111" y="76">Bellek yığını</text>
      <text class="t-xs t-muted" x="111" y="94">(heap)</text>
      <text class="t-sm" x="111" y="126">nesneler</text>
      <text class="t-sm" x="111" y="148">diziler</text>
      <text class="t-sm" x="111" y="170">fonksiyonlar</text>
      <text class="t-sm" x="111" y="192">kapanışlar</text>

      <rect class="n-plain" x="200" y="56" width="134" height="160" rx="6" />
      <text class="t-b" x="267" y="76">Çağrı yığını</text>
      <text class="t-xs t-muted" x="267" y="94">(call stack)</text>
      <rect class="n-accent" x="212" y="142" width="110" height="28" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="267" y="156">fn()</text>
      <rect class="n" x="212" y="176" width="110" height="28" rx="6" />
      <text class="t-sm" x="267" y="190">ana kod</text>

      <rect class="n-info" x="390" y="20" width="310" height="210" rx="6" />
      <text class="t-b t-on-info" x="545" y="44">Host API'leri</text>
      <text class="t-sm t-on-info" x="545" y="78">Zamanlayıcılar: setTimeout</text>
      <text class="t-sm t-on-info" x="545" y="100">Ağ: fetch, WebSocket</text>
      <text class="t-sm t-on-info" x="545" y="122">DOM olayları (tarayıcı)</text>
      <text class="t-sm t-on-info" x="545" y="144">Dosya ve ağ: fs, net (Node.js)</text>
      <text class="t-xs t-on-info" x="545" y="180">Uzun işler motorun dışında yürür;</text>
      <text class="t-xs t-on-info" x="545" y="198">bitince callback kuyruğa konur</text>

      <path class="l" d="M334 120 H386" marker-end="url(#rm-ah)" />

      <rect class="n-warn" x="390" y="262" width="310" height="52" rx="6" />
      <text class="t-b t-on-warn" x="545" y="280">Görev kuyruğu (task queue)</text>
      <text class="t-xs t-on-warn" x="545" y="300">setTimeout · kullanıcı olayları · I/O</text>

      <rect class="n-warn" x="390" y="330" width="310" height="52" rx="6" />
      <text class="t-b t-on-warn" x="545" y="348">Mikro görev kuyruğu</text>
      <text class="t-xs t-on-warn" x="545" y="368">Promise.then · await · queueMicrotask</text>

      <path class="l-warn" d="M545 230 V258" marker-end="url(#rm-ah-warn)" />

      <rect class="n-accent" x="20" y="262" width="330" height="120" rx="6" />
      <text class="t-b t-on-accent" x="185" y="282">Olay döngüsü (event loop)</text>
      <text class="t-sm t-on-accent t-start" x="40" y="310">1. Çağrı yığını boşalana kadar bekle</text>
      <text class="t-sm t-on-accent t-start" x="40" y="334">2. Bütün mikro görevleri çalıştır</text>
      <text class="t-sm t-on-accent t-start" x="40" y="358">3. Sıradaki tek görevi yığına al</text>

      <path class="l-warn" d="M390 288 H354" marker-end="url(#rm-ah-warn)" />
      <path class="l-warn" d="M390 356 H354" marker-end="url(#rm-ah-warn)" />
      <path class="l-accent" d="M267 262 V234" marker-end="url(#rm-ah-accent)" />
    </svg>
  </DiagramFrame>
</template>
