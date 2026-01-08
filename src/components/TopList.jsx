import React from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

const BookCover = ({ title, author, color }) => (
    <div className="flex-shrink-0 w-40 flex flex-col gap-3 group cursor-pointer">
        <div className={`w-full aspect-[3/4] ${color} shadow-sm rounded-sm group-hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden border border-black/5`}>
            {/* Simple styling to mimic book covers from reference */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            <div className="p-4 h-full flex flex-col justify-end">
                <h4 className="font-gloria text-white text-lg leading-tight line-clamp-3">{title}</h4>
                <p className="font-caveat text-white/80 text-sm mt-1">{author}</p>
            </div>
            {/* Spine effect */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/20" />
        </div>
    </div>
);

const TopList = () => {
    const books = [
        { id: 1, title: "Until The Dreams Come", author: "Danielle Gutierrez", color: "bg-stone-300" },
        { id: 2, title: "Theia Mania", author: "Dallas Athern", color: "bg-red-900" },
        { id: 3, title: "The Well", author: "Eleanor Johnson", color: "bg-emerald-900" },
        { id: 4, title: "My First Poetry Book", author: "Gaby Clinton", color: "bg-amber-100 !text-charcoal" }, // special text color
        { id: 5, title: "Poetry Just for You", author: "Unknown", color: "bg-zinc-100" },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-8 py-12 mt-12 bg-white/50 backdrop-blur-sm">
            <div className="flex items-end gap-2 mb-8">
                <h3 className="font-patrick text-sm font-bold tracking-widest uppercase text-charcoal/40">TOP LIST THIS</h3>
                <div className="flex items-center gap-1 text-charcoal/80 font-patrick cursor-pointer hover:text-charcoal">
                    <span className="text-xl">Week</span>
                    <ChevronDown size={20} />
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex gap-8 overflow-x-auto pb-8 no-scrollbar mask-gradient-right">
                    {books.map(book => (
                        <BookCover key={book.id} {...book} />
                    ))}
                </div>

                <button className="flex-shrink-0 w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center text-charcoal/40 hover:bg-charcoal hover:text-white transition-all ml-4">
                    <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );
};

export default TopList;
