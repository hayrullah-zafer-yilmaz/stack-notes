<template>
  <DiagramFrame caption="Kenarlara dizme. Yeniden sıralayıcının en iyi bulduğu parçalar bağlamın iki ucuna, en zayıfları ortaya yerleştirilir: birinci parça başa, ikinci parça sona, üçüncü parça baştan ikinciye ve böyle devam eder. Kesik çizgi, modelin bağlamdaki bilgiyi kullanma eğiliminin U biçimini temsil eder; ölçek gösterilmez.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r09l-title r09l-desc">
      <title id="r09l-title">Yeniden sıralanmış parçaları bağlamın kenarlarına dizmek</title>
      <desc id="r09l-desc">Üstte yeniden sıralayıcının sırası: p1'den p6'ya. Altta bağlamdaki sıra: p1, p3, p5, p6, p4, p2. Oklar her parçanın yeni yerini gösterir. Alt sıranın altında, başta ve sonda yüksek, ortada alçak bir U eğrisi modelin bilgiyi kullanma eğilimini temsil eder.</desc>
      <defs>
        <marker id="r09l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="20" y="50">yeniden</text>
      <text class="t-xs t-b t-start" x="20" y="64">sıralayıcı</text>
      <rect class="n-accent" x="120" y="40" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-accent" x="155" y="57">p1</text>
      <rect class="n-accent" x="205" y="40" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-accent" x="240" y="57">p2</text>
      <rect class="n-tip" x="290" y="40" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-tip" x="325" y="57">p3</text>
      <rect class="n-tip" x="375" y="40" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-tip" x="410" y="57">p4</text>
      <rect class="n" x="460" y="40" width="70" height="34" rx="6" />
      <text class="t-sm" x="495" y="57">p5</text>
      <rect class="n" x="545" y="40" width="70" height="34" rx="6" />
      <text class="t-sm" x="580" y="57">p6</text>
      <text class="t-xs t-muted" x="155" y="28">en ilgili</text>
      <text class="t-xs t-muted" x="580" y="28">en az ilgili</text>

      <path class="l l-thin" d="M155 74 V146" marker-end="url(#r09l-ah)" />
      <path class="l l-thin" d="M240 74 L580 146" marker-end="url(#r09l-ah)" />
      <path class="l l-thin" d="M325 74 L240 146" marker-end="url(#r09l-ah)" />
      <path class="l l-thin" d="M410 74 L495 146" marker-end="url(#r09l-ah)" />
      <path class="l l-thin" d="M495 74 L325 146" marker-end="url(#r09l-ah)" />
      <path class="l l-thin" d="M580 74 L410 146" marker-end="url(#r09l-ah)" />

      <text class="t-xs t-b t-start" x="20" y="160">bağlamdaki</text>
      <text class="t-xs t-b t-start" x="20" y="174">sıra</text>
      <rect class="n-accent" x="120" y="150" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-accent" x="155" y="167">p1</text>
      <rect class="n-tip" x="205" y="150" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-tip" x="240" y="167">p3</text>
      <rect class="n" x="290" y="150" width="70" height="34" rx="6" />
      <text class="t-sm" x="325" y="167">p5</text>
      <rect class="n" x="375" y="150" width="70" height="34" rx="6" />
      <text class="t-sm" x="410" y="167">p6</text>
      <rect class="n-tip" x="460" y="150" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-tip" x="495" y="167">p4</text>
      <rect class="n-accent" x="545" y="150" width="70" height="34" rx="6" />
      <text class="t-sm t-b t-on-accent" x="580" y="167">p2</text>

      <path class="l-info l-dash" d="M155 196 C260 262 475 262 580 196" />
      <text class="t-xs t-info" x="367" y="214">kullanım eğilimi: başta ve sonda yüksek</text>
      <text class="t-xs t-muted t-start" x="630" y="160">soru</text>
      <text class="t-xs t-muted t-start" x="630" y="174">burada</text>
    </svg>
  </DiagramFrame>
</template>
