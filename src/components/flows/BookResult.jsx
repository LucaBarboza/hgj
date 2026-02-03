import { useState, useRef, forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { X, Check } from 'lucide-react';
import { useStory } from '../../context/StoryContext';

const PageCover = forwardRef((props, ref) => {
    return (
        <div className="page page-cover w-full h-full bg-slate-900 border-r-4 border-slate-800 shadow-2xl overflow-hidden cursor-pointer" ref={ref} data-density="hard">
            <div className="relative w-full h-full">
                <img src={props.coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

                <div className="relative z-10 h-full flex flex-col justify-between p-10 text-center border-2 border-yellow-500/20 m-6 rounded-xl">
                    <div className="pt-12">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-yellow-100 drop-shadow-lg tracking-wider uppercase leading-tight">
                            {props.title}
                        </h1>
                    </div>
                    <div className="pb-12">
                        <p className="text-white/80 font-serif italic text-xl">Uma história Imaginaria</p>
                    </div>
                </div>
            </div>
        </div>
    );
});

const PageContent = forwardRef((props, ref) => {
    return (
        <div className="page-content w-full h-full bg-[#fdfbf7] p-8 md:p-12 text-slate-900 overflow-hidden border-r border-[#e3dccb] shadow-[inset_-10px_0_20px_rgba(0,0,0,0.05)]" ref={ref}>
            <div className="h-full border-2 border-transparent relative">
                {props.children}
                <div className="absolute bottom-4 left-0 right-0 text-center text-slate-400 font-serif text-sm">
                    {props.number}
                </div>
            </div>
        </div>
    );
});

const PageImage = forwardRef((props, ref) => {
    return (
        <div className="page-image w-full h-full bg-slate-100 relative overflow-hidden shadow-[inset_-10px_0_20px_rgba(0,0,0,0.1)]" ref={ref}>
            {props.image ? (
                <img
                    src={props.image}
                    alt="Chapter Illustration"
                    className="w-full h-full object-cover"
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 font-serif italic text-xl">Sem Ilustração</div>
            )}
        </div>
    );
});


export default function BookResult({ onClose }) {
    const { generationState, saveStory } = useStory();
    const { result } = generationState;
    // Removed unused states for now, simplified for the flipbook
    // const [isSaving, setIsSaving] = useState(false); 

    if (!result) return null;

    // Reconstruct pages for easy access
    const pages = result.parts.map((p, i) => ({
        text: p[0],
        img: result.chapters && result.chapters[i] ? result.chapters[i].image_url : null,
        chapter: i + 1
    }));

    // Calculate dimensions based on viewport height (approx 85vh)
    // Assuming a standard ratio, let's say H=85vh, W=?
    // Fixed pixel size is often safer for the library, using responsive container
    // Let's use a base size that scales well.
    const bookHeight = 750;
    const bookWidth = 500;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8 min-h-screen overflow-hidden">
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50 cursor-pointer"
            >
                <X size={24} />
            </button>

            {/* Container restricted to 85vh height */}
            <div className="relative flex items-center justify-center h-[85vh] w-full">
                <HTMLFlipBook
                    width={bookWidth}
                    height={bookHeight}
                    size="stretch"
                    minWidth={300}
                    maxWidth={600}
                    minHeight={450}
                    maxHeight={900}
                    maxShadowOpacity={0.5}
                    showCover={true}
                    mobileScrollSupport={true}
                    className="demo-book"
                >
                    {/* COVER */}
                    <PageCover title={result.title} coverImage={result.cover_image} />

                    {/* RENDER FLAT LIST OF PAGES */}
                    {pages.flatMap((page, i) => [
                        <PageImage key={`img-${i}`} image={page.img} number={`Ilustração ${i + 1}`} />,
                        <PageContent key={`txt-${i}`} number={i + 1}>
                            <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
                                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
                                    <span className="text-4xl text-purple-700 font-serif block">
                                        {page.text ? page.text.charAt(0) : ''}
                                    </span>
                                    Capítulo {i + 1}
                                </h3>
                                <p className="font-serif text-lg leading-relaxed text-slate-800 text-justify">
                                    {page.text ? page.text.substring(1) : ''}
                                </p>
                            </div>
                        </PageContent>
                    ])}

                    {/* BACK COVER */}
                    <div className="page page-cover w-full h-full bg-slate-900 border-l-4 border-slate-800 shadow-2xl flex items-center justify-center" data-density="hard">
                        <div className="text-center">
                            <h2 className="text-2xl font-serif text-yellow-100 mb-4">Fim</h2>
                            <div className="text-white/50 text-sm">Gerado por Imaginaria</div>
                        </div>
                    </div>

                </HTMLFlipBook>
            </div>

            <div className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none">
                <div className="flex items-center gap-2 px-6 py-2 rounded-full font-medium text-sm backdrop-blur-md border bg-green-500/20 border-green-400 text-green-300 pointer-events-auto">
                    <Check size={16} /> Salvo Automaticamente
                </div>
            </div>
        </div>
    );
}
