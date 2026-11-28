<template>
  <DiagramFrame caption="Bir alım çalıştırmasında her belge için verilen karar. Kaynaktaki her belge, kimliği ve içerik özetiyle kayıt defterine bakılarak yeni, değişmiş ya da aynı diye ayrılır; aynı olan atlanır, böylece çalıştırmayı tekrarlamak sonucu değiştirmez. Defterde olup kaynakta olmayan belgeler silinmiş sayılır, ama silme ancak kaynaktan beklenen sayıda belge geldiyse uygulanır. Aksi halde bir bağlayıcı hatası bütün indeksi silebilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r03h-title r03h-desc">
      <title id="r03h-title">İdempotent alım: yeni, değişti, aynı ve silme kararı</title>
      <desc id="r03h-desc">Üst bantta: kaynaktaki belge kutusu, defterde var mı karar kutusuna gider. Hayır ise yeni kutusuna, evet ise özet aynı mı karar kutusuna gider. Özet aynıysa aynı ve atla kutusuna, farklıysa değişti kutusuna gider; değişti kutusunda eski parçaları sil, yenilerini yaz yazar. Alt bantta: defterde var ama kaynakta yok kutusu, gelen bölü önceki eşiğin üstünde mi karar kutusuna gider; evet ise sil, hayır ise durdur ve uyar kutusuna.</desc>
      <defs>
        <marker id="r03h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="30" width="120" height="50" rx="8" />
      <text class="t-sm t-b" x="70" y="48">Kaynaktaki</text>
      <text class="t-sm t-b" x="70" y="64">belge</text>

      <path class="l" d="M130 55 H156" marker-end="url(#r03h-ah)" />
      <rect class="n-warn" x="160" y="30" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="220" y="48">Kimlik</text>
      <text class="t-xs t-on-warn" x="220" y="65">defterde var mı?</text>

      <path class="l" d="M280 55 H306" marker-end="url(#r03h-ah)" />
      <text class="t-xs t-tip" x="293" y="44">evet</text>
      <rect class="n-warn" x="310" y="30" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="370" y="48">İçerik özeti</text>
      <text class="t-xs t-on-warn" x="370" y="65">aynı mı?</text>

      <path class="l" d="M430 55 H456" marker-end="url(#r03h-ah)" />
      <text class="t-xs t-danger" x="443" y="44">hayır</text>
      <rect class="n-accent" x="460" y="30" width="250" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="585" y="48">Değişti</text>
      <text class="t-xs t-on-accent" x="585" y="65">eski parçaları sil, yenilerini yaz</text>

      <path class="l" d="M220 80 V112" marker-end="url(#r03h-ah)" />
      <text class="t-xs t-danger t-start" x="226" y="98">hayır</text>
      <rect class="n-tip" x="160" y="116" width="120" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="220" y="132">Yeni</text>
      <text class="t-xs t-on-tip" x="220" y="148">işle ve yaz</text>

      <path class="l" d="M370 80 V112" marker-end="url(#r03h-ah)" />
      <text class="t-xs t-tip t-start" x="376" y="98">evet</text>
      <rect class="n-plain" x="310" y="116" width="120" height="44" rx="8" />
      <text class="t-sm t-b" x="370" y="132">Aynı</text>
      <text class="t-xs t-muted" x="370" y="148">atla</text>

      <path class="l l-dash" d="M10 182 H710" />
      <text class="t-xs t-b t-muted t-start" x="10" y="200">Silme</text>

      <rect class="n" x="10" y="212" width="270" height="56" rx="8" />
      <text class="t-sm t-b" x="145" y="232">Defterde var, kaynakta yok</text>
      <text class="t-xs t-muted" x="145" y="250">kaynakta silinmiş olabilir</text>

      <path class="l" d="M280 240 H306" marker-end="url(#r03h-ah)" />
      <rect class="n-warn" x="310" y="212" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="370" y="232">Gelen / önceki</text>
      <text class="t-xs t-on-warn" x="370" y="250">eşiğin üstünde mi?</text>

      <path class="l" d="M430 232 L456 214" marker-end="url(#r03h-ah)" />
      <path class="l" d="M430 248 L456 266" marker-end="url(#r03h-ah)" />
      <rect class="n-danger" x="460" y="196" width="250" height="34" rx="8" />
      <text class="t-sm t-on-danger" x="585" y="213">evet: parçaları ve kaydı sil</text>
      <rect class="n-warn" x="460" y="250" width="250" height="34" rx="8" />
      <text class="t-sm t-on-warn" x="585" y="267">hayır: durdur ve uyar</text>
    </svg>
  </DiagramFrame>
</template>
