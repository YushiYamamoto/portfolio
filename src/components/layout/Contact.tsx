import ContactBtn from "../ui/navigation/menu/elements/ContactBtn";

export default function Contact() {
    return (
        <section
            id="Contact"
            className="flex flex-col items-center py-12 bg-slate-800"
        >
            {/* セパレーター */}
            <div className="w-full relative h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 mb-8">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-1 bg-cyan-400 blur-sm opacity-50" />
            </div>

            <p className="desktop:text-[40px] mobile:text-[24px] font-bold my-4 text-center text-white">
                お気軽にご連絡ください
            </p>
            <ContactBtn title={"Contact Us"} />
        </section>
    );
}
