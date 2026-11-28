<template>
  <DiagramFrame caption="Belirsiz bir talimatta model her boşluğu kendi tahminiyle doldurur ve tahmin istekten isteğe değişebilir. İyi bir talimat bu boşlukları kapatır: ne yapılacağını bir eylemle, sınırı bir sayıyla, okuru açıkça ve cevabın biçimini denetlenebilir bir kuralla söyler. Kurala bir de neden eklemek, modelin kuralı yazılmamış durumlara da doğru taşımasına yardım eder.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peb5-title peb5-desc">
      <title id="peb5-title">Belirsiz bir talimatı ölçülebilir bir talimata çevirmek</title>
      <desc id="peb5-desc">Solda turuncu bir kutuda belirsiz talimat: Metni kısa ve güzel bir şekilde özetle. Altında üç soru: kısa kaç cümle, güzel kime göre, kim okuyacak. Sağa giden okun ucunda yeşil bir kutuda yeniden yazılmış talimatın beş parçası: eylem, sınır, okur, biçim ve neden.</desc>
      <defs>
        <marker id="peb5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="20" y="20" width="250" height="260" rx="6" />
      <text class="t-b t-on-warn" x="145" y="44">Belirsiz talimat</text>
      <rect class="n-plain" x="36" y="64" width="218" height="52" rx="4" />
      <text class="t-xs t-mono" x="145" y="82">Metni kısa ve güzel</text>
      <text class="t-xs t-mono" x="145" y="99">bir şekilde özetle.</text>
      <text class="t-sm t-start t-on-warn" x="40" y="148">? Kısa: kaç cümle?</text>
      <text class="t-sm t-start t-on-warn" x="40" y="174">? Güzel: kime göre?</text>
      <text class="t-sm t-start t-on-warn" x="40" y="200">? Kim okuyacak?</text>
      <text class="t-sm t-start t-on-warn" x="40" y="226">? Hangi biçimde?</text>
      <text class="t-xs t-on-warn" x="145" y="258">model her birini tahmin eder</text>

      <path class="l" d="M270 150 H300" marker-end="url(#peb5-ah)" />

      <rect class="n-tip" x="304" y="20" width="396" height="260" rx="6" />
      <text class="t-b t-on-tip" x="502" y="44">Ölçülebilir talimat</text>

      <text class="t-xs t-b t-start t-on-tip" x="320" y="78">Eylem</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="78">Toplantı notunu özetle.</text>
      <text class="t-xs t-b t-start t-on-tip" x="320" y="114">Sınır</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="114">En fazla 3 cümle yaz.</text>
      <text class="t-xs t-b t-start t-on-tip" x="320" y="150">Okur</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="150">Okur, toplantıya katılmamış</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="166">bir yöneticidir.</text>
      <text class="t-xs t-b t-start t-on-tip" x="320" y="202">Biçim</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="202">"Özet:" ile başla, madde</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="218">işareti kullanma.</text>
      <text class="t-xs t-b t-start t-on-tip" x="320" y="254">Neden</text>
      <text class="t-xs t-mono t-start t-on-tip" x="390" y="254">Özet bir e-postaya eklenecek.</text>
    </svg>
  </DiagramFrame>
</template>
