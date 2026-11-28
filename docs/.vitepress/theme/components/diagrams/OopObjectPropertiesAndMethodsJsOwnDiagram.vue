<template>
  <DiagramFrame caption="Soldaki prototip zinciri, sağdaki araçların ne gördüğünü belirler. k nesnesinin kendi özellikleri ad ve yil'dir. Kitap.prototype'ta sınıf gövdesinden gelen constructor ve kunye sayılamaz, atamayla eklenen raf sayılabilir. Object.keys, JSON.stringify ve Object.hasOwn yalnızca nesnenin kendisine bakar; for...in ve in operatörü zinciri de dolaşır. for...in yalnızca sayılabilir özellikleri gördüğü için raf'ı listeler ama kunye'yi listelemez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c402c-title c402c-desc">
      <title id="c402c-title">JavaScript'te kendi ve kalıtılmış özellikler ve onları gören araçlar</title>
      <desc id="c402c-desc">Solda üç kutu alt alta: k nesnesi (ad ve yil), Kitap.prototype (sayılamaz constructor ve kunye, sayılabilir raf) ve Object.prototype; aralarında aşağı doğru [[Prototype]] okları var. Sağda beş satırlık bir liste var. Object.keys(k) ve JSON.stringify(k) ad ve yil'i görür, Object.hasOwn(k, 'kunye') false döndürür; bu üçünün kapsamı yalnızca nesnenin kendisidir. for...in ad, yil ve raf'ı görür, 'kunye' in k true döndürür; bu ikisinin kapsamı bütün zincirdir.</desc>
      <defs>
        <marker id="c402c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="16" y="30" width="220" height="70" rx="8" />
      <text class="t-sm t-mono t-b t-on-accent" x="126" y="48">k</text>
      <text class="t-xs t-mono t-on-accent t-start" x="32" y="70">ad: 'Nutuk'</text>
      <text class="t-xs t-mono t-on-accent t-start" x="32" y="88">yil: 1927</text>
      <text class="t-xs t-on-accent t-end" x="226" y="79">kendi, sayılabilir</text>

      <path class="l l-dash" d="M126 100 V126" marker-end="url(#c402c-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="136" y="113">[[Prototype]]</text>

      <rect class="n-strong" x="16" y="128" width="220" height="88" rx="8" />
      <text class="t-sm t-mono t-b" x="126" y="146">Kitap.prototype</text>
      <text class="t-xs t-mono t-start" x="32" y="170">constructor</text>
      <text class="t-xs t-mono t-start" x="32" y="186">kunye()</text>
      <text class="t-xs t-muted t-end" x="226" y="178">sayılamaz</text>
      <text class="t-xs t-mono t-b t-start" x="32" y="204">raf: 'B-12'</text>
      <text class="t-xs t-b t-end" x="226" y="204">sayılabilir</text>

      <path class="l l-dash" d="M126 216 V242" marker-end="url(#c402c-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="136" y="229">[[Prototype]]</text>

      <rect class="n" x="16" y="244" width="220" height="40" rx="8" />
      <text class="t-xs t-mono" x="126" y="264">Object.prototype</text>

      <text class="t-xs t-muted t-start" x="294" y="22">araç</text>
      <text class="t-xs t-muted t-start" x="500" y="22">sonuç</text>
      <text class="t-xs t-muted t-end" x="690" y="22">kapsam</text>

      <rect class="n-info" x="280" y="34" width="424" height="32" rx="6" />
      <text class="t-xs t-mono t-on-info t-start" x="294" y="50">Object.keys(k)</text>
      <text class="t-xs t-mono t-on-info t-start" x="500" y="50">ad, yil</text>
      <text class="t-xs t-on-info t-end" x="690" y="50">kendi</text>

      <rect class="n-info" x="280" y="74" width="424" height="32" rx="6" />
      <text class="t-xs t-mono t-on-info t-start" x="294" y="90">JSON.stringify(k)</text>
      <text class="t-xs t-mono t-on-info t-start" x="500" y="90">ad, yil</text>
      <text class="t-xs t-on-info t-end" x="690" y="90">kendi</text>

      <rect class="n-info" x="280" y="114" width="424" height="32" rx="6" />
      <text class="t-xs t-mono t-on-info t-start" x="294" y="130">Object.hasOwn(k, 'kunye')</text>
      <text class="t-xs t-mono t-on-info t-start" x="500" y="130">false</text>
      <text class="t-xs t-on-info t-end" x="690" y="130">kendi</text>

      <rect class="n-warn" x="280" y="154" width="424" height="32" rx="6" />
      <text class="t-xs t-mono t-on-warn t-start" x="294" y="170">for (const ad in k)</text>
      <text class="t-xs t-mono t-on-warn t-start" x="500" y="170">ad, yil, raf</text>
      <text class="t-xs t-on-warn t-end" x="690" y="170">zincir</text>

      <rect class="n-warn" x="280" y="194" width="424" height="32" rx="6" />
      <text class="t-xs t-mono t-on-warn t-start" x="294" y="210">'kunye' in k</text>
      <text class="t-xs t-mono t-on-warn t-start" x="500" y="210">true</text>
      <text class="t-xs t-on-warn t-end" x="690" y="210">zincir</text>

      <text class="t-xs t-muted" x="492" y="254">kunye sayılamaz: listeleyen araçlarda çıkmaz, in ise bulur.</text>
      <text class="t-xs t-muted" x="492" y="274">raf sayılabilir: zinciri dolaşan for...in onu da görür.</text>
    </svg>
  </DiagramFrame>
</template>
