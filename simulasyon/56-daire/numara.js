// Müşteri numarasını WhatsApp biçimine çevirir (yalnız rakam, ülke koduyla). Hiçbir yere kaydedilmez.
// Türkiye cep: 05xx…, 5xx…, 905xx…, +90 5xx…; yabancı: + ile ülke kodu.
export function numaraCevir(girdi) {
  const ham = String(girdi ?? '').trim();
  if (!ham) return { hata: 'Müşterinin telefon numarasını yaz.' };
  if (/[^\d\s+().\-]/.test(ham)) return { hata: 'Numarada yalnız rakam, boşluk, tire ve + olabilir.' };
  let d = ham.replace(/[\s().\-]/g, '');
  const arti = d.startsWith('+') || d.startsWith('00');
  d = d.replace(/^\+|^00/, '');
  if (d.includes('+')) return { hata: '+ işareti yalnız başta olabilir.' };
  if (!arti) {
    if (/^0\d{10}$/.test(d)) d = '90' + d.slice(1);
    else if (/^\d{10}$/.test(d)) d = '90' + d;
    else if (!/^90\d{10}$/.test(d)) return { hata: 'Numara eksik ya da fazla. Örnek: 0532 123 45 67' };
  }
  if (d.startsWith('90')) {
    if (d.length !== 12) return { hata: 'Türkiye numarası 10 haneli olmalı (5xx xxx xx xx).' };
    if (d[2] !== '5') return { hata: 'Bu bir cep numarası değil gibi. Cep numarası 5 ile başlar.' };
  } else if (d.length < 8 || d.length > 15) return { hata: 'Yabancı numara ülke koduyla 8–15 hane olmalı.' };
  return { numara: d, gorunen: d.startsWith('90') ? `+90 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}` : `+${d}` };
}

export const TUR_ADRESI = 'https://atakanduymaz-beep.github.io/56-daire-tur/';
export const MESAJ = `Merhaba, Dursun Can Blokları projemizin sanal turunu sizinle paylaşmak isterim. Daireleri ve siteyi bu bağlantıdan gezebilirsiniz: ${TUR_ADRESI}`;
export const whatsappAdresi = (numara, mesaj = MESAJ) => `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;
