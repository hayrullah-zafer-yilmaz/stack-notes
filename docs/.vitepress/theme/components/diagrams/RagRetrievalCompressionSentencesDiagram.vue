<template>
  <DiagramFrame caption="Cümle seçme örneğinin sonucu. Koyu renkli cümleler soruyla bir kök paylaştığı için seçildi; açık renkli cümleler yalnızca komşu cümle penceresiyle geldi; kesik çizgili cümleler atıldı. Cevabı taşıyan cümle (süresi 3 iş günü) sorunun hiçbir köküyle eşleşmez; yalnızca komşu penceresi sayesinde bağlamda kalır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r09j-title r09j-desc">
      <title id="r09j-title">Cümle seçme: seçilen, komşu olarak gelen ve atılan cümleler</title>
      <desc id="r09j-desc">Üç sütun, üç parça. c1'de mazeret izni, evlilik izni ve bir ay içinde kullanma cümleleri seçildi; süresi üç iş günü cümlesi komşu olarak geldi ve cevap olarak işaretli. c2'nin üç cümlesi atıldı. c3'te evlilik yardımı cümlesi seçildi, tutar güncellemesi komşu olarak geldi, nikah cüzdanı cümlesi atıldı. Altta sözcük sayıları: komşusuz 67'den 26'ya, cevap kayıp; komşuyla 67'den 39'a, cevap içeride.</desc>
      <text class="t-sm t-b" x="125" y="30">c1</text>
      <rect class="n-accent" x="20" y="44" width="210" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="125" y="59">mazeret izni onayla</text>
      <rect class="n-accent" x="20" y="84" width="210" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="125" y="99">evlilik izni verilir</text>
      <rect class="n-tip" x="20" y="124" width="210" height="30" rx="5" />
      <text class="t-xs t-on-tip" x="125" y="139">süresi 3 iş günü (cevap)</text>
      <rect class="n-accent" x="20" y="164" width="210" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="125" y="179">bir ay içinde kullanılmalı</text>
      <text class="t-sm t-b" x="360" y="30">c2</text>
      <rect class="n-ghost" x="255" y="44" width="210" height="30" rx="5" />
      <text class="t-xs t-muted" x="360" y="59">portaldan açılır</text>
      <rect class="n-ghost" x="255" y="84" width="210" height="30" rx="5" />
      <text class="t-xs t-muted" x="360" y="99">beş gün önce girilir</text>
      <rect class="n-ghost" x="255" y="124" width="210" height="30" rx="5" />
      <text class="t-xs t-muted" x="360" y="139">hafta sonu bakım</text>
      <text class="t-sm t-b" x="595" y="30">c3</text>
      <rect class="n-accent" x="490" y="44" width="210" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="595" y="59">evlilik yardımı ödenir</text>
      <rect class="n-tip" x="490" y="84" width="210" height="30" rx="5" />
      <text class="t-xs t-on-tip" x="595" y="99">tutar ocakta güncellenir</text>
      <rect class="n-ghost" x="490" y="124" width="210" height="30" rx="5" />
      <text class="t-xs t-muted" x="595" y="139">nikah cüzdanı kopyası</text>

      <rect class="n-accent" x="20" y="200" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="40" y="207">soruyla eşleşti</text>
      <rect class="n-tip" x="160" y="200" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="180" y="207">komşu olarak geldi</text>
      <rect class="n-ghost" x="310" y="200" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="330" y="207">atıldı</text>

      <text class="t-xs t-start" x="20" y="236">komşu = 0: 67 → 26 sözcük, "3 iş günü" kayıp</text>
      <text class="t-xs t-start" x="20" y="254">komşu = 1: 67 → 39 sözcük, "3 iş günü" bağlamda</text>
    </svg>
  </DiagramFrame>
</template>
