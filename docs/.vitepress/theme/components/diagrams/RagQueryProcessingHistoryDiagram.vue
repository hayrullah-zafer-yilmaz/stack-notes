<template>
  <DiagramFrame caption="Sohbetteki bir takip sorusu tek başına aranırsa yanlış parçayı bulabilir. Son mesaj hangi izinden söz ettiğini söylemez; ham mesajla yapılan arama yıllık izin parçasını getirir. Geçmişle birleştirilip kendi başına anlaşılır hale getirilen soru, kullanıcının gerçekten sorduğu mazeret izni parçasını bulur.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r02f-title r02f-desc">
      <title id="r02f-title">Sohbet geçmişini sorguya katmak</title>
      <desc id="r02f-desc">Solda üç sohbet balonu: kullanıcı mazeret izninin kaç gün olduğunu sorar, asistan yılda 3 gün der, kullanıcı peki yarım gün olarak kullanılabilir mi diye sorar. Son balondan iki yol çıkar. Biri ortadaki yoğunlaştırma kutusundan geçer, mazeret izni yarım gün olarak kullanılabilir mi sorusunu üretir ve doğru olarak işaretli mazeret izni parçasını bulur. Aşağıdaki kesik yol ham mesajla aramaya gider ve yanlış olarak işaretli yıllık izin parçasını bulur.</desc>
      <defs>
        <marker id="r02f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="220" height="34" rx="12" />
      <text class="t-xs t-start" x="32" y="37">Kullanıcı: Mazeret izni kaç gün?</text>

      <rect class="n-plain" x="60" y="64" width="180" height="34" rx="12" />
      <text class="t-xs t-start" x="72" y="81">Asistan: Yılda 3 gündür.</text>

      <rect class="n" x="20" y="108" width="220" height="48" rx="12" />
      <text class="t-xs t-start" x="32" y="124">Kullanıcı: Peki yarım gün</text>
      <text class="t-xs t-start" x="32" y="140">olarak kullanılabilir mi?</text>

      <path class="l" d="M240 132 H286" marker-end="url(#r02f-ah)" />

      <rect class="n-accent" x="290" y="104" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="355" y="124">Yoğunlaştırma</text>
      <text class="t-xs t-on-accent" x="355" y="142">LLM ya da kural</text>

      <text class="t-xs t-b" x="355" y="174">Mazeret izni yarım gün</text>
      <text class="t-xs t-b" x="355" y="190">olarak kullanılabilir mi?</text>

      <path class="l" d="M420 132 H456" marker-end="url(#r02f-ah)" />

      <rect class="n-tip" x="460" y="100" width="250" height="64" rx="8" />
      <text class="t-xs t-b t-on-tip" x="585" y="118">Bulunan parça (doğru)</text>
      <text class="t-xs t-on-tip" x="585" y="134">Mazeret izni yarım gün olarak</text>
      <text class="t-xs t-on-tip" x="585" y="150">kullanılamaz.</text>

      <path class="l l-dash" d="M130 156 V208 H456" marker-end="url(#r02f-ah)" />
      <text class="t-xs t-muted" x="300" y="222">ham mesajla arama</text>

      <rect class="n-danger" x="460" y="176" width="250" height="64" rx="8" />
      <text class="t-xs t-b t-on-danger" x="585" y="194">Bulunan parça (yanlış)</text>
      <text class="t-xs t-on-danger" x="585" y="210">Yıllık izin yarım gün olarak</text>
      <text class="t-xs t-on-danger" x="585" y="226">da kullanılabilir.</text>
    </svg>
  </DiagramFrame>
</template>
