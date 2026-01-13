import ContactBtn from "../ui/navigation/menu/elements/ContactBtn";
import Service from "../ui/content/Service";
import ScrollReveal from "../animation/ScrollReveal";

export default function Services() {
  return (<div id="Services" className="flex h-fit text-white flex-col items-center bg-slate-800">

    {/* Separator */}
    <div className="w-full relative h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 my-8">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-1 bg-cyan-400 blur-sm opacity-50" />
    </div>

    <p className="text-4xl mb-8 mt-8  text-white font-bold">サービス</p>
    <div className="flex desktop:flex-row mobile:flex-col flex-wrap mobile:items-center pb-8 justify-center text-center h-full">
      <ScrollReveal delay={0.1}>
        <Service hl="モダンWebアプリケーション開発" desc="React/Next.jsを用いた高速でインタラクティブなSPA構築。直感的なUI/UXと優れたパフォーマンスを実現する、成果に繋がるWebサイトを提供します。" img="/icons/SPA_Icon.svg" />
      </ScrollReveal>
      <ScrollReveal delay={0.3}>
        <Service hl="システム連携・API開発" desc="ヘッドレスCMSや外部サービス（決済、SNS等）とのシームレスなデータ連携。業務効率化やサービスの自動化を実現する堅牢な統合開発を行います。" img="/icons/API_Icon.svg" />
      </ScrollReveal>
      <ScrollReveal delay={0.5}>
        <Service hl="SEO・パフォーマンス最適化" desc="検索エンジン可読性の向上とCore Web Vitals対策による表示速度の高速化。ユーザー体験を損なわず、オーガニック検索からの流入最大化を支援します。" img="/icons/SEO_Icon.svg" />
      </ScrollReveal>
    </div>
    <p className="desktop:text-[40px] mobile:text-[24px] font-bold my-4 text-center">お気軽にご連絡ください</p>
    <ContactBtn title={"Contact Us"} />
  </div>);
}