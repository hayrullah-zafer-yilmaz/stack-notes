<template>
  <DiagramFrame caption="fastText bir sözcüğü karakter n-gram'larının toplamı olarak temsil eder. Eğitimde görülmüş “evlerimizden” ile hiç görülmemiş “evlerimizdeki” 34 parçayı paylaşır; bu yüzden yeni sözcüğün vektörü bilinen sözcüğe yakın düşer. Çizimde yalnızca 6 harflik ortak parçalar gösterildi. Sayılar sayfadaki koddan alındı.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vca18-title vca18-desc">
      <title id="vca18-title">fastText: ortak n-gram'lar ve görülmemiş sözcükler</title>
      <desc id="vca18-desc">Solda iki sözcük: evlerimizden, eğitimde görüldü; evlerimizdeki, eğitimde görülmedi. Ortada iki sözcüğün paylaştığı altı harflik parçalar listelenir: evler, evleri, vlerim, lerimi, erimiz, rimizd, imizde. Sağda bir toplam kutusu: sözcük vektörü, parça vektörlerinin toplamıdır. Altta 43, 47 ve 34 parça sayıları yazar.</desc>
      <defs>
        <marker id="vca18-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="16" y="40" width="190" height="52" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="111" y="60">&lt;evlerimizden&gt;</text>
      <text class="t-xs t-on-tip" x="111" y="79">eğitimde görüldü · 43 parça</text>
      <rect class="n-warn" x="16" y="170" width="190" height="52" rx="6" />
      <text class="t-sm t-b t-mono t-on-warn" x="111" y="190">&lt;evlerimizdeki&gt;</text>
      <text class="t-xs t-on-warn" x="111" y="209">hiç görülmedi · 47 parça</text>

      <path class="l" d="M206 66 H230 V130 H250" marker-end="url(#vca18-ah)" />
      <path class="l" d="M206 196 H230 V140 H250" marker-end="url(#vca18-ah)" />

      <rect class="n-info" x="254" y="24" width="220" height="214" rx="8" />
      <text class="t-xs t-b t-on-info" x="364" y="42">ortak 6 harflik parçalar</text>
      <text class="t-sm t-mono t-on-info" x="364" y="68">&lt;evler</text>
      <text class="t-sm t-mono t-on-info" x="364" y="92">evleri</text>
      <text class="t-sm t-mono t-on-info" x="364" y="116">vlerim</text>
      <text class="t-sm t-mono t-on-info" x="364" y="140">lerimi</text>
      <text class="t-sm t-mono t-on-info" x="364" y="164">erimiz</text>
      <text class="t-sm t-mono t-on-info" x="364" y="188">rimizd</text>
      <text class="t-sm t-mono t-on-info" x="364" y="212">imizde</text>

      <path class="l" d="M474 131 H498" marker-end="url(#vca18-ah)" />
      <rect class="n-accent" x="502" y="86" width="204" height="90" rx="8" />
      <text class="t-sm t-b t-on-accent" x="604" y="108">sözcük vektörü =</text>
      <text class="t-sm t-b t-on-accent" x="604" y="128">parça vektörlerinin</text>
      <text class="t-sm t-b t-on-accent" x="604" y="148">toplamı</text>
      <text class="t-xs t-on-accent" x="604" y="166">(3–6 harf, &lt; ve &gt; ile)</text>

      <text class="t-sm t-b" x="364" y="266">toplam 34 ortak parça: yeni sözcük, bilinene yakın düşer</text>
    </svg>
  </DiagramFrame>
</template>
