<template>
  <DiagramFrame caption="Bu sayfadaki benzetimin mesaj geçmişi. Model bir turda birden fazla araç çağırabilir; her çağrının bir kimliği vardır ve her sonuç bu kimlikle eşleşir. Hatalı bir çağrı da bir sonuçla cevaplanır, hata olarak işaretlenir. Model sonuçları görünce yeni çağrılar yapar ya da son cevabı yazar.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="pee13-title pee13-desc">
      <title id="pee13-title">Araç çağırma döngüsünün mesaj geçmişi</title>
      <desc id="pee13-desc">Yukarıdan aşağı altı satır vardır. Birinci satırda kullanıcı mesajı. İkinci satırda asistan c1 ve c2 kimlikli iki araç çağrısı yapar. Üçüncü satırda c1 için başarılı sonuç, c2 için hata sonucu gelir. Dördüncü satırda asistan c3 ve c4 kimlikli iki çağrı yapar. Beşinci satırda iki sonuç gelir; c4 için önce kullanıcı onayı alınmıştır. Altıncı satırda asistan son cevabı yazar.</desc>

      <rect class="n-strong" x="20" y="16" width="110" height="44" rx="6" />
      <text class="t-sm t-b" x="75" y="38">user</text>
      <rect class="n-plain" x="140" y="16" width="560" height="44" rx="6" />
      <text class="t-xs t-start" x="154" y="38">"TR-1042 nerede? 3 desi Ankara'ya kaça? TR-2077'yi iade etmek istiyorum."</text>

      <rect class="n-accent" x="20" y="76" width="110" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="75" y="98">assistant</text>
      <rect class="n-accent" x="140" y="76" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="277" y="98">c1 siparis_durumu(TR-1042)</text>
      <rect class="n-accent" x="425" y="76" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="562" y="98">c2 kargo_ucreti(desi="üç")</text>

      <rect class="n" x="20" y="136" width="110" height="44" rx="6" />
      <text class="t-sm t-b" x="75" y="158">tool</text>
      <rect class="n-tip" x="140" y="136" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="277" y="158">c1 → durum: dağıtımda</text>
      <rect class="n-danger" x="425" y="136" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="562" y="158">c2 → hata: desi integer olmalı</text>

      <rect class="n-accent" x="20" y="196" width="110" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="75" y="218">assistant</text>
      <rect class="n-accent" x="140" y="196" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="277" y="218">c3 kargo_ucreti(desi=3)</text>
      <rect class="n-accent" x="425" y="196" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="562" y="218">c4 iade_baslat(TR-2077)</text>

      <rect class="n" x="20" y="256" width="110" height="44" rx="6" />
      <text class="t-sm t-b" x="75" y="278">tool</text>
      <rect class="n-tip" x="140" y="256" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="277" y="278">c3 → ucret_tl: 150</text>
      <rect class="n-warn" x="425" y="256" width="275" height="44" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="562" y="270">c4 → iade_no: IA-2077</text>
      <text class="t-xs t-on-warn" x="562" y="288">önce kullanıcı onayı alındı</text>

      <rect class="n-accent" x="20" y="316" width="110" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="75" y="338">assistant</text>
      <rect class="n-plain" x="140" y="316" width="560" height="44" rx="6" />
      <text class="t-xs t-start" x="154" y="338">son cevap: "TR-1042 dağıtımda. Kargo 150 TL. IA-2077 iade kaydı oluşturuldu."</text>
    </svg>
  </DiagramFrame>
</template>
