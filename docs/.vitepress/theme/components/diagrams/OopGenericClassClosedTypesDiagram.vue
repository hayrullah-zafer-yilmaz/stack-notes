<template>
  <DiagramFrame caption="Tek bir genel tür tanımından, verilen her tür argümanı için ayrı bir kapalı tür doğar. Her kapalı türün kendi statik verisi vardır: Kutu&lt;int&gt; iki kez, öteki ikisi birer kez oluşturuldu. Çalışma anında değer türleri için ayrı kod üretilir; bütün referans türleri tek bir ortak kodu paylaşır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="c319a-title c319a-desc">
      <title id="c319a-title">Açık tür Kutu&lt;T&gt; ve ondan üretilen kapalı türler</title>
      <desc id="c319a-desc">Solda açık tür Kutu&lt;T&gt; var. Üç ok onu Kutu&lt;int&gt;, Kutu&lt;string&gt; ve Kutu&lt;Ogrenci&gt; kapalı türlerine bağlıyor. Her kapalı türün yanında kendi Uretilen sayacı yazıyor. En sağda Kutu&lt;int&gt; için ayrı kod, iki referans türü için tek ortak kod gösteriliyor.</desc>
      <defs>
        <marker id="c319a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="125" y="24">Açık tür</text>
      <text class="t-xs t-muted" x="430" y="24">Kapalı türler ve statik verileri</text>
      <text class="t-xs t-muted" x="630" y="24">Çalışma anındaki kod</text>

      <rect class="n-accent" x="20" y="120" width="210" height="120" rx="8" />
      <text class="t-lg t-mono t-on-accent" x="125" y="156">Kutu&lt;T&gt;</text>
      <text class="t-xs t-on-accent" x="125" y="182">genel tür tanımı</text>
      <text class="t-xs t-on-accent" x="125" y="200">T henüz belli değil</text>
      <text class="t-xs t-mono t-on-accent" x="125" y="222">static int Uretilen</text>

      <path class="l-accent" d="M230 170 L326 74" marker-end="url(#c319a-ah)" />
      <path class="l-accent" d="M230 180 H326" marker-end="url(#c319a-ah)" />
      <path class="l-accent" d="M230 190 L326 286" marker-end="url(#c319a-ah)" />

      <rect class="n" x="330" y="40" width="200" height="64" rx="8" />
      <text class="t-sm t-mono t-b" x="430" y="66">Kutu&lt;int&gt;</text>
      <text class="t-xs" x="430" y="88">Uretilen = 2</text>

      <rect class="n" x="330" y="148" width="200" height="64" rx="8" />
      <text class="t-sm t-mono t-b" x="430" y="174">Kutu&lt;string&gt;</text>
      <text class="t-xs" x="430" y="196">Uretilen = 1</text>

      <rect class="n" x="330" y="256" width="200" height="64" rx="8" />
      <text class="t-sm t-mono t-b" x="430" y="282">Kutu&lt;Ogrenci&gt;</text>
      <text class="t-xs" x="430" y="304">Uretilen = 1</text>

      <path class="l l-thin l-dash" d="M530 72 H560" />
      <path class="l l-thin l-dash" d="M530 180 H560" />
      <path class="l l-thin l-dash" d="M530 288 H560" />

      <rect class="n-tip" x="560" y="40" width="140" height="64" rx="8" />
      <text class="t-xs t-on-tip" x="630" y="66">int için ayrı kod</text>
      <text class="t-xs t-on-tip" x="630" y="86">(değer türü)</text>

      <rect class="n-info" x="560" y="148" width="140" height="172" rx="8" />
      <text class="t-xs t-on-info" x="630" y="224">tek ortak kod</text>
      <text class="t-xs t-on-info" x="630" y="244">(bütün referans</text>
      <text class="t-xs t-on-info" x="630" y="260">türleri)</text>
    </svg>
  </DiagramFrame>
</template>
