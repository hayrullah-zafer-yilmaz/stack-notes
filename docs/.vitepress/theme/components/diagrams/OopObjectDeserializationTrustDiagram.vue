<template>
  <DiagramFrame caption="Güvenilmeyen veriyi okurken asıl soru, hangi türün kurulacağına kimin karar verdiğidir. Solda JSON ve System.Text.Json: Türü kod belirler, veri yalnızca değer taşır; $type ancak sizin listelediğiniz türleri seçebilir. Sağda pickle, BinaryFormatter ve Java'nın ObjectInputStream'i: Akış, kurulacak sınıfın ya da çağrılacak fonksiyonun adını kendisi taşır ve okuma sırasında o kod çalışır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c409c-title c409c-desc">
      <title id="c409c-title">Türü kod mu seçiyor, veri mi?</title>
      <desc id="c409c-desc">İki sütun. Solda yeşil sütun: JSON metni, Deserialize Siparis çağrısı ve Siparis nesnesi alt alta okla bağlı; altında türü kodun seçtiğini söyleyen not. Sağda kırmızı sütun: içinde sınıf ya da fonksiyon adı geçen bayt akışı, pickle.loads ve benzerleri ve akışın seçtiği kodun çalışması alt alta okla bağlı; altında zararsız sınıfların zincirlenmesini anlatan not.</desc>
      <defs>
        <marker id="c409c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c409c-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-tip" x="185" y="22">Veri yalnızca değer taşır</text>
      <rect class="n" x="40" y="40" width="290" height="40" rx="6" />
      <text class="t-xs t-mono" x="185" y="60">{"No":7,"Tutar":250}</text>
      <rect class="n" x="40" y="106" width="290" height="40" rx="6" />
      <text class="t-xs t-mono" x="185" y="126">Deserialize&lt;Siparis&gt;(json)</text>
      <rect class="n-tip" x="40" y="172" width="290" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="185" y="192">Siparis nesnesi</text>
      <path class="l" d="M185 80 V102" marker-end="url(#c409c-ah)" />
      <path class="l" d="M185 146 V168" marker-end="url(#c409c-ah)" />
      <text class="t-xs t-muted" x="185" y="236">türü kod seçer; $type yalnızca</text>
      <text class="t-xs t-muted" x="185" y="254">sizin listelediğiniz türleri kurabilir</text>

      <path class="l l-thin l-dash" d="M360 16 V284" />

      <text class="t-sm t-b t-danger" x="535" y="22">Veri türü ve kodu seçer</text>
      <rect class="n" x="390" y="40" width="290" height="40" rx="6" />
      <text class="t-xs t-mono" x="535" y="60">...builtins...print...</text>
      <rect class="n" x="390" y="106" width="290" height="40" rx="6" />
      <text class="t-xs" x="535" y="120">pickle.loads, BinaryFormatter,</text>
      <text class="t-xs" x="535" y="136">ObjectInputStream.readObject</text>
      <rect class="n-danger" x="390" y="172" width="290" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="535" y="192">Akışın seçtiği kod çalışır</text>
      <path class="l-danger" d="M535 80 V102" marker-end="url(#c409c-ah-danger)" />
      <path class="l-danger" d="M535 146 V168" marker-end="url(#c409c-ah-danger)" />
      <text class="t-xs t-muted" x="535" y="236">saldırgan, programdaki zararsız</text>
      <text class="t-xs t-muted" x="535" y="254">sınıfları bir zincire dizer (gadget)</text>
    </svg>
  </DiagramFrame>
</template>
