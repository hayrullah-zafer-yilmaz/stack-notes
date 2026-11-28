<template>
  <DiagramFrame caption="Tek satırlık yorum // işaretinden başlar ve ilk satır sonu karakterinden hemen önce biter; satır sonu yoruma dahil değildir ve ASI tarafından görülür. LS (U+2028) gibi görünmez satır sonları da yorumu bitirir: editörde aynı satırda duran kod, motor için yeni bir satırdır ve çalışır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="c4-title c4-desc">
      <title id="c4-title">Tek satırlık yorum nerede biter?</title>
      <desc id="c4-desc">Üst sırada karakter akışı soldan sağa gösterilir: kod "let x = 1", yorum "// başlangıç değeri", bir LF satır sonu ve sonraki satırdaki kod "let y = 2". Yorumun kapsadığı aralığı motor atar; LF yorumun dışında kalır ve ASI'ye kalır. Alt sırada tuzak gösterilir: "// kapatıldı:" yorumundan sonra görünmez bir LS (U+2028) karakteri ve ardından "sil()" gelir; sil() yorumun dışında kalır ve çalışır.</desc>

      <text class="t-sm t-b t-start" x="20" y="16">Normal durum: yorum satır sonunda biter</text>

      <text class="t-xs t-muted" x="85" y="40">kod</text>
      <text class="t-xs t-muted" x="300" y="40">yorum (SingleLineComment)</text>
      <text class="t-xs t-muted" x="478" y="40">satır sonu</text>
      <text class="t-xs t-muted" x="615" y="40">sonraki satır: yine kod</text>

      <rect class="n" x="20" y="50" width="130" height="36" rx="4" />
      <text class="t-mono" x="85" y="68">let x = 1</text>
      <rect class="n-warn" x="150" y="50" width="300" height="36" rx="4" />
      <text class="t-mono t-on-warn" x="300" y="68">// başlangıç değeri</text>
      <rect class="n-info" x="450" y="50" width="56" height="36" rx="4" />
      <text class="t-mono t-on-info" x="478" y="68">LF</text>
      <rect class="n" x="530" y="50" width="170" height="36" rx="4" />
      <text class="t-mono" x="615" y="68">let y = 2</text>

      <path class="l l-thin" d="M150 92 V98 H450 V92" />
      <text class="t-xs t-warn" x="300" y="110">motor bu aralığı atar (boşluk gibi)</text>
      <text class="t-xs t-info" x="478" y="110">ASI'ye kalır</text>

      <text class="t-sm t-b t-start" x="20" y="150">Tuzak: LS (U+2028) da satır sonudur</text>

      <rect class="n-warn" x="20" y="170" width="200" height="36" rx="4" />
      <text class="t-mono t-on-warn" x="120" y="188">// kapatıldı:</text>
      <rect class="n-danger" x="220" y="170" width="90" height="36" rx="4" />
      <text class="t-mono t-on-danger" x="265" y="181">LS</text>
      <text class="t-xs t-on-danger" x="265" y="196">U+2028</text>
      <rect class="n-danger" x="310" y="170" width="150" height="36" rx="4" />
      <text class="t-mono t-on-danger" x="385" y="188">sil()</text>

      <text class="t-xs t-start" x="476" y="176">Editör tek satır gösterebilir;</text>
      <text class="t-xs t-start" x="476" y="192">motor için sil() yeni satırda,</text>
      <text class="t-xs t-start t-danger" x="476" y="208">yani kod olarak çalışır.</text>
    </svg>
  </DiagramFrame>
</template>
