import React from "react";

const tickerItems = [
    "Новости автоматизации и реальные кейсы в Telegram-канале @it_ai2biz",
    "Пиши \"КЕЙС\" в ТГ-бота @it_ai2biz_bot и получи полный разбор самого успешного кейса AI2BIZ",
    "Подпишитесь на Telegram-канал @it_ai2biz",
    "Пиши в ТГ-бота @it_ai2biz_bot \"Автоворонки\" и читай подробнее про их структуру, примеры и пошаговый план внедрения в бизнес.",
    "Напиши в бота \"Чек-лист\" и получи список ошибок менеджеров, которые приводят к потерям лидов, и то, как их сразу же исправить",
    "Пиши в ТГ-бота @it_ai2biz_bot \"ИИ\" и читай подробнее как внедрение нейросетей поможет бизнесу расти и тратить меньше"
];

export function Ticker() {
    return (
        <div className="hidden lg:flex fixed bottom-0 left-0 w-full bg-primary/25 backdrop-blur-[40px] text-white z-[100] border-t border-white/10 h-9 items-center overflow-hidden shadow-[0_-4px_30px_rgba(0,0,0,0.2)]">
            {/* Ticker Content */}
            <div className="flex flex-1 overflow-hidden relative h-full">
                <div className="flex items-center animate-marquee whitespace-nowrap h-full select-none cursor-default group" aria-label="Ticker updates">
                    {/* Render original list */}
                    {tickerItems.map((item, i) => (
                        <React.Fragment key={`orig-${i}`}>
                            <span className="italic font-bold text-[14px] px-4 py-1 tracking-wide">{item}</span>
                            <span className="font-black text-white px-12 text-2xl drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">•</span>
                        </React.Fragment>
                    ))}
                    {/* Render duplicate list for seamless loop */}
                    {tickerItems.map((item, i) => (
                        <React.Fragment key={`dup-${i}`}>
                            <span className="italic font-bold text-[14px] px-4 py-1 tracking-wide">{item}</span>
                            <span className="font-black text-white px-12 text-2xl drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">•</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Pinned Action Button */}
            <a
                href="https://t.me/it_ai2biz_bot"
                target="_blank"
                rel="noreferrer"
                className="flex-shrink-0 bg-white hover:bg-white/90 transition-all h-full w-12 flex items-center justify-center relative z-10 border-l border-white/20 shadow-[-10px_0_20px_rgba(0,0,0,0.1)] group cursor-pointer"
                title="Перейти в бота"
            >
                <img
                    src="/icons/ticker-bot-link.svg"
                    alt="Bot Link"
                    className="w-5 h-5 group-hover:scale-110 transition-transform"
                />
            </a>
        </div>
    );
}
