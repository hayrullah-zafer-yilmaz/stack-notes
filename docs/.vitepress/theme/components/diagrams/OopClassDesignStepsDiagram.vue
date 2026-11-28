<template>
  <DiagramFrame caption="Sınıf tasarımının yedi sorusu. Her adım bir öncekinin cevabına dayanır: Adı olmayan bir şeyin sorumluluğu yazılamaz, sorumluluğu belli olmayan bir sınıfın dış yüzeyi de seçilemez. Sonunda bölümün kontrol listesi, her kararı ayrıntılı anlatan sayfaya geri götürür.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c323a-title c323a-desc">
      <title id="c323a-title">Sınıf tasarımının yedi adımı</title>
      <desc id="c323a-desc">İki sıra halinde sekiz kutu ve aralarında oklar var. Birinci sıra: 1. Ad, bu şey neyin adı; 2. Sorumluluk, ne bilir, ne yapar; 3. Dış yüzey, dışarıya ne açılmalı; 4. Değişmezler, hep doğru kalan ne. İkinci sıra: 5. Değişmezlik, durum değişmeli mi; 6. Kalıtıma açıklık, türetilecek mi; 7. Tür seçimi, class, struct ya da record; son kutu bölümün kontrol listesi.</desc>
      <defs>
        <marker id="c323a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="97" y="54">1. Ad</text>
      <text class="t-xs t-on-info" x="97" y="78">Bu şey neyin adı?</text>
      <text class="t-xs t-on-info" x="97" y="96">tekil bir isim</text>

      <rect class="n-info" x="195" y="30" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="272" y="54">2. Sorumluluk</text>
      <text class="t-xs t-on-info" x="272" y="78">Ne bilir, ne yapar?</text>
      <text class="t-xs t-on-info" x="272" y="96">tek cümle</text>

      <rect class="n-info" x="370" y="30" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="447" y="54">3. Dış yüzey</text>
      <text class="t-xs t-on-info" x="447" y="78">Dışarıya ne açılmalı?</text>
      <text class="t-xs t-on-info" x="447" y="96">olabildiğince az üye</text>

      <rect class="n-info" x="545" y="30" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="622" y="54">4. Değişmezler</text>
      <text class="t-xs t-on-info" x="622" y="78">Hep doğru kalan ne?</text>
      <text class="t-xs t-on-info" x="622" y="96">yapıcı denetler</text>

      <rect class="n-info" x="20" y="160" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="97" y="184">5. Değişmezlik</text>
      <text class="t-xs t-on-info" x="97" y="208">Durum değişmeli mi?</text>
      <text class="t-xs t-on-info" x="97" y="226">değişmeyeni kilitle</text>

      <rect class="n-info" x="195" y="160" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="272" y="184">6. Kalıtıma açıklık</text>
      <text class="t-xs t-on-info" x="272" y="208">Türetilecek mi?</text>
      <text class="t-xs t-on-info" x="272" y="226">değilse sealed</text>

      <rect class="n-info" x="370" y="160" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="447" y="184">7. Tür seçimi</text>
      <text class="t-xs t-on-info" x="447" y="208">class, struct, record?</text>
      <text class="t-xs t-on-info" x="447" y="226">kimlik mi, değer mi?</text>

      <rect class="n-tip" x="545" y="160" width="155" height="80" rx="6" />
      <text class="t-sm t-b t-on-tip" x="622" y="190">Kontrol listesi</text>
      <text class="t-xs t-on-tip" x="622" y="214">bölümün sayfalarına dön</text>

      <path class="l-accent" d="M175 70 H191" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M350 70 H366" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M525 70 H541" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M622 110 V135 H97 V156" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M175 200 H191" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M350 200 H366" marker-end="url(#c323a-ah)" />
      <path class="l-accent" d="M525 200 H541" marker-end="url(#c323a-ah)" />
    </svg>
  </DiagramFrame>
</template>
