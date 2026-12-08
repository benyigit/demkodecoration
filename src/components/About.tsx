import Link from 'next/link';
import { ShieldCheck, Clock, FileCheck2, Sparkles, ArrowRight } from 'lucide-react';
import { NEIGHBORHOODS } from '@/lib/site';
import styles from './About.module.css';

const principles = [
    {
        icon: <FileCheck2 size={22} />,
        title: 'Şeffaf, Yazılı Fiyat',
        desc: 'Keşifte tüm kalemler net konuşulur; iş ortasında sürpriz ek maliyet çıkarılmaz.',
    },
    {
        icon: <Clock size={22} />,
        title: 'Söz Verilen Takvim',
        desc: 'Özellikle yeni evlenen ve taşınma tarihi belli çiftler için programa sadık çalışırız.',
    },
    {
        icon: <ShieldCheck size={22} />,
        title: 'Tek Ekip Sorumluluğu',
        desc: 'Elektrikçiyi boyacıya, tesisatçıyı fayansçıya bekletmeden tüm süreci tek elden yönetiriz.',
    },
    {
        icon: <Sparkles size={22} />,
        title: 'Koruma ve Temizlik',
        desc: 'Eşyalar, kapılar ve zeminler özenle korunur; iş bitiminde ev temiz teslim edilir.',
    },
];

export default function About() {
    return (
        <section className="section section-warm" id="hakkimizda">
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <div className="eyebrow">Neden OZC (OZCA) Dekorasyon?</div>
                        <h2 className="section-title">Gaziosmanpaşa&apos;nın Yerel Tadilat ve Dekorasyon Ekibi</h2>
                        <p className={styles.lead}>
                            <strong>Harun Özcan</strong> yönetimindeki <strong>OZC Dekorasyon (OZCA / Özcan Dekorasyon)</strong>, Gaziosmanpaşa merkezli çalışan yerel bir
                            tadilat, tesisat, dekorasyon ve nalbur ekibidir. Küçük bir musluk veya priz arızasından komple
                            daire yenilemeye kadar her işte ulaşılabilir, dürüst ve temiz işçilik sunuyoruz.
                        </p>
                        <p className={styles.lead}>
                            Gaziosmanpaşa başta olmak üzere Bayrampaşa, Eyüpsultan, Sultangazi, Sarıyer, Şişli, Fatih, Beşiktaş, Taksim/Beyoğlu, Bakırköy, Başakşehir, Beylikdüzü, Esenler, Esenyurt, Güngören, Zeytinburnu, Arnavutköy ve Silivri dahil İstanbul Avrupa Yakası&apos;nda ücretsiz keşif yapıyoruz.
                        </p>

                        <div className={styles.chips}>
                            {NEIGHBORHOODS.slice(0, 10).map((n) => (
                                <span key={n.slug} className={styles.chip}>{n.name}</span>
                            ))}
                        </div>

                        <div className={styles.linksRow}>
                            <Link href="/hizmet-bolgeleri" className="btn-outline">
                                <span>Tüm Hizmet Bölgeleri</span>
                                <ArrowRight size={15} />
                            </Link>
                            <Link href="/rehber" className="btn-outline">
                                <span>Tadilat &amp; Fiyat Rehberi</span>
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>

                    <div className={styles.principles}>
                        {principles.map((p) => (
                            <div key={p.title} className={styles.card}>
                                <div className={styles.icon}>{p.icon}</div>
                                <h3 className={styles.cardTitle}>{p.title}</h3>
                                <p className={styles.cardDesc}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
