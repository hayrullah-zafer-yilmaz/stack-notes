<template>
  <DiagramFrame caption="JSON isteyen bir programın döngüsü. Cevap ayıklanır ve doğrulanır. Bir kapıda takılırsa hatalı cevap ve somut sorun listesi konuşmaya eklenir ve model yeniden çağrılır. Deneme sınırı dolduğunda program yanlış bir değerle devam etmez: hata verir, işi bir insana bırakır ya da API'nin şemaya bağlı çıktısına geçmenin zamanı geldiğini bildirir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pee5-title pee5-desc">
      <title id="pee5-title">JSON için doğrulama ve onarım döngüsü</title>
      <desc id="pee5-desc">Üst sırada dört kutu oklarla bağlıdır: mesajlar, model, ayıkla ve doğrula, kullan. Ayıkla ve doğrula kutusundan aşağı bir ok, düzeltme mesajı kutusuna gider. Düzeltme mesajı kutusundan yukarı bir ok modele geri döner. Düzeltme mesajı kutusundan sağa giden bir ok, deneme sınırı dolunca yazan bir tehlike kutusuna ulaşır.</desc>
      <defs>
        <marker id="pee5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pee5-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="140" height="64" rx="6" />
      <text class="t-sm t-b" x="90" y="54">Mesajlar</text>
      <text class="t-xs t-muted" x="90" y="74">sistem + kullanıcı</text>

      <rect class="n-accent" x="200" y="30" width="140" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="270" y="54">Model</text>
      <text class="t-xs t-on-accent" x="270" y="74">metin üretir</text>

      <rect class="n-info" x="380" y="30" width="140" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="450" y="54">Ayıkla, doğrula</text>
      <text class="t-xs t-on-info" x="450" y="74">json_ayikla, dogrula</text>

      <rect class="n-tip" x="560" y="30" width="140" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="54">Kullan</text>
      <text class="t-xs t-on-tip" x="630" y="74">sorun listesi boş</text>

      <path class="l" d="M160 62 H198" marker-end="url(#pee5-ah)" />
      <path class="l" d="M340 62 H378" marker-end="url(#pee5-ah)" />
      <path class="l" d="M520 62 H558" marker-end="url(#pee5-ah)" />

      <path class="l-warn" d="M450 94 V166" marker-end="url(#pee5-ah-warn)" />
      <text class="t-xs t-warn t-start" x="458" y="132">sorun var</text>
      <path class="l-warn" d="M270 170 V98" marker-end="url(#pee5-ah-warn)" />
      <text class="t-xs t-warn t-end" x="262" y="132">yeniden çağır</text>

      <rect class="n-warn" x="200" y="170" width="300" height="70" rx="6" />
      <text class="t-sm t-b t-on-warn" x="350" y="192">Düzeltme mesajı</text>
      <text class="t-xs t-on-warn" x="350" y="212">asistan: hatalı cevap</text>
      <text class="t-xs t-on-warn" x="350" y="228">kullanıcı: sorunlar + "yalnızca JSON"</text>

      <path class="l l-dash" d="M500 205 H538" marker-end="url(#pee5-ah)" />
      <rect class="n-danger" x="540" y="170" width="160" height="70" rx="6" />
      <text class="t-sm t-b t-on-danger" x="620" y="192">Sınır doldu</text>
      <text class="t-xs t-on-danger" x="620" y="212">hata ver ya da insana</text>
      <text class="t-xs t-on-danger" x="620" y="228">gönder, şemaya geç</text>
    </svg>
  </DiagramFrame>
</template>
