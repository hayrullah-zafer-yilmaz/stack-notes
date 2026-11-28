<template>
  <DiagramFrame caption="Şablonu kodun içine gömmek yerine adı ve sürümü olan ayrı bir dosyada tutmak, onu kodla aynı yoldan geçirir: değişiklik gözden geçirilir, testler çalışır, sonra yayına çıkar. Uygulama her istekte şablonu yükler, değerleri doğrulayıp doldurur ve kayda şablonun adını ve sürümünü yazar. Bir cevap kötü çıktığında hangi sürümün kullanıldığını kayıttan bulursunuz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="peb10-title peb10-desc">
      <title id="peb10-title">Bir prompt şablonunun yaşam döngüsü</title>
      <desc id="peb10-desc">Üst sırada soldan sağa: şablon dosyası, gözden geçirme ve test, yayın. Alt sırada soldan sağa: yükle, doğrula ve doldur, modele gönder, kayıt. Yayından alt sıradaki yükle kutusuna bir ok iner. Kayıt kutusundan şablon dosyasına kesikli bir geri bildirim oku döner: yeni sürüm.</desc>
      <defs>
        <marker id="peb10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="20" width="200" height="74" rx="6" />
      <text class="t-sm t-b t-on-accent" x="120" y="40">Şablon dosyası</text>
      <text class="t-xs t-mono t-on-accent" x="120" y="62">yorum_siniflandirma.txt</text>
      <text class="t-xs t-mono t-on-accent" x="120" y="80">surum: 3</text>

      <rect class="n" x="260" y="20" width="200" height="74" rx="6" />
      <text class="t-sm t-b" x="360" y="40">Gözden geçirme + test</text>
      <text class="t-xs t-muted" x="360" y="62">değişiklik farkı okunur,</text>
      <text class="t-xs t-muted" x="360" y="80">test kümesi çalışır</text>

      <rect class="n" x="500" y="20" width="200" height="74" rx="6" />
      <text class="t-sm t-b" x="600" y="40">Yayın</text>
      <text class="t-xs t-muted" x="600" y="62">kodla birlikte</text>
      <text class="t-xs t-muted" x="600" y="80">aynı sürümde çıkar</text>

      <path class="l" d="M220 57 H256" marker-end="url(#peb10-ah)" />
      <path class="l" d="M460 57 H496" marker-end="url(#peb10-ah)" />
      <path class="l" d="M600 94 V120 H100 V146" marker-end="url(#peb10-ah)" />
      <text class="t-xs t-muted" x="360" y="110">her istekte</text>

      <rect class="n" x="20" y="150" width="160" height="70" rx="6" />
      <text class="t-sm t-b" x="100" y="174">Yükle</text>
      <text class="t-xs t-muted" x="100" y="196">ad + sürüm ile</text>

      <rect class="n-info" x="200" y="150" width="160" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="280" y="174">Doğrula, doldur</text>
      <text class="t-xs t-on-info" x="280" y="196">eksik/fazla değişken?</text>

      <rect class="n" x="380" y="150" width="140" height="70" rx="6" />
      <text class="t-sm t-b" x="450" y="174">Modele gönder</text>
      <text class="t-xs t-muted" x="450" y="196">mesaj listesi</text>

      <rect class="n-tip" x="540" y="150" width="160" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="620" y="174">Kayıt</text>
      <text class="t-xs t-on-tip" x="620" y="196">şablon adı, sürüm, cevap</text>

      <path class="l" d="M180 185 H196" marker-end="url(#peb10-ah)" />
      <path class="l" d="M360 185 H376" marker-end="url(#peb10-ah)" />
      <path class="l" d="M520 185 H536" marker-end="url(#peb10-ah)" />

      <path class="l l-dash" d="M620 220 V254 H10 V57 H16" marker-end="url(#peb10-ah)" />
      <text class="t-xs t-muted" x="360" y="266">kötü cevaplar yeni bir sürüme yol açar</text>
    </svg>
  </DiagramFrame>
</template>
