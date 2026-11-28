<template>
  <DiagramFrame caption="Üretim hattının adımları. Getirme hattından hiç parça gelmediyse model çağrılmaz ve kullanıcıya bilginin bulunamadığı söylenir. Parça varsa prompt kurulur, model çağrılır, cevap denetlenir ve kaynak listesiyle biçimlendirilir. Denetim cevabın biçimini bozuk bulursa model bir kez daha çağrılabilir.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r01h-title r01h-desc">
      <title id="r01h-title">Getirilen parçalardan cevaba: üretim hattı</title>
      <desc id="r01h-desc">Soldan sağa: parçalar ve soru, parça var mı karar baklavası, prompt kur, model, denetim ve biçimlendir kutuları. Karardan evet oku prompt kur kutusuna gider. Hayır oku alttan dolaşarak doğrudan biçimlendir kutusuna gider ve model çağrılmadan bulunamadı cevabı verildiğini anlatır. Denetimden modele üstten kesik bir ok yeniden deneme yolunu gösterir.</desc>
      <defs>
        <marker id="r01h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="90" width="80" height="50" rx="8" />
      <text class="t-sm t-b" x="50" y="108">Parçalar</text>
      <text class="t-xs t-muted" x="50" y="126">ve soru</text>
      <path class="l" d="M90 115 H101" marker-end="url(#r01h-ah)" />

      <polygon class="n-warn" points="165,78 225,115 165,152 105,115" />
      <text class="t-xs t-b t-on-warn" x="165" y="108">Parça</text>
      <text class="t-xs t-b t-on-warn" x="165" y="124">var mı?</text>

      <path class="l" d="M225 115 H246" marker-end="url(#r01h-ah)" />
      <text class="t-xs t-tip t-b" x="236" y="100">evet</text>

      <rect class="n-accent" x="250" y="90" width="96" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="298" y="108">Prompt kur</text>
      <text class="t-xs t-on-accent" x="298" y="126">talimat, belge</text>
      <path class="l" d="M346 115 H362" marker-end="url(#r01h-ah)" />

      <rect class="n-accent" x="366" y="90" width="96" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="414" y="108">Model</text>
      <text class="t-xs t-on-accent" x="414" y="126">tek çağrı</text>
      <path class="l" d="M462 115 H478" marker-end="url(#r01h-ah)" />

      <rect class="n-info" x="482" y="90" width="100" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="532" y="108">Denetim</text>
      <text class="t-xs t-on-info" x="532" y="126">atıf, güvenlik</text>
      <path class="l" d="M582 115 H596" marker-end="url(#r01h-ah)" />

      <rect class="n-tip" x="600" y="90" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="108">Biçimlendir</text>
      <text class="t-xs t-on-tip" x="655" y="126">kaynak listesi</text>

      <path class="l l-dash" d="M532 90 V56 H414 V86" marker-end="url(#r01h-ah)" />
      <text class="t-xs t-muted" x="473" y="44">biçim bozuksa yeniden dene</text>

      <path class="l l-warn" d="M165 152 V196 H655 V144" marker-end="url(#r01h-ah)" />
      <text class="t-xs t-b t-warn" x="410" y="212">hayır: modeli çağırmadan "bilgi bulunamadı" de</text>
    </svg>
  </DiagramFrame>
</template>
