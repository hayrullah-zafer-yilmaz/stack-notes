<template>
  <DiagramFrame caption="Bir prompt şablonu iki tür parçadan oluşur: her istekte aynı kalan sabit metin ve her istekte değişen yer tutucular. Doldurma adımı yer tutucuların yerine değerleri koyar ve ortaya modele gidecek prompt çıkar. Sabit metni bir kez yazar, gözden geçirir ve test edersiniz; değişen yalnızca değerlerdir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peb9-title peb9-desc">
      <title id="peb9-title">Şablon ve değerlerden prompt üretmek</title>
      <desc id="peb9-desc">Solda üstte şablon kutusu: sabit metin içinde belge türü, cümle sayısı ve metin yer tutucuları vurgulanmış. Solda altta değerler kutusu: üç anahtar ve değerleri. İkisinden sağa giden oklar doldurma adımında birleşir ve en sağda doldurulmuş prompt kutusuna ulaşır.</desc>
      <defs>
        <marker id="peb9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="16" width="290" height="128" rx="6" />
      <text class="t-sm t-b" x="165" y="36">Şablon (sabit metin)</text>
      <text class="t-xs t-mono t-start" x="36" y="64">Aşağıdaki</text>
      <rect class="n-accent" x="104" y="55" width="96" height="18" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="152" y="64">$belge_turu</text>
      <text class="t-xs t-mono t-start" x="206" y="64">metnini</text>
      <text class="t-xs t-mono t-start" x="36" y="88">en fazla</text>
      <rect class="n-accent" x="98" y="79" width="110" height="18" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="153" y="88">$cumle_sayisi</text>
      <text class="t-xs t-mono t-start" x="214" y="88">cümleyle</text>
      <text class="t-xs t-mono t-start" x="36" y="112">özetle.</text>
      <rect class="n-accent" x="36" y="122" width="58" height="18" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="65" y="131">$metin</text>

      <rect class="n-info" x="20" y="164" width="290" height="116" rx="6" />
      <text class="t-sm t-b t-on-info" x="165" y="184">Değerler (her istekte farklı)</text>
      <text class="t-xs t-mono t-start t-on-info" x="36" y="212">belge_turu</text>
      <text class="t-xs t-mono t-start t-on-info" x="130" y="212">= "toplantı notu"</text>
      <text class="t-xs t-mono t-start t-on-info" x="36" y="234">cumle_sayisi</text>
      <text class="t-xs t-mono t-start t-on-info" x="130" y="234">= 3</text>
      <text class="t-xs t-mono t-start t-on-info" x="36" y="256">metin</text>
      <text class="t-xs t-mono t-start t-on-info" x="130" y="256">= "Pazartesi günkü..."</text>

      <path class="l" d="M310 80 H350 V140 H366" marker-end="url(#peb9-ah)" />
      <path class="l" d="M310 222 H350 V160 H366" marker-end="url(#peb9-ah)" />

      <rect class="n-strong" x="370" y="120" width="90" height="60" rx="6" />
      <text class="t-sm t-b" x="415" y="142">Doldur</text>
      <text class="t-xs t-mono t-muted" x="415" y="162">substitute</text>

      <path class="l" d="M460 150 H486" marker-end="url(#peb9-ah)" />

      <rect class="n-tip" x="490" y="66" width="210" height="168" rx="6" />
      <text class="t-sm t-b t-on-tip" x="595" y="88">Prompt</text>
      <text class="t-xs t-mono t-start t-on-tip" x="504" y="118">Aşağıdaki toplantı</text>
      <text class="t-xs t-mono t-start t-on-tip" x="504" y="136">notu metnini en fazla</text>
      <text class="t-xs t-mono t-start t-on-tip" x="504" y="154">3 cümleyle özetle.</text>
      <text class="t-xs t-mono t-start t-on-tip" x="504" y="182">Pazartesi günkü</text>
      <text class="t-xs t-mono t-start t-on-tip" x="504" y="200">toplantıda...</text>
    </svg>
  </DiagramFrame>
</template>
