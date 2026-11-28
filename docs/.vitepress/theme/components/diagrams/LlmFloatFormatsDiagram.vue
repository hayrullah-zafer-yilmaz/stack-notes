<template>
  <DiagramFrame caption="Eğitimde kullanılan kayan noktalı sayı biçimlerinin bit düzeni. Üs bitleri sayının ne kadar büyük ya da küçük olabileceğini (aralığı), kesir bitleri ne kadar ince ayrım yapabileceğini (hassasiyeti) belirler. BF16, FP32 ile aynı 8 bitlik üssü kullanır, yani aralığı aynıdır; FP16 daha hassastır ama en büyük değeri 65.504'tür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmp6-title lmp6-desc">
      <title id="lmp6-title">FP32, BF16, FP16 ve FP8 biçimlerinin bit düzeni</title>
      <desc id="lmp6-desc">Beş yatay çubuk, genişlikleri bit sayısıyla orantılı. FP32: 1 işaret, 8 üs, 23 kesir biti, en büyük değer yaklaşık 3,4e38. BF16: 1, 8, 7, en büyük değer yaklaşık 3,4e38; FP32'nin ilk 16 bitiyle aynıdır. FP16: 1, 5, 10, en büyük değer 65.504. FP8 E4M3: 1, 4, 3, en büyük değer 448. FP8 E5M2: 1, 5, 2, en büyük değer 57.344.</desc>

      <text class="t-xs t-b t-muted t-start" x="20" y="22">biçim</text>
      <text class="t-xs t-b t-muted t-start" x="140" y="22">bitler: işaret, üs, kesir</text>
      <text class="t-xs t-b t-muted t-start" x="600" y="22">en büyük değer</text>

      <text class="t-b t-start" x="20" y="48">FP32</text>
      <text class="t-xs t-muted t-start" x="20" y="63">32 bit, 4 bayt</text>
      <rect class="n-danger" x="140" y="40" width="14" height="28" />
      <text class="t-xs t-on-danger" x="147" y="54">1</text>
      <rect class="n-accent" x="154" y="40" width="112" height="28" />
      <text class="t-sm t-on-accent" x="210" y="54">8</text>
      <rect class="n-info" x="266" y="40" width="322" height="28" />
      <text class="t-sm t-on-info" x="427" y="54">23</text>
      <text class="t-sm t-start" x="600" y="54">≈ 3,4e38</text>

      <path class="l-thin l l-dash" d="M364 68 V86" />

      <text class="t-b t-start" x="20" y="94">BF16</text>
      <text class="t-xs t-muted t-start" x="20" y="109">16 bit, 2 bayt</text>
      <rect class="n-danger" x="140" y="86" width="14" height="28" />
      <text class="t-xs t-on-danger" x="147" y="100">1</text>
      <rect class="n-accent" x="154" y="86" width="112" height="28" />
      <text class="t-sm t-on-accent" x="210" y="100">8</text>
      <rect class="n-info" x="266" y="86" width="98" height="28" />
      <text class="t-sm t-on-info" x="315" y="100">7</text>
      <text class="t-xs t-muted t-start" x="372" y="100">FP32'nin ilk 16 biti</text>
      <text class="t-sm t-start" x="600" y="100">≈ 3,4e38</text>

      <text class="t-b t-start" x="20" y="140">FP16</text>
      <text class="t-xs t-muted t-start" x="20" y="155">16 bit, 2 bayt</text>
      <rect class="n-danger" x="140" y="132" width="14" height="28" />
      <text class="t-xs t-on-danger" x="147" y="146">1</text>
      <rect class="n-accent" x="154" y="132" width="70" height="28" />
      <text class="t-sm t-on-accent" x="189" y="146">5</text>
      <rect class="n-info" x="224" y="132" width="140" height="28" />
      <text class="t-sm t-on-info" x="294" y="146">10</text>
      <text class="t-sm t-start" x="600" y="146">65.504</text>

      <text class="t-b t-start" x="20" y="186">FP8 E4M3</text>
      <text class="t-xs t-muted t-start" x="20" y="201">8 bit, 1 bayt</text>
      <rect class="n-danger" x="140" y="178" width="14" height="28" />
      <text class="t-xs t-on-danger" x="147" y="192">1</text>
      <rect class="n-accent" x="154" y="178" width="56" height="28" />
      <text class="t-sm t-on-accent" x="182" y="192">4</text>
      <rect class="n-info" x="210" y="178" width="42" height="28" />
      <text class="t-sm t-on-info" x="231" y="192">3</text>
      <text class="t-sm t-start" x="600" y="192">448</text>

      <text class="t-b t-start" x="20" y="232">FP8 E5M2</text>
      <text class="t-xs t-muted t-start" x="20" y="247">8 bit, 1 bayt</text>
      <rect class="n-danger" x="140" y="224" width="14" height="28" />
      <text class="t-xs t-on-danger" x="147" y="238">1</text>
      <rect class="n-accent" x="154" y="224" width="70" height="28" />
      <text class="t-sm t-on-accent" x="189" y="238">5</text>
      <rect class="n-info" x="224" y="224" width="28" height="28" />
      <text class="t-sm t-on-info" x="238" y="238">2</text>
      <text class="t-sm t-start" x="600" y="238">57.344</text>

      <rect class="n-danger" x="20" y="272" width="14" height="12" />
      <text class="t-xs t-start" x="40" y="278">işaret: artı ya da eksi</text>
      <rect class="n-accent" x="220" y="272" width="14" height="12" />
      <text class="t-xs t-start" x="240" y="278">üs: aralığı belirler</text>
      <rect class="n-info" x="400" y="272" width="14" height="12" />
      <text class="t-xs t-start" x="420" y="278">kesir: hassasiyeti belirler</text>
    </svg>
  </DiagramFrame>
</template>
