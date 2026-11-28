<template>
  <DiagramFrame caption="Çapraz kodlayıcının getirme hattındaki yeri. Getirici yetki filtresiyle k aday bulur; her aday için asıl soru ile başlıklı parça metninden bir çift kurulur; çapraz kodlayıcı k çifti batch'ler halinde puanlar; eşiğin altındakiler atılır ve en fazla n parça bağlama gider. Doğru parça adaylarda yoksa sorun getirmededir, varsa ama düşük puan aldıysa çift kurmada ya da modeldedir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r09c-title r09c-desc">
      <title id="r09c-title">Çapraz kodlayıcının RAG hattındaki yeri</title>
      <desc id="r09c-desc">Soldan sağa beş kutu: getirme ile k aday, çift kurma, çapraz kodlayıcıyla puanlama, eşik ve ilk n ile seçim, bağlam kurma. Kutuların altında her adımın ayrıntısı yazar. Altta kesik çizgili bir not, sorunun hangi adımda arandığını söyler.</desc>
      <defs>
        <marker id="r09c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="21" y="50" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="80" y="74">1. Getirme</text>
      <text class="t-xs t-on-info" x="80" y="96">k = 50 aday</text>

      <path class="l" d="M139 85 H157" marker-end="url(#r09c-ah)" />

      <rect class="n" x="161" y="50" width="118" height="70" rx="8" />
      <text class="t-sm t-b" x="220" y="74">2. Çift kurma</text>
      <text class="t-xs" x="220" y="96">soru + parça</text>

      <path class="l" d="M279 85 H297" marker-end="url(#r09c-ah)" />

      <rect class="n-accent" x="301" y="50" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="360" y="74">3. Puanlama</text>
      <text class="t-xs t-on-accent" x="360" y="96">çapraz kodlayıcı</text>

      <path class="l" d="M419 85 H437" marker-end="url(#r09c-ah)" />

      <rect class="n-warn" x="441" y="50" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="500" y="74">4. Seçim</text>
      <text class="t-xs t-on-warn" x="500" y="96">eşik + ilk n</text>

      <path class="l" d="M559 85 H577" marker-end="url(#r09c-ah)" />

      <rect class="n-tip" x="581" y="50" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="640" y="74">5. Bağlam</text>
      <text class="t-xs t-on-tip" x="640" y="96">n ≤ 5 parça</text>

      <text class="t-xs t-muted" x="80" y="138">yetki filtresi</text>
      <text class="t-xs t-muted" x="80" y="152">tekilleştirme</text>
      <text class="t-xs t-muted" x="220" y="138">asıl soru</text>
      <text class="t-xs t-muted" x="220" y="152">girdi sınırı</text>
      <text class="t-xs t-muted" x="360" y="138">k model çalıştırması</text>
      <text class="t-xs t-muted" x="360" y="152">batch'ler halinde</text>
      <text class="t-xs t-muted" x="500" y="138">boşsa LLM</text>
      <text class="t-xs t-muted" x="500" y="152">çağrılmaz</text>
      <text class="t-xs t-muted" x="640" y="138">sıra, kırpma,</text>
      <text class="t-xs t-muted" x="640" y="152">token bütçesi</text>

      <rect class="n-ghost" x="21" y="176" width="678" height="40" rx="8" />
      <text class="t-xs" x="360" y="190">Doğru parça adaylarda yok → 1. adım.</text>
      <text class="t-xs" x="360" y="206">Adaylarda var ama düşük puan aldı → 2. ya da 3. adım.</text>

      <text class="t-xs t-b t-info" x="80" y="34">duyarlılık</text>
      <text class="t-xs t-b t-accent" x="360" y="34">tepedeki doğruluk</text>
      <text class="t-xs t-b t-warn" x="500" y="34">kesinlik</text>
    </svg>
  </DiagramFrame>
</template>
