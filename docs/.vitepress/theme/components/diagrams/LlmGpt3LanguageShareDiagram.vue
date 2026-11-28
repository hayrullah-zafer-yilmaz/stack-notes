<template>
  <DiagramFrame caption="GPT-3'ün (2020) eğitim verisinde dillerin kelime payı. Üstteki çubuk bütün veriyi gösterir: kelimelerin yüzde 92,6'sı İngilizcedir. Alttaki çubuklar İngilizce dışındaki dillerden bazılarını büyütülmüş bir ölçekle gösterir. Türkçe yaklaşık 116 milyon kelimeyle yüzde 0,059'da kalır. Kaynak: OpenAI'ın gpt-3 deposundaki dil istatistikleri.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="lmb2-title lmb2-desc">
      <title id="lmb2-title">GPT-3 eğitim verisinde dillerin kelime payı</title>
      <desc id="lmb2-desc">Üstte yüzde yüzlük bir çubuk: İngilizce yüzde 92,6, diğer diller yüzde 7,4. Altta büyütülmüş ölçekte: Fransızca 1,82, Almanca 1,47, İspanyolca 0,77, İtalyanca 0,61, Portekizce 0,52, Rusça 0,19, Japonca 0,11, Çince 0,099, Türkçe 0,059 ve Arapça 0,031 yüzde.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">Bütün kelimeler (yüzde 100)</text>
      <rect class="n-info" x="120" y="34" width="518.8" height="30" rx="4" />
      <text class="t-sm t-b t-on-info" x="379" y="49">İngilizce: %92,6</text>
      <rect class="n-warn" x="638.8" y="34" width="41.2" height="30" rx="4" />
      <text class="t-xs t-muted" x="659" y="78">diğer: %7,4</text>

      <text class="t-sm t-b t-start" x="20" y="106">İngilizce dışındaki dillerden bazıları (ölçek büyütüldü)</text>

      <text class="t-xs t-end" x="110" y="131">Fransızca</text>
      <rect class="n" x="120" y="124" width="436.4" height="14" rx="3" />
      <text class="t-xs t-start" x="564" y="131">%1,82</text>
      <text class="t-xs t-end" x="110" y="153">Almanca</text>
      <rect class="n" x="120" y="146" width="352.6" height="14" rx="3" />
      <text class="t-xs t-start" x="481" y="153">%1,47</text>
      <text class="t-xs t-end" x="110" y="175">İspanyolca</text>
      <rect class="n" x="120" y="168" width="185.5" height="14" rx="3" />
      <text class="t-xs t-start" x="314" y="175">%0,77</text>
      <text class="t-xs t-end" x="110" y="197">İtalyanca</text>
      <rect class="n" x="120" y="190" width="145.9" height="14" rx="3" />
      <text class="t-xs t-start" x="274" y="197">%0,61</text>
      <text class="t-xs t-end" x="110" y="219">Portekizce</text>
      <rect class="n" x="120" y="212" width="126" height="14" rx="3" />
      <text class="t-xs t-start" x="254" y="219">%0,52</text>
      <text class="t-xs t-end" x="110" y="241">Rusça</text>
      <rect class="n" x="120" y="234" width="45.2" height="14" rx="3" />
      <text class="t-xs t-start" x="173" y="241">%0,19</text>
      <text class="t-xs t-end" x="110" y="263">Japonca</text>
      <rect class="n" x="120" y="256" width="26.7" height="14" rx="3" />
      <text class="t-xs t-start" x="155" y="263">%0,11</text>
      <text class="t-xs t-end" x="110" y="285">Çince</text>
      <rect class="n" x="120" y="278" width="23.8" height="14" rx="3" />
      <text class="t-xs t-start" x="152" y="285">%0,099</text>
      <text class="t-xs t-b t-accent t-end" x="110" y="307">Türkçe</text>
      <rect class="n-accent" x="120" y="300" width="14.3" height="14" rx="3" />
      <text class="t-xs t-b t-accent t-start" x="142" y="307">%0,059 (yaklaşık 116 milyon kelime)</text>
      <text class="t-xs t-end" x="110" y="329">Arapça</text>
      <rect class="n" x="120" y="322" width="7.5" height="14" rx="3" />
      <text class="t-xs t-start" x="136" y="329">%0,031</text>

      <text class="t-xs t-muted t-start" x="120" y="356">Alttaki ölçek: yüzde 1 = 240 piksel. Üstteki ölçek: yüzde 1 = 5,6 piksel.</text>
    </svg>
  </DiagramFrame>
</template>
