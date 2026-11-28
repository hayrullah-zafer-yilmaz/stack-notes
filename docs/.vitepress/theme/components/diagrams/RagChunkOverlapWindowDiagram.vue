<template>
  <DiagramFrame caption="Örtüşmesiz bölmede bir sınır cümlenin ortasına düşebilir ve cümle iki parçaya dağılır. Örtüşmeli bölmede her parça bir öncekinin son kısmını tekrar eder; aynı cümle ikinci parçanın içinde bütün kalır. Bir parçanın başından sonrakinin başına atlanan miktar adımdır ve boyut eksi örtüşmeye eşittir. Adım küçüldükçe parça sayısı ve saklanan metin artar.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r05e-title r05e-desc">
      <title id="r05e-title">Örtüşme, boyut ve adım</title>
      <desc id="r05e-desc">En üstte bir metin şeridi ve içinde turuncu ile işaretlenmiş bir cümle. Altında örtüşmesiz üç parça; birinci ile ikinci parçanın sınırı cümlenin ortasından geçiyor ve kırmızı çizgiyle işaretli. Onun altında birbirinin üstüne binen dört örtüşmeli parça; cümle ikinci parçanın içinde bütün. En altta boyut, adım ve örtüşmenin uzunluklarını gösteren ölçü çizgileri.</desc>

      <rect class="n-plain" x="40" y="30" width="640" height="26" rx="4" />
      <rect class="n-warn" x="220" y="30" width="80" height="26" rx="4" />
      <text class="t-xs t-on-warn" x="260" y="43">cümle</text>
      <text class="t-xs t-muted t-start" x="40" y="18">belge metni</text>

      <text class="t-sm t-b t-start" x="40" y="78">Örtüşmesiz</text>
      <rect class="n-info" x="40" y="86" width="218" height="30" rx="4" />
      <text class="t-xs t-on-info" x="130" y="101">parça 1</text>
      <rect class="n-info" x="262" y="86" width="218" height="30" rx="4" />
      <text class="t-xs t-on-info" x="390" y="101">parça 2</text>
      <rect class="n-info" x="484" y="86" width="196" height="30" rx="4" />
      <text class="t-xs t-on-info" x="582" y="101">parça 3</text>
      <path class="l-danger" d="M260 62 V122" />
      <text class="t-xs t-danger t-start" x="266" y="132">sınır cümlenin ortasında</text>

      <text class="t-sm t-b t-start" x="40" y="152">Örtüşmeli</text>
      <rect class="n-tip" x="40" y="160" width="220" height="26" rx="4" />
      <rect class="n-tip" x="340" y="160" width="220" height="26" rx="4" />
      <rect class="n-accent" x="190" y="172" width="220" height="26" rx="4" />
      <rect class="n-accent" x="490" y="172" width="190" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="115" y="166">parça 1</text>
      <text class="t-xs t-on-tip" x="450" y="166">parça 3</text>
      <text class="t-xs t-on-accent" x="300" y="192">parça 2: cümle bütün</text>
      <text class="t-xs t-on-accent" x="620" y="192">parça 4</text>

      <path class="l l-thin" d="M40 212 H260 M40 207 V217 M260 207 V217" />
      <text class="t-xs t-start" x="268" y="212">boyut</text>
      <path class="l-accent" d="M40 230 H190 M40 225 V235 M190 225 V235" />
      <text class="t-xs t-accent t-start" x="40" y="244">adım</text>
      <path class="l-warn" d="M190 230 H260 M260 225 V235" />
      <text class="t-xs t-warn t-start" x="198" y="244">örtüşme</text>

      <text class="t-sm t-start" x="330" y="230">adım = boyut − örtüşme</text>
      <text class="t-xs t-muted t-start" x="330" y="250">saklanan metin ≈ boyut / adım kat</text>
    </svg>
  </DiagramFrame>
</template>
