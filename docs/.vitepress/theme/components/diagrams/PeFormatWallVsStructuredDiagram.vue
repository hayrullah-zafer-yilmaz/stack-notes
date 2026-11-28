<template>
  <DiagramFrame caption="Aynı talimatın iki yazımı. Solda her şey tek paragrafta: adımlar, biçim ve eksik bilgi kuralı birbirine karışıyor. Sağda başlıklar bölümleri, numaralar adımların sırasını, boş satırlar da sınırları gösteriyor. İçerik aynı, ama sağdakini hem bir insan hem bir model daha kolay izler.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="pec1-title pec1-desc">
      <title id="pec1-title">Tek paragraf prompt ile bölümlenmiş prompt</title>
      <desc id="pec1-desc">Solda turuncu bir kutuda beş satıra yayılmış, bölünmemiş bir talimat paragrafı. Sağda yeşil bir kutuda aynı talimat Görev, Adımlar ve Çıktı biçimi başlıklarına ayrılmış; adımlar 1, 2, 3 diye numaralanmış.</desc>

      <rect class="n-warn" x="20" y="20" width="330" height="280" rx="6" />
      <text class="t-b t-on-warn" x="185" y="44">Tek paragraf</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="84">müşteri e-postasını destek ekibi için</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="102">özetle önce asıl isteği yaz sonra varsa</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="120">sipariş numarasını ve ruh halini tek</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="138">sözcükle yaz İstek Sipariş Ruh hali</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="156">diye yaz numara yoksa yok yaz</text>
      <text class="t-xs t-on-warn" x="185" y="222">Hangi cümle adım, hangisi biçim?</text>
      <text class="t-xs t-on-warn" x="185" y="242">"yok yaz" hangi alan için?</text>

      <rect class="n-tip" x="370" y="20" width="330" height="280" rx="6" />
      <text class="t-b t-on-tip" x="535" y="44">Bölümlenmiş</text>
      <text class="t-xs t-mono t-b t-start t-on-tip" x="386" y="80">## Görev</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="98">E-postayı destek ekibi için özetle.</text>
      <text class="t-xs t-mono t-b t-start t-on-tip" x="386" y="130">## Adımlar</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="148">1. Asıl isteği bir cümleyle yaz.</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="166">2. Sipariş numarasını yaz; yoksa "yok".</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="184">3. Ruh halini tek sözcükle yaz.</text>
      <text class="t-xs t-mono t-b t-start t-on-tip" x="386" y="216">## Çıktı biçimi</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="234">İstek: ...</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="252">Sipariş: ...</text>
      <text class="t-xs t-mono t-start t-on-tip" x="386" y="270">Ruh hali: ...</text>
    </svg>
  </DiagramFrame>
</template>
