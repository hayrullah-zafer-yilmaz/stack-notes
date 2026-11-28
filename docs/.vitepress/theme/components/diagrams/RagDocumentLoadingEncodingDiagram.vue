<template>
  <DiagramFrame caption="Karakter kodlamasını seçme sırası. Önce bayt sırası işaretine (BOM) bakılır; sonra kaynağın bildirdiği kodlama (HTTP başlığı ya da belgenin kendi beyanı) denenir; ardından baytların katı kurallarla UTF-8 olarak çözülüp çözülmediğine bakılır. Hiçbiri tutmazsa eski bir Türkçe kod sayfası (cp1254) yedek olarak kullanılır ve belge sonradan kontrol edilmek üzere işaretlenir. cp1254 neredeyse her bayt dizisini hatasız çözer; bu yüzden sonda durur.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r03j-title r03j-desc">
      <title id="r03j-title">Karakter kodlaması karar sırası</title>
      <desc id="r03j-desc">Soldan sağa: baytlar kutusu, BOM var mı karar kutusu, bildirilen kodlama çözüyor mu karar kutusu, katı UTF-8 çözüyor mu karar kutusu ve en sağda cp1254 yedeği ve işaretle kutusu. Karar kutuları arasındaki oklarda hayır yazar. Her karar kutusundan aşağıya evet oku iner: BOM'a göre çöz, bildirileni kullan ve UTF-8 kutularına.</desc>
      <defs>
        <marker id="r03j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="40" width="90" height="56" rx="8" />
      <text class="t-sm t-b" x="55" y="68">Baytlar</text>

      <path class="l" d="M100 68 H121" marker-end="url(#r03j-ah)" />
      <rect class="n-warn" x="125" y="40" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="190" y="60">BOM</text>
      <text class="t-xs t-on-warn" x="190" y="78">var mı?</text>

      <path class="l" d="M255 68 H276" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-danger" x="266" y="56">hayır</text>
      <rect class="n-warn" x="280" y="40" width="140" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="350" y="60">Bildirilen kodlama</text>
      <text class="t-xs t-on-warn" x="350" y="78">var ve çözüyor mu?</text>

      <path class="l" d="M420 68 H441" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-danger" x="431" y="56">hayır</text>
      <rect class="n-warn" x="445" y="40" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="510" y="60">Katı UTF-8</text>
      <text class="t-xs t-on-warn" x="510" y="78">çözüyor mu?</text>

      <path class="l" d="M575 68 H596" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-danger" x="586" y="56">hayır</text>
      <rect class="n-danger" x="600" y="40" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-danger" x="655" y="60">cp1254 yedeği</text>
      <text class="t-xs t-on-danger" x="655" y="78">işaretle</text>

      <path class="l" d="M190 96 V146" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-tip t-start" x="196" y="122">evet</text>
      <rect class="n-tip" x="125" y="150" width="130" height="44" rx="8" />
      <text class="t-sm t-on-tip" x="190" y="172">BOM'a göre çöz</text>

      <path class="l" d="M350 96 V146" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-tip t-start" x="356" y="122">evet</text>
      <rect class="n-tip" x="280" y="150" width="140" height="44" rx="8" />
      <text class="t-sm t-on-tip" x="350" y="172">Bildirileni kullan</text>

      <path class="l" d="M510 96 V146" marker-end="url(#r03j-ah)" />
      <text class="t-xs t-tip t-start" x="516" y="122">evet</text>
      <rect class="n-tip" x="445" y="150" width="130" height="44" rx="8" />
      <text class="t-sm t-on-tip" x="510" y="172">UTF-8</text>

      <text class="t-xs t-muted" x="350" y="216">Her durumda kullanılan kodlamayı belge kaydına yazın.</text>
    </svg>
  </DiagramFrame>
</template>
