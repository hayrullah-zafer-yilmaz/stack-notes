<template>
  <DiagramFrame caption="Sorguya göre dinamik örnek seçimi. Havuzdaki her örnek sorguyla karşılaştırılıp bir benzerlik puanı alır. Puan sırasıyla ilerlenirken her etiketten en fazla belirli sayıda örnek alınır; böylece benzer ama tek etiketli bir seçki oluşmaz. Seçilen örnekler, en benzeri sorguya en yakın, yani en sonda olacak biçimde dizilir ve prompt'a yazılır. Hangi örneklerin seçildiği her istekte kaydedilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pec11-title pec11-desc">
      <title id="pec11-title">Benzerliğe göre örnek seçme hattı</title>
      <desc id="pec11-desc">Soldan sağa beş kutu oklarla bağlı: örnek havuzu, benzerlik puanı, etiket başına sınır, sıralama ve prompt. Sorgu kutusu yukarıdan benzerlik puanı kutusuna bağlanır. Sıralama kutusunun altında "en benzer en sonda" notu, prompt kutusunun altında "seçilen kimlikleri kaydet" notu var.</desc>
      <defs>
        <marker id="pec11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="175" y="16" width="130" height="40" rx="6" />
      <text class="t-sm t-b t-on-info" x="240" y="36">Sorgu</text>
      <path class="l" d="M240 56 V96" marker-end="url(#pec11-ah)" />

      <rect class="n-strong" x="20" y="100" width="130" height="60" rx="6" />
      <text class="t-sm t-b" x="85" y="122">Örnek havuzu</text>
      <text class="t-xs t-muted" x="85" y="142">etiketli örnekler</text>

      <rect class="n-accent" x="175" y="100" width="130" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="240" y="122">Benzerlik</text>
      <text class="t-xs t-on-accent" x="240" y="142">sözcük örtüşmesi</text>

      <rect class="n-accent" x="330" y="100" width="140" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="400" y="122">Etiket sınırı</text>
      <text class="t-xs t-on-accent" x="400" y="142">etiket başına en çok n</text>

      <rect class="n-accent" x="495" y="100" width="110" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="550" y="122">Sıralama</text>
      <text class="t-xs t-on-accent" x="550" y="142">en benzer sonda</text>

      <rect class="n-tip" x="630" y="100" width="70" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="665" y="130">Prompt</text>

      <path class="l" d="M150 130 H171" marker-end="url(#pec11-ah)" />
      <path class="l" d="M305 130 H326" marker-end="url(#pec11-ah)" />
      <path class="l" d="M470 130 H491" marker-end="url(#pec11-ah)" />
      <path class="l" d="M605 130 H626" marker-end="url(#pec11-ah)" />

      <text class="t-xs t-muted" x="240" y="186">0,50 · 0,38 · 0,18 · ...</text>
      <text class="t-xs t-muted" x="400" y="186">tek etiketli seçkiyi önler</text>
      <text class="t-xs t-muted" x="550" y="186">yakınlık etkisine dikkat</text>
      <text class="t-xs t-muted" x="665" y="204">kimlikleri kaydet</text>

      <path class="l-thin l-dash" d="M20 214 H700" />
      <text class="t-xs t-muted" x="360" y="236">Türkçede sözcük kökleri ekler alır: "ücret" ile "ücreti" ancak kökler karşılaştırılırsa eşleşir.</text>
    </svg>
  </DiagramFrame>
</template>
