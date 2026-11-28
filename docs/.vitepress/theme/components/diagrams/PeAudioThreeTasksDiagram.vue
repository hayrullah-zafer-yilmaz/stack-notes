<template>
  <DiagramFrame caption="Sesle ilgili üç iş ve her birinde prompt'un rolü. Konuşmayı yazıya dökerken prompt bir talimat değil, modelin doğru yazmasına yardım eden bir bağlamdır: adlar, terimler ve önceki parçanın sonu. Sesi anlarken prompt, ses hakkında sorulan sorudur. Ses üretirken ise okunacak metin ile nasıl okunacağını anlatan talimat ayrı ayrı verilir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="pef5-title pef5-desc">
      <title id="pef5-title">Konuşmayı yazıya dökmek, sesi anlamak ve ses üretmek</title>
      <desc id="pef5-desc">Üç satır. Birinci satırda ses kaydı ve adları içeren bir prompt transkripsiyon modeline girer, çıktı transkripttir. İkinci satırda ses kaydı ve "03:10'da ne karar alındı?" sorusu çok modlu modele girer, çıktı metin cevaptır. Üçüncü satırda okunacak metin ve "sakin, sıcak ton" talimatı ses üretim modeline girer, çıktı ses dosyasıdır.</desc>
      <defs>
        <marker id="pef5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="18" width="210" height="34" rx="6" />
      <text class="t-sm t-on-info" x="125" y="35">ses kaydı (toplanti.mp3)</text>
      <rect class="n" x="20" y="60" width="210" height="34" rx="6" />
      <text class="t-xs" x="125" y="77">prompt: adlar ve önceki parça</text>
      <path class="l" d="M230 35 H262 V56 H296" marker-end="url(#pef5-ah)" />
      <path class="l" d="M230 77 H262 V56" />
      <rect class="n-strong" x="300" y="26" width="180" height="60" rx="6" />
      <text class="t-sm t-b" x="390" y="48">Transkripsiyon modeli</text>
      <text class="t-xs t-muted" x="390" y="68">konuşmayı yazıya döker</text>
      <path class="l" d="M480 56 H516" marker-end="url(#pef5-ah)" />
      <rect class="n-tip" x="520" y="36" width="180" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="610" y="56">metin (transkript)</text>

      <path class="l l-thin l-dash" d="M20 108 H700" />

      <rect class="n-info" x="20" y="122" width="210" height="34" rx="6" />
      <text class="t-sm t-on-info" x="125" y="139">ses kaydı</text>
      <rect class="n" x="20" y="164" width="210" height="34" rx="6" />
      <text class="t-xs" x="125" y="181">soru: 03:10'da ne karar alındı?</text>
      <path class="l" d="M230 139 H262 V160 H296" marker-end="url(#pef5-ah)" />
      <path class="l" d="M230 181 H262 V160" />
      <rect class="n-strong" x="300" y="130" width="180" height="60" rx="6" />
      <text class="t-sm t-b" x="390" y="152">Çok modlu model</text>
      <text class="t-xs t-muted" x="390" y="172">sesi dinleyip cevaplar</text>
      <path class="l" d="M480 160 H516" marker-end="url(#pef5-ah)" />
      <rect class="n-tip" x="520" y="140" width="180" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="610" y="160">metin cevap</text>

      <path class="l l-thin l-dash" d="M20 212 H700" />

      <rect class="n" x="20" y="226" width="210" height="34" rx="6" />
      <text class="t-sm" x="125" y="243">metin: okunacak cümle</text>
      <rect class="n-accent" x="20" y="268" width="210" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="125" y="285">talimat: sakin, sıcak bir ton</text>
      <path class="l" d="M230 243 H262 V264 H296" marker-end="url(#pef5-ah)" />
      <path class="l" d="M230 285 H262 V264" />
      <rect class="n-strong" x="300" y="234" width="180" height="60" rx="6" />
      <text class="t-sm t-b" x="390" y="256">Ses üretim (TTS) modeli</text>
      <text class="t-xs t-muted" x="390" y="276">metni seslendirir</text>
      <path class="l" d="M480 264 H516" marker-end="url(#pef5-ah)" />
      <rect class="n-info" x="520" y="244" width="180" height="40" rx="6" />
      <text class="t-sm t-on-info" x="610" y="264">ses dosyası</text>
    </svg>
  </DiagramFrame>
</template>
