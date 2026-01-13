import ImageGallery from './ImageGallery';
import ScrollReveal from '../../animation/ScrollReveal';

export default function Summary() {
    return (
        <ScrollReveal width="100%">
            <p className="text-4xl mb-8 font-bold mobile:text-center">山本勇志（やまもとゆうし）</p>
            <div className="mb-10">
                <ImageGallery />
            </div>
            <article className="desktop:text-xl mobile:text-md leading-relaxed" itemScope itemType="https://schema.org/author">
                <p className="mb-6">
                    <b>株式会社プロドウガ</b> 🎬 代表取締役CEO兼現役エンジニアとして、フロントエンド開発やWEBサイト制作を中心に、高品質なデジタルサービスを提供しています。私たちは、最新技術🛠️と柔軟な対応力を武器に、クライアントのビジネス成長📈を支えるパートナーであり続けることを目指しています。
                </p>
                <p className="mb-6">
                    特に現在は<b>AI技術</b>🤖をフル活用しており、<b>n8n</b>や<b>GAS</b>（Google Apps Script）などを駆使することで、だいたいのアイデアや業務自動化はスピーディーに実現できる体制を整えています。🚀
                </p>
                <p className="mb-6">
                    WEBサイト制作においては、動きのあるインタラクティブな体験🎨を追求しており、特に<b>
                        <a className="hover:text-cyan-400 transition-colors duration-300" href="https://qiita.com/search?sort=&q=user%3AYushiYamamoto+three.js" target="_blank" rel="noopener noreferrer">
                            three.js
                        </a></b>
                    や
                    <b><a className="hover:text-cyan-400 transition-colors duration-300" href="https://qiita.com/search?sort=&q=user%3AYushiYamamoto+GSAP" target="_blank" rel="noopener noreferrer">
                        GSAP
                    </a></b>
                    を活用したダイナミックな表現に注力しています。✨ これらの技術については、
                    <b><a className="hover:text-cyan-400 transition-colors duration-300" href="https://qiita.com/YushiYamamoto" target="_blank" rel="noopener noreferrer">
                        Qiita
                    </a></b>
                    や
                    <b><a className="hover:text-cyan-400 transition-colors duration-300" href="https://codepen.io/yamamotoyushi" target="_blank" rel="noopener noreferrer">
                        CodePen
                    </a></b>
                    にも多数の投稿がありますので、ぜひご覧ください。🔗
                </p>
                <p className="mb-6">
                    また、動画制作📹とWEB制作💻という一見異なる分野にも深い関連性があると考えています。どちらも「感動」💖や「心を動かす」🎭力を持つクリエイティブな表現手段であり、その力を最大限に引き出すことで、多くの人々の心に響くプロフェッショナルな成果物を生み出したいと考えています。
                </p>
                <p className="mb-6">
                    これからも技術と創造性🚀を融合させ、多くの人々に感動を届けることを目標に邁進してまいります。どうぞよろしくお願いいたします。🙌
                </p>
            </article>
        </ScrollReveal>);
}