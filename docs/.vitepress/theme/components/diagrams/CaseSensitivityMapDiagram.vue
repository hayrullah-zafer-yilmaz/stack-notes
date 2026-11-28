<template>
  <DiagramFrame caption="Bir web uygulamasında harf düzenine duyarlı ve duyarsız katmanlar yan yana yaşar. JavaScript'in kendisi her yerde duyarlıdır; HTML etiketleri, CSS özellik adları, alan adları ve HTTP başlıkları ise duyarsızdır. Dosya sistemleri işletim sistemine göre değişir. Hatalar çoğu zaman bu iki dünyanın sınırında, bir katmandan ötekine geçerken çıkar.">
    <svg viewBox="0 0 720 388" role="img" aria-labelledby="b9-title b9-desc">
      <title id="b9-title">Harf düzenine duyarlı ve duyarsız katmanlar</title>
      <desc id="b9-desc">İki sütun. Sol sütun duyarlı olanlar: tanımlayıcı ve anahtar sözcükler, yerleşik nesne ve metod adları, özellik ve JSON anahtarları, string karşılaştırması, DOM olay adları, CSS sınıf ve id adları, çoğu sunucuda URL yolu, Linux dosya sistemi. Sağ sütun duyarsız olanlar: HTML etiket ve öznitelik adları, CSS özellik adları ve anahtar değerler, alan adları, HTTP başlık adları, macOS ve Windows'un varsayılan dosya sistemleri. Sağ altta, sınırdaki dönüşümlere dair bir not.</desc>

      <rect class="n-danger" x="20" y="16" width="330" height="40" rx="6" />
      <text class="t-b t-on-danger" x="185" y="36">Duyarlı: Ad ≠ ad</text>
      <rect class="n-tip" x="370" y="16" width="330" height="40" rx="6" />
      <text class="t-b t-on-tip" x="535" y="36">Duyarsız: Ad = ad</text>

      <rect class="n" x="20" y="68" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="83">Tanımlayıcı ve anahtar sözcük</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="83">ad ≠ Ad</text>

      <rect class="n" x="20" y="104" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="119">Yerleşik nesne ve metod adları</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="119">Math ≠ math</text>

      <rect class="n" x="20" y="140" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="155">Özellik ve JSON anahtarları</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="155">o.ad ≠ o.Ad</text>

      <rect class="n" x="20" y="176" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="191">String karşılaştırması</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="191">'a' !== 'A'</text>

      <rect class="n" x="20" y="212" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="227">DOM olay adları</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="227">'click' ≠ 'Click'</text>

      <rect class="n" x="20" y="248" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="263">CSS sınıf ve id adları</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="263">.Kart ≠ .kart</text>

      <rect class="n" x="20" y="284" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="32" y="299">URL yolu (çoğu sunucuda)</text>
      <text class="t-xs t-mono t-muted t-end" x="338" y="299">/Ara ≠ /ara</text>

      <rect class="n-warn" x="20" y="320" width="330" height="30" rx="5" />
      <text class="t-sm t-start t-on-warn" x="32" y="335">Linux dosya sistemi (ext4)</text>
      <text class="t-xs t-mono t-on-warn t-end" x="338" y="335">A.js ≠ a.js</text>

      <rect class="n" x="370" y="68" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="382" y="83">HTML etiket ve öznitelik adları</text>
      <text class="t-xs t-mono t-muted t-end" x="688" y="83">DIV = div</text>

      <rect class="n" x="370" y="104" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="382" y="119">CSS özellik adı, anahtar değerler</text>
      <text class="t-xs t-mono t-muted t-end" x="688" y="119">RED = red</text>

      <rect class="n" x="370" y="140" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="382" y="155">Alan adları (domain)</text>
      <text class="t-xs t-mono t-muted t-end" x="688" y="155">A.com = a.com</text>

      <rect class="n" x="370" y="176" width="330" height="30" rx="5" />
      <text class="t-sm t-start" x="382" y="191">HTTP başlık adları</text>
      <text class="t-xs t-mono t-muted t-end" x="688" y="191">ETag = etag</text>

      <rect class="n-warn" x="370" y="212" width="330" height="30" rx="5" />
      <text class="t-sm t-start t-on-warn" x="382" y="227">macOS (APFS) ve Windows (NTFS)</text>
      <text class="t-xs t-mono t-on-warn t-end" x="688" y="227">A.js = a.js</text>

      <rect class="n-ghost" x="370" y="256" width="330" height="94" rx="6" />
      <text class="t-xs t-b t-start" x="382" y="274">Sınırda harf düzeni değişebilir:</text>
      <text class="t-xs t-mono t-start" x="382" y="294">el.tagName → 'DIV'</text>
      <text class="t-xs t-mono t-start" x="382" y="312">data-kullanici-adi → dataset.kullaniciAdi</text>
      <text class="t-xs t-mono t-start" x="382" y="330">Content-Type → headers['content-type']</text>
    </svg>
  </DiagramFrame>
</template>
