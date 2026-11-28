<template>
  <DiagramFrame caption="Anlama adımının çıktısı bir öneridir, emir değil. Çıkarılan alanlar önce kodla doğrulanır; geçersiz bir alan atılır. Filtreli arama hiç sonuç döndürmezse sistem filtresiz aramaya döner ve kullanıcıya filtreyi uygulayamadığını söyler. Böylece yanlış anlaşılan bir tarih ya da ad, cevabı tamamen ortadan kaldırmaz.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="r02h-title r02h-desc">
      <title id="r02h-title">Doğrulama ve filtresiz aramaya dönüş</title>
      <desc id="r02h-desc">Soldan sağa: sorguyu anla, doğrula, filtreli arama ve sonuç var mı kararı. Karar evet ise yukarı sağdaki bağlam kutusuna gidilir. Hayır ise aşağı sağdaki filtresiz arama kutusuna gidilir. Doğrula kutusundan da geçersiz alan durumunda aynı filtresiz arama kutusuna giden kesik bir yol vardır.</desc>
      <defs>
        <marker id="r02h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="70" width="120" height="50" rx="8" />
      <text class="t-sm t-b" x="70" y="88">Sorguyu anla</text>
      <text class="t-xs t-muted" x="70" y="106">kural ya da LLM</text>

      <path class="l" d="M130 95 H156" marker-end="url(#r02h-ah)" />

      <rect class="n-info" x="160" y="70" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="215" y="88">Doğrula</text>
      <text class="t-xs t-on-info" x="215" y="106">izinli değerler</text>

      <path class="l" d="M270 95 H296" marker-end="url(#r02h-ah)" />

      <rect class="n-info" x="300" y="70" width="130" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="365" y="88">Filtreli arama</text>
      <text class="t-xs t-on-info" x="365" y="106">tarih, departman</text>

      <path class="l" d="M430 95 H456" marker-end="url(#r02h-ah)" />

      <rect class="n-warn" x="460" y="70" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="515" y="95">Sonuç var mı?</text>

      <path class="l" d="M570 85 L596 48" marker-end="url(#r02h-ah)" />
      <text class="t-xs t-b t-tip" x="556" y="64">evet</text>
      <rect class="n-tip" x="600" y="20" width="110" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="42">Bağlam</text>

      <path class="l" d="M570 105 L596 142" marker-end="url(#r02h-ah)" />
      <text class="t-xs t-b t-warn" x="556" y="128">hayır</text>
      <rect class="n" x="600" y="126" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="655" y="146">Filtresiz ara</text>
      <text class="t-xs t-muted" x="655" y="164">kullanıcıya bildir</text>

      <path class="l l-dash" d="M215 120 V170 H596" marker-end="url(#r02h-ah)" />
      <text class="t-xs t-muted" x="400" y="184">geçersiz alan: filtre atılır</text>
    </svg>
  </DiagramFrame>
</template>
