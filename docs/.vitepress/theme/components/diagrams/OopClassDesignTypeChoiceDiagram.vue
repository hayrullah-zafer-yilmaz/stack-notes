<template>
  <DiagramFrame caption="Tür seçimi için üç soru. Nesnesi hiç üretilmeyecek, yalnızca yardımcı fonksiyon taşıyan bir tür statik sınıftır. Kimliği önemli olan, zamanla değişen şeyler sınıftır. Değeriyle anlamlı türlerde yapı (struct) yalnızca tasarım kılavuzunun dört koşulunun hepsi sağlanınca seçilir; sağlanmıyorsa kayıt (record) uygundur.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="c323b-title c323b-desc">
      <title id="c323b-title">class, struct, record ya da statik sınıf</title>
      <desc id="c323b-desc">Solda yukarıdan aşağı üç soru kutusu, sağda sonuç kutuları var. Birinci soru: nesnesi üretilecek mi? Hayırsa statik sınıf. Evetse ikinci soru: eşitliği kimlik mi belirliyor? Evetse class, varsayılan olarak sealed. Hayırsa üçüncü soru: tek bir değeri mi temsil ediyor, 16 bayttan küçük mü, değişmez mi, nadiren mi kutulanıyor? Evetse readonly struct ya da readonly record struct. Hayırsa record.</desc>
      <defs>
        <marker id="c323b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="280" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="160" y="45">Nesnesi üretilecek mi?</text>

      <rect class="n-info" x="20" y="110" width="280" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="160" y="135">Eşitliği kimlik mi belirliyor?</text>

      <rect class="n-info" x="20" y="200" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="160" y="220">Tek değer, 16 bayttan küçük,</text>
      <text class="t-sm t-b t-on-info" x="160" y="244">değişmez, nadiren kutulanır?</text>

      <rect class="n-tip" x="420" y="20" width="280" height="50" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="560" y="38">static class</text>
      <text class="t-xs t-on-tip" x="560" y="56">durumsuz yardımcılar, az kullanın</text>

      <rect class="n-tip" x="420" y="110" width="280" height="50" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="560" y="128">sealed class</text>
      <text class="t-xs t-on-tip" x="560" y="146">varlıklar: hesap, sipariş, kupon</text>

      <rect class="n-tip" x="420" y="200" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="560" y="220">readonly struct</text>
      <text class="t-xs t-mono t-on-tip" x="560" y="238">readonly record struct</text>
      <text class="t-xs t-on-tip" x="560" y="254">tek bir değer: tarih, sıcaklık</text>

      <rect class="n-tip" x="20" y="290" width="280" height="50" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="160" y="308">record</text>
      <text class="t-xs t-on-tip" x="160" y="326">değer nesneleri ve veri taşıyıcılar</text>

      <path class="l" d="M300 45 H416" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted" x="358" y="35">hayır</text>
      <path class="l" d="M160 70 V106" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted t-start" x="168" y="88">evet</text>

      <path class="l" d="M300 135 H416" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted" x="358" y="125">evet</text>
      <path class="l" d="M160 160 V196" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted t-start" x="168" y="178">hayır</text>

      <path class="l" d="M300 232 H416" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted" x="358" y="222">evet</text>
      <path class="l" d="M160 264 V286" marker-end="url(#c323b-ah)" />
      <text class="t-xs t-muted t-start" x="168" y="276">hayır</text>
    </svg>
  </DiagramFrame>
</template>
