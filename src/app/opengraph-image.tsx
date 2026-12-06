import { ImageResponse } from 'next/og';

export const alt = 'OZCA Dekorasyon – Gaziosmanpaşa Tadilat ve Dekorasyon';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg,#0f172a,#1e293b)', color: '#fff' }}>
                <div style={{ fontSize: 96, fontWeight: 800, display: 'flex' }}>
                    OZC<span style={{ color: '#f97316' }}>A</span>&nbsp;DEKORASYON
                </div>
                <div style={{ fontSize: 44, marginTop: 24, color: '#fdba74' }}>Gaziosmanpaşa Tadilat & Dekorasyon</div>
                <div style={{ fontSize: 32, marginTop: 32, color: '#cbd5e1' }}>Boya • Tesisat • Elektrik • Parke • Mutfak Dolabı</div>
                <div style={{ fontSize: 40, marginTop: 40, fontWeight: 700 }}>0537 218 4638</div>
            </div>
        ),
        size
    );
}
