<template>
  <DiagramFrame caption="Üç tetikleyicinin içerdiği talimatlar. Örneksiz CoT yalnızca adım yazmayı ister. PS, adımlardan önce problemi anlamayı ve plan yapmayı ekler. PS+ buna değişkenleri çıkarmayı, ara sonuçları hesaplamayı, hesaplara ve sağduyuya dikkat etmeyi ve cevabı göstermeyi ekler. Renkli kutular, bir önceki satıra göre yeni gelen talimatlardır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ped14-title ped14-desc">
      <title id="ped14-title">Örneksiz CoT, PS ve PS+ tetikleyicilerinin parçaları</title>
      <desc id="ped14-desc">Üç satır. Örneksiz CoT: adım adım düşün. PS: problemi anla, plan yap, planı uygula, adım adım çöz. PS+: problemi anla, değişkenleri ve sayıları çıkar, plan yap, planı uygula, ara değişkenleri hesapla, hesaba ve sağduyuya dikkat, adım adım çöz, cevabı göster.</desc>

      <rect class="n-ghost" x="16" y="24" width="688" height="52" rx="6" />
      <text class="t-sm t-b t-start" x="28" y="50">Örneksiz CoT</text>
      <rect class="n" x="170" y="37" width="110" height="26" rx="13" />
      <text class="t-xs" x="225" y="50">adım adım düşün</text>

      <rect class="n-ghost" x="16" y="86" width="688" height="52" rx="6" />
      <text class="t-sm t-b t-start" x="28" y="112">PS</text>
      <rect class="n-accent" x="170" y="99" width="98" height="26" rx="13" />
      <text class="t-xs t-on-accent" x="219" y="112">problemi anla</text>
      <rect class="n-accent" x="276" y="99" width="68" height="26" rx="13" />
      <text class="t-xs t-on-accent" x="310" y="112">plan yap</text>
      <rect class="n-accent" x="352" y="99" width="92" height="26" rx="13" />
      <text class="t-xs t-on-accent" x="398" y="112">planı uygula</text>
      <rect class="n" x="452" y="99" width="98" height="26" rx="13" />
      <text class="t-xs" x="501" y="112">adım adım çöz</text>

      <rect class="n-ghost" x="16" y="148" width="688" height="124" rx="6" />
      <text class="t-sm t-b t-start" x="28" y="202">PS+</text>
      <text class="t-xs t-muted t-start" x="28" y="220">ayrıntılı</text>
      <rect class="n" x="170" y="160" width="98" height="26" rx="13" />
      <text class="t-xs" x="219" y="173">problemi anla</text>
      <rect class="n-tip" x="276" y="160" width="200" height="26" rx="13" />
      <text class="t-xs t-on-tip" x="376" y="173">değişkenleri ve sayıları çıkar</text>
      <rect class="n" x="484" y="160" width="68" height="26" rx="13" />
      <text class="t-xs" x="518" y="173">plan yap</text>

      <rect class="n" x="170" y="197" width="92" height="26" rx="13" />
      <text class="t-xs" x="216" y="210">planı uygula</text>
      <rect class="n-tip" x="270" y="197" width="164" height="26" rx="13" />
      <text class="t-xs t-on-tip" x="352" y="210">ara değişkenleri hesapla</text>
      <rect class="n-tip" x="442" y="197" width="176" height="26" rx="13" />
      <text class="t-xs t-on-tip" x="530" y="210">hesaba ve sağduyuya dikkat</text>

      <rect class="n" x="170" y="234" width="98" height="26" rx="13" />
      <text class="t-xs" x="219" y="247">adım adım çöz</text>
      <rect class="n-tip" x="276" y="234" width="98" height="26" rx="13" />
      <text class="t-xs t-on-tip" x="325" y="247">cevabı göster</text>

      <text class="t-xs t-muted" x="360" y="290">renkli kutular: bir önceki satıra göre yeni talimat</text>
    </svg>
  </DiagramFrame>
</template>
