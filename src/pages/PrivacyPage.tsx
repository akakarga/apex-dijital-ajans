import { ArrowUpRightIcon as ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight';
import { Link } from 'react-router-dom';
import { WHATSAPP_DISPLAY } from '../data/brand';

export function PrivacyPage() {
  return (
    <section className="privacy wrap space">
      <h1 className="headline">KVKK ve Gizlilik<span className="period">.</span></h1>
      <div>
        <h2>Siteyi kullanırken</h2>
        <p>Bu sitede reklam izleme çerezleri ve oturum kaydı araçları kullanmıyoruz. Katalog seçimleriniz sayfalar arasında geçiş yaparken tarayıcınızın belleğinde tutulur. Sayfayı yenilediğinizde seçimleriniz silinir.</p>
        <h2>Mesajınızı hazırlarken</h2>
        <p>Bilgi Al ekranında adınız, işletmeniz, şehriniz ve notunuz isteğe bağlıdır. Mesaj tarayıcınızda hazırlanır. Site bu formu APEX sunucusuna kaydetmez.</p>
        <h2>WhatsApp’a geçtiğinizde</h2>
        <p>Gönder düğmesine bastığınızda ekrandaki mesaj, bağlantının parçası olarak WhatsApp’a aktarılır. Sohbet açıldığında mesajı göndermeyi siz onaylarsınız. WhatsApp’ın kendi gizlilik koşulları geçerlidir.</p>
        <h2>APEX ile iletişim</h2>
        <p>Bizimle paylaştığınız bilgileri talebinizi yanıtlamak, teklif hazırlamak ve proje sürecini yürütmek için kullanırız. Bilgilerinizle ilgili sorularınız ve talepleriniz için {WHATSAPP_DISPLAY} numaralı hattan bize ulaşabilirsiniz.</p>
        <Link to="/" className="text-link">Ana sayfaya dön <ArrowUpRight aria-hidden /></Link>
      </div>
    </section>
  );
}
