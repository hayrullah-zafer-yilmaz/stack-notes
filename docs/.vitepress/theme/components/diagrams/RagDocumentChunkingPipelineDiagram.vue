<template>
  <DiagramFrame caption="Parçalama, indeksleme hattında ayrıştırma ve temizlemeden sonra, gömme ve indekslemeden önce gelir. Her parça metniyle birlikte belge kimliği, başlık, konum, erişim ve ayar bilgisi taşıyan bir kayıttır. Sorgu hattında getirici bu kayıtlardan ilk k tanesini bulur; aynı parçalar prompt'a girer ve cevaptaki atıflar yine bu parçaları gösterir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r05a-title r05a-desc">
      <title id="r05a-title">Parçanın RAG hattındaki yeri</title>
      <desc id="r05a-desc">Üstte indeksleme hattı: belge, ayrıştırma ve temizleme, parçalama, gömme ve indeks kutuları soldan sağa oklarla bağlı. Parçalama kutusundan aşağı inen kesikli bir çizgi, kimlik, belge, başlık, konum, erişim, ayar ve metin alanları olan bir parça kaydını gösteriyor. Altta sorgu hattı: soru, getirici, prompt, LLM ve cevap ile atıf kutuları. İndeksten getiriciye kesikli bir ok iniyor.</desc>
      <defs>
        <marker id="r05a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r05a-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start t-muted" x="20" y="18">İndeksleme hattı (çevrim dışı)</text>

      <rect class="n" x="20" y="32" width="100" height="48" rx="6" />
      <text class="t-sm" x="70" y="56">Belge</text>
      <path class="l" d="M120 56 H136" marker-end="url(#r05a-ah)" />

      <rect class="n" x="140" y="32" width="140" height="48" rx="6" />
      <text class="t-sm" x="210" y="49">Ayrıştırma</text>
      <text class="t-sm" x="210" y="65">ve temizleme</text>
      <path class="l" d="M280 56 H296" marker-end="url(#r05a-ah)" />

      <rect class="n-accent" x="300" y="32" width="120" height="48" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="56">Parçalama</text>
      <path class="l" d="M420 56 H436" marker-end="url(#r05a-ah)" />

      <rect class="n" x="440" y="32" width="100" height="48" rx="6" />
      <text class="t-sm" x="490" y="56">Gömme</text>
      <path class="l" d="M540 56 H552" marker-end="url(#r05a-ah)" />

      <rect class="n-info" x="556" y="32" width="148" height="48" rx="6" />
      <text class="t-sm t-b t-on-info" x="630" y="49">İndeks</text>
      <text class="t-xs t-on-info" x="630" y="66">vektör, metin, üst veri</text>

      <path class="l l-dash" d="M360 80 V98" />
      <rect class="n-plain" x="230" y="98" width="260" height="96" rx="6" />
      <text class="t-xs t-b t-start" x="242" y="114">Parça kaydı</text>
      <text class="t-xs t-mono t-start" x="242" y="132">kimlik: izin-politikasi#2</text>
      <text class="t-xs t-mono t-start" x="242" y="148">belge, başlık, konum</text>
      <text class="t-xs t-mono t-start" x="242" y="164">erişim, sürüm, ayar</text>
      <text class="t-xs t-mono t-start" x="242" y="180">metin: "Hastalık izninde …"</text>

      <path class="l-accent l-dash" d="M680 80 V206 H210 V226" marker-end="url(#r05a-ah2)" />

      <text class="t-sm t-b t-start t-muted" x="20" y="212">Sorgu hattı (çevrim içi)</text>

      <rect class="n" x="20" y="230" width="100" height="48" rx="6" />
      <text class="t-sm" x="70" y="254">Soru</text>
      <path class="l" d="M120 254 H136" marker-end="url(#r05a-ah)" />

      <rect class="n-info" x="140" y="230" width="140" height="48" rx="6" />
      <text class="t-sm t-b t-on-info" x="210" y="247">Getirici</text>
      <text class="t-xs t-on-info" x="210" y="264">ilk k parça</text>
      <path class="l" d="M280 254 H296" marker-end="url(#r05a-ah)" />

      <rect class="n-accent" x="300" y="230" width="120" height="48" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="247">Prompt</text>
      <text class="t-xs t-on-accent" x="360" y="264">parçalar + soru</text>
      <path class="l" d="M420 254 H436" marker-end="url(#r05a-ah)" />

      <rect class="n" x="440" y="230" width="100" height="48" rx="6" />
      <text class="t-sm" x="490" y="254">LLM</text>
      <path class="l" d="M540 254 H556" marker-end="url(#r05a-ah)" />

      <rect class="n-tip" x="560" y="230" width="140" height="48" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="247">Cevap</text>
      <text class="t-xs t-on-tip" x="630" y="264">atıf: parça kimliği</text>

      <text class="t-xs t-accent t-start" x="506" y="120">aynı birim:</text>
      <text class="t-xs t-accent t-start" x="506" y="136">aranır, bağlama girer,</text>
      <text class="t-xs t-accent t-start" x="506" y="152">atıfta gösterilir</text>
    </svg>
  </DiagramFrame>
</template>
