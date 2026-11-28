<template>
  <DiagramFrame caption="Hibrit RAG'de bir sorunun yolculuğu. Bir planlayıcı soruyu kaynak türlerine göre adımlara böler. SQL adımı sayıları, bilgi grafı adımı ilişkileri, metin araması açıklamaları getirir. Graf adımı SQL'in bulduğu ürünü kullandığı için ondan sonra çalışır; bağımsız adımlar paralel çalışabilir. Her sonuç etiketli bir kanıt olur ve cevap bu etiketlerle atıf yapar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r11k-title r11k-desc">
      <title id="r11k-title">Yapılandırılmış ve yapılandırılmamış kaynaklardan tek cevap</title>
      <desc id="r11k-desc">Soldan sağa: soru kutusu, planlayıcı kutusu, üç kaynak kutusu (SQL, bilgi grafı, metin araması), kanıt listesi ve atıflı cevap. SQL kutusundan graf kutusuna kesikli bir ok iniyor ve üzerinde ürün adı yazıyor; bu, graf adımının SQL sonucuna bağlı olduğunu gösteriyor. Üç kaynaktan kanıt listesine oklar gidiyor; kanıtlar S1, G1 ve M1 diye etiketli.</desc>
      <defs>
        <marker id="r11k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r11k-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="14" y="118" width="110" height="64" rx="8" />
      <text class="t-sm t-b" x="69" y="144">Soru</text>
      <text class="t-xs t-muted" x="69" y="162">sayı + ilişki</text>
      <text class="t-xs t-muted" x="69" y="176">+ açıklama</text>

      <path class="l" d="M124 150 H146" marker-end="url(#r11k-ah)" />
      <rect class="n-tip" x="150" y="118" width="110" height="64" rx="8" />
      <text class="t-sm t-b t-on-tip" x="205" y="144">Planlayıcı</text>
      <text class="t-xs t-on-tip" x="205" y="162">soruyu kaynak</text>
      <text class="t-xs t-on-tip" x="205" y="176">türüne böler</text>

      <path class="l" d="M260 140 L288 62" marker-end="url(#r11k-ah)" />
      <path class="l" d="M260 150 H288" marker-end="url(#r11k-ah)" />
      <path class="l" d="M260 160 L288 238" marker-end="url(#r11k-ah)" />

      <rect class="n-info" x="292" y="30" width="180" height="56" rx="8" />
      <text class="t-xs t-b t-on-info" x="382" y="52">SQL</text>
      <text class="t-xs t-on-info" x="382" y="70">en çok iade edilen ürün</text>

      <rect class="n-accent" x="292" y="122" width="180" height="56" rx="8" />
      <text class="t-xs t-b t-on-accent" x="382" y="144">Bilgi grafı</text>
      <text class="t-xs t-on-accent" x="382" y="162">ürün → tedarikçi</text>

      <rect class="n" x="292" y="214" width="180" height="56" rx="8" />
      <text class="t-xs t-b" x="382" y="236">Metin araması</text>
      <text class="t-xs" x="382" y="254">iade politikası parçası</text>

      <path class="l-accent l-dash" d="M330 86 V120" marker-end="url(#r11k-aha)" />
      <text class="t-xs t-accent t-start" x="338" y="107">ürün adı</text>

      <path class="l" d="M472 58 L520 128" marker-end="url(#r11k-ah)" />
      <path class="l" d="M472 150 H516" marker-end="url(#r11k-ah)" />
      <path class="l" d="M472 242 L520 172" marker-end="url(#r11k-ah)" />

      <rect class="n-warn" x="520" y="110" width="88" height="80" rx="8" />
      <text class="t-xs t-b t-on-warn" x="564" y="130">kanıtlar</text>
      <text class="t-xs t-mono t-on-warn" x="564" y="148">[S1]</text>
      <text class="t-xs t-mono t-on-warn" x="564" y="164">[G1]</text>
      <text class="t-xs t-mono t-on-warn" x="564" y="180">[M1]</text>

      <path class="l" d="M608 150 H626" marker-end="url(#r11k-ah)" />
      <rect class="n-tip" x="630" y="118" width="80" height="64" rx="8" />
      <text class="t-xs t-b t-on-tip" x="670" y="144">atıflı</text>
      <text class="t-xs t-b t-on-tip" x="670" y="160">cevap</text>
    </svg>
  </DiagramFrame>
</template>
