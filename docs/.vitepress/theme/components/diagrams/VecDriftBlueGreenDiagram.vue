<template>
  <DiagramFrame caption="Mavi/yeşil yeniden indeksleme. Uygulama indekse bir takma ad üzerinden erişir. Eski model ile kurulmuş mavi indeks çalışırken, yeni modelle yeşil indeks kurulur: var olan belgeler arka planda yeniden gömülür, yeni gelen belgeler iki indekse birden yazılır. Yeşil indeks ölçülüp onaylanınca takma ad ve sorguları gömen model aynı anda yeşile geçer. Mavi indeks geri dönüş için bir süre tutulur.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcd18-title vcd18-desc">
      <title id="vcd18-title">Mavi/yeşil indeksle kesintisiz model geçişi</title>
      <desc id="vcd18-desc">Solda uygulama kutusu, ondan bir takma ad kutusuna ok. Takma ad önce mavi indeksi (model v1) gösteriyor. Altta yeşil indeks (model v2) kuruluyor: özgün metinlerden arka planda doldurma ve yeni belgeler için çift yazma okları. Sağda dört adımlı bir zaman çizelgesi: yeşili kur, doldur ve çift yaz, ölç ve eşikleri yeniden seç, takma adı ve sorgu modelini birlikte çevir; maviyi bir süre tut.</desc>
      <defs>
        <marker id="vcd18-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcd18-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="75" y="62">uygulama</text>
      <text class="t-xs t-muted" x="75" y="80">sorgu: v1</text>
      <path class="l" d="M130 68 H158" marker-end="url(#vcd18-ah)" />

      <rect class="n-accent" x="164" y="40" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="214" y="62">takma ad</text>
      <text class="t-xs t-mono t-on-accent" x="214" y="80">urunler</text>
      <path class="l" d="M264 68 H298" marker-end="url(#vcd18-ah)" />
      <path class="l-tip l-dash" d="M214 96 V200 H298" marker-end="url(#vcd18-aht)" />
      <text class="t-xs t-tip t-start" x="222" y="150">geçişte</text>
      <text class="t-xs t-tip t-start" x="222" y="166">tek adımda</text>

      <rect class="n-info" x="304" y="36" width="140" height="64" rx="8" />
      <text class="t-sm t-b t-on-info" x="374" y="58">mavi indeks</text>
      <text class="t-xs t-on-info" x="374" y="78">model v1 (canlı)</text>

      <rect class="n-tip" x="304" y="168" width="140" height="64" rx="8" />
      <text class="t-sm t-b t-on-tip" x="374" y="190">yeşil indeks</text>
      <text class="t-xs t-on-tip" x="374" y="210">model v2 (kuruluyor)</text>

      <rect class="n" x="20" y="250" width="160" height="56" rx="8" />
      <text class="t-xs t-b" x="100" y="270">özgün metinler</text>
      <text class="t-xs t-muted" x="100" y="288">(vektörler değil)</text>
      <path class="l" d="M180 270 H284 V218 H298" marker-end="url(#vcd18-ah)" />
      <text class="t-xs t-muted t-start" x="188" y="290">arka planda doldur</text>

      <rect class="n" x="20" y="130" width="140" height="56" rx="8" />
      <text class="t-xs t-b" x="90" y="150">yeni belgeler</text>
      <text class="t-xs t-muted" x="90" y="168">çift yazma</text>
      <path class="l" d="M160 150 H180 V120 H374 V104" marker-end="url(#vcd18-ah)" />
      <path class="l" d="M160 166 H188 V184 H298" marker-end="url(#vcd18-ah)" />

      <text class="t-sm t-b" x="582" y="24">Geçiş sırası</text>
      <rect class="n" x="470" y="38" width="230" height="44" rx="6" />
      <text class="t-xs t-start" x="484" y="60">1. yeşil indeksi oluştur</text>
      <rect class="n" x="470" y="88" width="230" height="44" rx="6" />
      <text class="t-xs t-start" x="484" y="104">2. metinlerden doldur,</text>
      <text class="t-xs t-start" x="484" y="120">yeni belgeleri çift yaz</text>
      <rect class="n" x="470" y="138" width="230" height="44" rx="6" />
      <text class="t-xs t-start" x="484" y="154">3. değerlendirme kümesiyle ölç,</text>
      <text class="t-xs t-start" x="484" y="170">eşikleri yeniden seç</text>
      <rect class="n-tip" x="470" y="188" width="230" height="44" rx="6" />
      <text class="t-xs t-b t-on-tip t-start" x="484" y="204">4. takma adı ve sorgu modelini</text>
      <text class="t-xs t-b t-on-tip t-start" x="484" y="220">aynı anda v2'ye çevir</text>
      <rect class="n-warn" x="470" y="238" width="230" height="44" rx="6" />
      <text class="t-xs t-on-warn t-start" x="484" y="254">5. maviyi geri dönüş için tut,</text>
      <text class="t-xs t-on-warn t-start" x="484" y="270">sonra sil (silme taleplerini uygula)</text>
    </svg>
  </DiagramFrame>
</template>
