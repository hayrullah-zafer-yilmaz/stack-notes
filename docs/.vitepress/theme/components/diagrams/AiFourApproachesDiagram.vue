<template>
  <DiagramFrame caption="Russell ve Norvig'in dört yaklaşımı. Satırlar neye baktığımızı (düşünce süreci mi, dışarıdan görülen davranış mı), sütunlar başarıyı neyle ölçtüğümüzü (insana benzerlik mi, ideal bir doğruluk ölçütü mü) gösterir. Vurgulu hücre, ders kitabının benimsediği rasyonel ajan yaklaşımıdır.">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="yza1-title yza1-desc">
      <title id="yza1-title">Yapay zekayı tanımlamanın dört yolu</title>
      <desc id="yza1-desc">İki satırlı, iki sütunlu bir tablo. Satırlar düşünme ve davranma, sütunlar insan gibi ve rasyonel. Hücreler: insan gibi düşünmek (bilişsel modelleme), rasyonel düşünmek (düşünce yasaları, mantık), insan gibi davranmak (Turing testi), rasyonel davranmak (rasyonel ajan). Rasyonel davranmak hücresi vurgulanmıştır.</desc>

      <rect class="n-strong" x="170" y="20" width="260" height="40" rx="6" />
      <text class="t-b" x="300" y="40">İnsana benzerlik</text>
      <rect class="n-strong" x="445" y="20" width="260" height="40" rx="6" />
      <text class="t-b" x="575" y="40">Rasyonellik (ideal ölçüt)</text>

      <rect class="n-strong" x="15" y="72" width="145" height="130" rx="6" />
      <text class="t-b" x="87" y="128">Düşünme</text>
      <text class="t-sm t-muted" x="87" y="148">iç süreç</text>
      <rect class="n-strong" x="15" y="214" width="145" height="130" rx="6" />
      <text class="t-b" x="87" y="270">Davranma</text>
      <text class="t-sm t-muted" x="87" y="290">dışarıdan görülen</text>

      <rect class="n" x="170" y="72" width="260" height="130" rx="6" />
      <text class="t-b" x="300" y="100">İnsan gibi düşünmek</text>
      <text class="t-sm" x="300" y="126">Bilişsel modelleme</text>
      <text class="t-sm t-muted" x="300" y="148">Zihin nasıl çalışıyor?</text>
      <text class="t-xs t-muted" x="300" y="176">Örnek: Newell ve Simon'ın GPS'i</text>

      <rect class="n" x="445" y="72" width="260" height="130" rx="6" />
      <text class="t-b" x="575" y="100">Rasyonel düşünmek</text>
      <text class="t-sm" x="575" y="126">Düşünce yasaları</text>
      <text class="t-sm t-muted" x="575" y="148">Doğru çıkarım: mantık</text>
      <text class="t-xs t-muted" x="575" y="176">Örnek: Aristoteles'in kıyasları</text>

      <rect class="n" x="170" y="214" width="260" height="130" rx="6" />
      <text class="t-b" x="300" y="242">İnsan gibi davranmak</text>
      <text class="t-sm" x="300" y="268">Turing testi yaklaşımı</text>
      <text class="t-sm t-muted" x="300" y="290">İnsandan ayırt edilemez</text>
      <text class="t-xs t-muted" x="300" y="318">Örnek: sohbet programları</text>

      <rect class="n-accent" x="445" y="214" width="260" height="130" rx="6" />
      <text class="t-b t-on-accent" x="575" y="242">Rasyonel davranmak</text>
      <text class="t-sm t-on-accent" x="575" y="268">Rasyonel ajan yaklaşımı</text>
      <text class="t-sm t-on-accent" x="575" y="290">En iyi sonucu getiren eylem</text>
      <text class="t-xs t-on-accent" x="575" y="318">AIMA'nın benimsediği yaklaşım</text>

      <text class="t-xs t-muted" x="360" y="370">Satırlar: neye bakılır? · Sütunlar: başarı neyle ölçülür?</text>
    </svg>
  </DiagramFrame>
</template>
