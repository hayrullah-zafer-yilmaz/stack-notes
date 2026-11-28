<template>
  <DiagramFrame caption="Solda saf bir fonksiyon: yalnızca parametrelerini okur ve bir değer döndürür; aynı girdiyle kaç kez çağırırsanız çağırın aynı sonucu verir ve dışarıda hiçbir iz bırakmaz. Sağda yan etkili bir fonksiyon: aynı sonucu döndürse bile her çağrıda dışarıdaki bir değişkeni değiştirir ve konsola yazar. İkinci çağrı dünyayı birinciden farklı bir halde bırakır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opa9-title opa9-desc">
      <title id="opa9-title">Saf fonksiyon ile yan etkili fonksiyon</title>
      <desc id="opa9-desc">Sol yarıda IndirimliFiyat adlı saf fonksiyon var. Üstten fiyat 200 ve yüzde 10 girer, alttan 180 çıkar; başka hiçbir ok yoktur. Sağ yarıda IndirimUygula adlı yan etkili fonksiyon var. Aynı girdiler girer ve 180 çıkar, ama fonksiyondan iki kırmızı ok daha çıkar: biri dış durumdaki toplamIndirim değişkenine, diğeri konsola gider.</desc>
      <defs>
        <marker id="opa9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opa9-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-thin l-dash" d="M360 10 V290" />

      <text class="t-sm t-b" x="185" y="22">Saf fonksiyon</text>
      <text class="t-xs t-mono" x="145" y="52">fiyat: 200</text>
      <text class="t-xs t-mono" x="225" y="52">yuzde: 10</text>
      <path class="l" d="M145 62 V96" marker-end="url(#opa9-ah)" />
      <path class="l" d="M225 62 V96" marker-end="url(#opa9-ah)" />
      <rect class="n-tip" x="90" y="100" width="190" height="60" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="185" y="122">IndirimliFiyat</text>
      <text class="t-xs t-on-tip" x="185" y="144">yalnızca hesaplar</text>
      <path class="l" d="M185 160 V194" marker-end="url(#opa9-ah)" />
      <text class="t-lg t-mono" x="185" y="212">180</text>
      <text class="t-xs t-muted" x="185" y="252">aynı girdi, her zaman aynı çıktı;</text>
      <text class="t-xs t-muted" x="185" y="270">dışarıda hiçbir şey değişmez</text>

      <text class="t-sm t-b" x="535" y="22">Yan etkili fonksiyon</text>
      <text class="t-xs t-mono" x="435" y="52">fiyat: 200</text>
      <text class="t-xs t-mono" x="515" y="52">yuzde: 10</text>
      <path class="l" d="M435 62 V96" marker-end="url(#opa9-ah)" />
      <path class="l" d="M515 62 V96" marker-end="url(#opa9-ah)" />
      <rect class="n-warn" x="380" y="100" width="190" height="60" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="475" y="122">IndirimUygula</text>
      <text class="t-xs t-on-warn" x="475" y="144">hesaplar ve dışarıya dokunur</text>
      <path class="l" d="M475 160 V194" marker-end="url(#opa9-ah)" />
      <text class="t-lg t-mono" x="475" y="212">180</text>

      <path class="l-danger" d="M570 116 H584 V88 H596" marker-end="url(#opa9-ahd)" />
      <path class="l-danger" d="M570 144 H584 V172 H596" marker-end="url(#opa9-ahd)" />

      <rect class="n-danger" x="600" y="66" width="110" height="46" rx="6" />
      <text class="t-xs t-b t-on-danger" x="655" y="82">dış durum</text>
      <text class="t-xs t-mono t-on-danger" x="655" y="99">toplamIndirim</text>

      <rect class="n-danger" x="600" y="150" width="110" height="46" rx="6" />
      <text class="t-xs t-b t-on-danger" x="655" y="166">konsol</text>
      <text class="t-xs t-mono t-on-danger" x="655" y="183">WriteLine</text>

      <text class="t-xs t-muted" x="535" y="252">her çağrı dışarıyı yeniden değiştirir:</text>
      <text class="t-xs t-muted" x="535" y="270">toplamIndirim önce 20, sonra 40 olur</text>
    </svg>
  </DiagramFrame>
</template>
