import { ServiceData } from "../../../types/types.d";

export default function Service(serviceData: ServiceData) {
    return <div className="flex text-center items-center h-full max-w-[420px] flex-col m-4 p-8 rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 shadow-xl transition-all duration-300 hover:scale-105 hover:bg-slate-800/80 hover:shadow-cyan-500/20 cursor-default">
        <img className="w-2/3 h-auto" src={serviceData.img} alt="transition" />
        <p className="text-xl font-bold">{serviceData.hl}</p>
        <p className="mt-3 text-lg">{serviceData.desc}</p>
    </div>
}