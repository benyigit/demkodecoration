import { ImageResponse } from 'next/og';

export const alt = 'OZC Dekorasyon (OZCA) – Gaziosmanpaşa Tadilat, Dekorasyon ve Nalbur';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '68px 80px',
                    background: '#1B1A18',
                    color: '#FAF8F5',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 48, height: 3, background: '#B59A6E' }} />
                    <div style={{ fontSize: 22, letterSpacing: 6, color: '#B59A6E', fontWeight: 700 }}>
                        GAZİOSMANPAŞA · İSTANBUL
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: 2, lineHeight: 1 }}>
                        OZC DEKORASYON
                    </div>
                    <div style={{ fontSize: 34, marginTop: 22, color: '#D6C4A3', fontWeight: 500 }}>
                        Tadilat · Tesisat · Boya · Parke · Mutfak · Nalbur
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #35322D', paddingTop: 28 }}>
                    <div style={{ fontSize: 32, color: '#FAF8F5', fontWeight: 700 }}>0537 218 4638</div>
                    <div style={{ fontSize: 24, color: '#B59A6E' }}>Ücretsiz Keşif · Anahtar Teslim</div>
                </div>
            </div>
        ),
        size
    );
}
