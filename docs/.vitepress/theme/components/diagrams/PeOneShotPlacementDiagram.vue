<template>
  <DiagramFrame caption="Tek örneği prompt'a koymanın iki yolu. Solda örnek, talimatla aynı mesajın içinde etiketlerle işaretlenmiş durumda. Sağda örnek, sahte bir konuşma turu olarak yazılmış: örnek girdi bir kullanıcı mesajı, örnek çıktı bir asistan mesajı. İkinci yolda model örnek cevabı kendi önceki cevabı gibi görür ve biçimi izlemeye yatkın olur; birinci yolda örnek ile gerçek konuşma birbirine karışmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pec10-title pec10-desc">
      <title id="pec10-title">Satır içi örnek ve sohbet turu olarak örnek</title>
      <desc id="pec10-desc">Solda tek bir büyük kutu: talimat, ornek etiketleri arasında örnek girdi ve çıktı, ardından yeni girdi. Sağda alt alta dört mesaj kutusu: sistem mesajında talimat, kullanıcı mesajında örnek girdi, asistan mesajında örnek çıktı, kullanıcı mesajında yeni girdi.</desc>

      <text class="t-b" x="185" y="24">Satır içi</text>
      <rect class="n-strong" x="20" y="40" width="330" height="240" rx="6" />
      <text class="t-xs t-b t-start" x="36" y="64">tek mesaj</text>
      <text class="t-xs t-mono t-start" x="36" y="92">Talimat ...</text>
      <rect class="n-ghost" x="36" y="108" width="298" height="76" rx="4" />
      <text class="t-xs t-mono t-start t-accent" x="48" y="128">&lt;ornek&gt;</text>
      <text class="t-xs t-mono t-start" x="60" y="148">Özellikler: ... / Başlık: ...</text>
      <text class="t-xs t-mono t-start t-accent" x="48" y="170">&lt;/ornek&gt;</text>
      <text class="t-xs t-mono t-start" x="36" y="214">Özellikler: (yeni girdi)</text>
      <text class="t-xs t-mono t-start" x="36" y="234">Başlık:</text>

      <text class="t-b" x="535" y="24">Sohbet turları</text>
      <rect class="n" x="370" y="40" width="330" height="48" rx="6" />
      <text class="t-xs t-b t-start" x="386" y="60">system</text>
      <text class="t-xs t-mono t-start" x="386" y="78">Talimat ...</text>
      <rect class="n-info" x="370" y="98" width="330" height="48" rx="6" />
      <text class="t-xs t-b t-start t-on-info" x="386" y="118">user (örnek girdi)</text>
      <text class="t-xs t-mono t-start t-on-info" x="386" y="136">marka: Sesli; ...</text>
      <rect class="n-accent" x="370" y="156" width="330" height="48" rx="6" />
      <text class="t-xs t-b t-start t-on-accent" x="386" y="176">assistant (örnek çıktı)</text>
      <text class="t-xs t-mono t-start t-on-accent" x="386" y="194">Sesli Kablosuz Kulaklık, ...</text>
      <rect class="n-info" x="370" y="214" width="330" height="48" rx="6" />
      <text class="t-xs t-b t-start t-on-info" x="386" y="234">user (yeni girdi)</text>
      <text class="t-xs t-mono t-start t-on-info" x="386" y="252">marka: Adım; ...</text>
    </svg>
  </DiagramFrame>
</template>
