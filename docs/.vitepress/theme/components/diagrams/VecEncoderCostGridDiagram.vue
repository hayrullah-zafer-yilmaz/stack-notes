<template>
  <DiagramFrame caption="Dört belge ve üç sorgu için model çalıştırma sayısı. Çift kodlayıcıda model yalnızca kenarlardaki metinler için çalışır: 4 belge + 3 sorgu = 7 çalıştırma; tablodaki 12 hücre yalnızca ucuz nokta çarpımlarıdır. Çapraz kodlayıcıda her hücre ayrı bir model çalıştırmasıdır: 4 × 3 = 12. Belge sayısı milyonlara çıktığında bu fark, toplama ile çarpma arasındaki farktır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcf14-title vcf14-desc">
      <title id="vcf14-title">Çift kodlayıcı ile çapraz kodlayıcının maliyet tablosu</title>
      <desc id="vcf14-desc">İki tablo yan yana. Soldaki çift kodlayıcı tablosunda dört belge başlığı ve üç sorgu başlığı renkli, yani modelden geçer; iç hücreler nokta çarpımı olarak işaretli. Toplam 7 model çalıştırması. Sağdaki çapraz kodlayıcı tablosunda başlıklar renksiz, on iki iç hücrenin hepsi renkli, yani her biri bir model çalıştırması. Toplam 12.</desc>

      <text class="t-sm t-b" x="180" y="18">Çift kodlayıcı</text>
      <text class="t-sm t-b" x="540" y="18">Çapraz kodlayıcı</text>

      <rect class="n-accent" x="80" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="110" y="49">b1</text>
      <rect class="n-accent" x="144" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="174" y="49">b2</text>
      <rect class="n-accent" x="208" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="238" y="49">b3</text>
      <rect class="n-accent" x="272" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="302" y="49">b4</text>
      <rect class="n-accent" x="20" y="70" width="54" height="40" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="47" y="90">s1</text>
      <rect class="n-accent" x="20" y="114" width="54" height="40" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="47" y="134">s2</text>
      <rect class="n-accent" x="20" y="158" width="54" height="40" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="47" y="178">s3</text>
      <rect class="n" x="80" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="110" y="90">u · v</text>
      <rect class="n" x="144" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="174" y="90">u · v</text>
      <rect class="n" x="208" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="238" y="90">u · v</text>
      <rect class="n" x="272" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="302" y="90">u · v</text>
      <rect class="n" x="80" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="110" y="134">u · v</text>
      <rect class="n" x="144" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="174" y="134">u · v</text>
      <rect class="n" x="208" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="238" y="134">u · v</text>
      <rect class="n" x="272" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="302" y="134">u · v</text>
      <rect class="n" x="80" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="110" y="178">u · v</text>
      <rect class="n" x="144" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="174" y="178">u · v</text>
      <rect class="n" x="208" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="238" y="178">u · v</text>
      <rect class="n" x="272" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-muted" x="302" y="178">u · v</text>
      <text class="t-sm t-b t-accent" x="180" y="222">4 + 3 = 7 model çalıştırması</text>
      <text class="t-xs t-muted" x="180" y="242">12 nokta çarpımı (ucuz)</text>

      <rect class="n" x="440" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono" x="470" y="49">b1</text>
      <rect class="n" x="504" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono" x="534" y="49">b2</text>
      <rect class="n" x="568" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono" x="598" y="49">b3</text>
      <rect class="n" x="632" y="34" width="60" height="30" rx="3" />
      <text class="t-xs t-mono" x="662" y="49">b4</text>
      <rect class="n" x="380" y="70" width="54" height="40" rx="3" />
      <text class="t-xs t-mono" x="407" y="90">s1</text>
      <rect class="n" x="380" y="114" width="54" height="40" rx="3" />
      <text class="t-xs t-mono" x="407" y="134">s2</text>
      <rect class="n" x="380" y="158" width="54" height="40" rx="3" />
      <text class="t-xs t-mono" x="407" y="178">s3</text>
      <rect class="n-warn" x="440" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="470" y="90">model</text>
      <rect class="n-warn" x="504" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="534" y="90">model</text>
      <rect class="n-warn" x="568" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="598" y="90">model</text>
      <rect class="n-warn" x="632" y="70" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="662" y="90">model</text>
      <rect class="n-warn" x="440" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="470" y="134">model</text>
      <rect class="n-warn" x="504" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="534" y="134">model</text>
      <rect class="n-warn" x="568" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="598" y="134">model</text>
      <rect class="n-warn" x="632" y="114" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="662" y="134">model</text>
      <rect class="n-warn" x="440" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="470" y="178">model</text>
      <rect class="n-warn" x="504" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="534" y="178">model</text>
      <rect class="n-warn" x="568" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="598" y="178">model</text>
      <rect class="n-warn" x="632" y="158" width="60" height="40" rx="3" />
      <text class="t-xs t-on-warn" x="662" y="178">model</text>
      <text class="t-sm t-b t-warn" x="536" y="222">4 × 3 = 12 model çalıştırması</text>
      <text class="t-xs t-muted" x="536" y="242">hiçbir şey önceden hesaplanamaz</text>
    </svg>
  </DiagramFrame>
</template>
