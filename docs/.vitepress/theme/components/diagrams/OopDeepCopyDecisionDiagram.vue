<template>
  <DiagramFrame caption="Siparis'in elle yazılmış derin kopyası her alan için ayrı karar verir. Değişmez numara metni, siparişin sahibi olmadığı müşteri ve paylaşılan günlük servisi iki sipariş arasında ortak kalır. Siparişin sahibi olduğu değiştirilebilir parçalar, teslimat adresi ve kalem listesi, kopyada yeniden oluşturulur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c407c-title c407c-desc">
      <title id="c407c-title">Derin kopyada neyin kopyalanıp neyin paylaşıldığı</title>
      <desc id="c407c-desc">Solda asil, sağda kopya adlı iki Siparis nesnesi var. Ortada No metni, Musteri ve Console.Out iki siparişten de oklarla gösteriliyor. Teslimat adresi ve kalem listesi için ortada her siparişin kendi nesnesi ayrı kutularda duruyor.</desc>
      <defs>
        <marker id="c407c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c407c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c407c-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="30" y="24" width="170" height="226" rx="8" />
      <text class="t-xs t-b" x="115" y="44">asil (Siparis)</text>
      <rect class="n-tip" x="520" y="24" width="170" height="226" rx="8" />
      <text class="t-xs t-b t-on-tip" x="605" y="44">kopya (Siparis)</text>

      <rect class="n-plain" x="44" y="56" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="54" y="72">No</text>
      <rect class="n-plain" x="44" y="96" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="54" y="112">Musteri</text>
      <rect class="n-plain" x="44" y="136" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="54" y="152">TeslimatAdresi</text>
      <rect class="n-plain" x="44" y="176" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="54" y="192">Kalemler</text>
      <rect class="n-plain" x="44" y="216" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="54" y="232">Gunluk</text>

      <rect class="n-plain" x="534" y="56" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="544" y="72">No</text>
      <rect class="n-plain" x="534" y="96" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="544" y="112">Musteri</text>
      <rect class="n-plain" x="534" y="136" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="544" y="152">TeslimatAdresi</text>
      <rect class="n-plain" x="534" y="176" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="544" y="192">Kalemler</text>
      <rect class="n-plain" x="534" y="216" width="142" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="544" y="232">Gunluk</text>

      <rect class="n-info" x="290" y="55" width="140" height="26" rx="6" />
      <text class="t-xs t-on-info" x="360" y="72">string (değişmez)</text>
      <rect class="n-info" x="290" y="95" width="140" height="26" rx="6" />
      <text class="t-xs t-on-info" x="360" y="112">Musteri (toplama)</text>
      <rect class="n-info" x="290" y="215" width="140" height="26" rx="6" />
      <text class="t-xs t-on-info" x="360" y="232">Console.Out (servis)</text>

      <rect class="n" x="270" y="135" width="84" height="26" rx="6" />
      <text class="t-xs" x="312" y="152">Adres</text>
      <rect class="n-tip" x="366" y="135" width="84" height="26" rx="6" />
      <text class="t-xs t-on-tip" x="408" y="152">yeni Adres</text>
      <rect class="n" x="270" y="175" width="84" height="26" rx="6" />
      <text class="t-xs" x="312" y="192">liste</text>
      <rect class="n-tip" x="366" y="175" width="84" height="26" rx="6" />
      <text class="t-xs t-on-tip" x="408" y="192">yeni liste</text>

      <path class="l-info" d="M186 68 H286" marker-end="url(#c407c-ahi)" />
      <path class="l-info" d="M534 68 H434" marker-end="url(#c407c-ahi)" />
      <path class="l-info" d="M186 108 H286" marker-end="url(#c407c-ahi)" />
      <path class="l-info" d="M534 108 H434" marker-end="url(#c407c-ahi)" />
      <path class="l-info" d="M186 228 H286" marker-end="url(#c407c-ahi)" />
      <path class="l-info" d="M534 228 H434" marker-end="url(#c407c-ahi)" />
      <path class="l" d="M186 148 H266" marker-end="url(#c407c-ah)" />
      <path class="l-tip" d="M534 148 H454" marker-end="url(#c407c-aht)" />
      <path class="l" d="M186 188 H266" marker-end="url(#c407c-ah)" />
      <path class="l-tip" d="M534 188 H454" marker-end="url(#c407c-aht)" />

      <rect class="n-info" x="200" y="266" width="16" height="14" rx="3" />
      <text class="t-xs t-start" x="224" y="277">paylaşılır</text>
      <rect class="n-tip" x="380" y="266" width="16" height="14" rx="3" />
      <text class="t-xs t-start" x="404" y="277">kopyada yeniden oluşturulur</text>
    </svg>
  </DiagramFrame>
</template>
