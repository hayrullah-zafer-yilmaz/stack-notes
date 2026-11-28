<template>
  <DiagramFrame caption="Üç katmanlı karma mimari (Gat, 1998). Denetleyici algılayıcıyı eyleyiciye hızlı döngülerle bağlar ve durum tutmaz. Sıralayıcı geçmişi hatırlar ve hangi davranışın ne zaman çalışacağını seçer. Planlayıcı geleceği tahmin eden uzun hesapları yapar. Aşağı doğru alt hedefler, yukarı doğru durum ve hata bilgisi akar.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="yzh2-title yzh2-desc">
      <title id="yzh2-title">Üç katmanlı karma ajan mimarisi</title>
      <desc id="yzh2-desc">Üst üste üç kutu vardır: en üstte planlayıcı, ortada sıralayıcı, altta denetleyici. Katmanlar arasında aşağı doğru alt hedef, yukarı doğru durum ve hata okları bulunur. En altta ortam kutusu, denetleyiciye algı gönderir ve ondan eylem alır. Sağdaki etiketler katmanların yavaştan hızlıya sıralandığını gösterir.</desc>
      <defs>
        <marker id="yzh2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="140" y="20" width="440" height="64" rx="6" />
      <text class="t-b t-on-info" x="360" y="42">Planlayıcı (deliberator)</text>
      <text class="t-xs t-on-info" x="360" y="64">uzun süren hesap: planlama, arama · geleceği tahmin eder</text>

      <rect class="n-accent" x="140" y="120" width="440" height="64" rx="6" />
      <text class="t-b t-on-accent" x="360" y="142">Sıralayıcı (sequencer)</text>
      <text class="t-xs t-on-accent" x="360" y="164">hangi davranış ne zaman çalışacak, onu seçer · geçmişi hatırlar</text>

      <rect class="n-tip" x="140" y="220" width="440" height="64" rx="6" />
      <text class="t-b t-on-tip" x="360" y="242">Denetleyici (controller)</text>
      <text class="t-xs t-on-tip" x="360" y="264">algılayıcıdan eyleyiciye hızlı geri besleme döngüleri · durumsuz</text>

      <rect class="n-strong" x="140" y="336" width="440" height="44" rx="6" />
      <text class="t-b" x="360" y="358">Ortam</text>

      <path class="l" d="M300 84 V116" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-end" x="292" y="102">alt hedefler</text>
      <path class="l" d="M420 116 V88" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-start" x="428" y="102">durum, hata</text>

      <path class="l" d="M300 184 V216" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-end" x="292" y="202">davranış seç, ayarla</text>
      <path class="l" d="M420 216 V188" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-start" x="428" y="202">tamamlandı, takıldı</text>

      <path class="l" d="M420 284 V332" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-start" x="428" y="310">eylem</text>
      <path class="l" d="M300 336 V288" marker-end="url(#yzh2-ah)" />
      <text class="t-xs t-muted t-end" x="292" y="310">algı</text>

      <text class="t-xs t-muted t-start" x="598" y="52">yavaş, soyut</text>
      <text class="t-xs t-muted t-start" x="598" y="152">orta</text>
      <text class="t-xs t-muted t-start" x="598" y="252">hızlı, somut</text>
    </svg>
  </DiagramFrame>
</template>
