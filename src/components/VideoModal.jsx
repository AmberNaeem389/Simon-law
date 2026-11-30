import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { External } from './ui.jsx';

/* The firm's Vimeo settings allow most of its videos to play only on its own domain. */
const onFirmDomain = /(^|.)simonlawpc.com$/.test(window.location.hostname);

export default function VideoModal({ video, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
  }, [video]);

  const [id, query] = video ? video.id.split('?') : [];
  const params = `${query ? `${query}&` : ''}autoplay=1&dnt=1`;
  const playable = video && (video.open || onFirmDomain);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={video?.title ?? 'Video'}
      className="m-auto w-[min(1100px,94vw)] bg-transparent p-0 text-bone"
    >
      {video && (
        <div>
          <div className="flex items-end justify-between gap-4 pb-4">
            <p className="font-display text-xl">{video.title}</p>
            <button type="button" onClick={onClose} className="grid size-12 shrink-0 place-items-center border border-bone/40 hover:bg-bone hover:text-ink" aria-label="Close video">
              <X className="size-5" />
            </button>
          </div>
          {playable ? (
          <div className="aspect-video bg-black">
            <iframe
              src={`https://player.vimeo.com/video/${id}?${params}`}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              className="h-full w-full border-0"
            />
          </div>
          ) : (
            <div className="relative isolate grid min-h-80 place-items-center overflow-hidden bg-oxblood-deep p-6 text-center sm:aspect-video">
              <img src={`/img/${video.poster}.webp`} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
              <div className="max-w-md">
                <p className="font-display text-2xl">This film plays on the firm’s own site.</p>
                <p className="mt-3 text-bone/80">Its privacy settings only allow playback on simonlawpc.com.</p>
                <External href={video.watch} className="btn btn-copper mt-7">Watch it there <ArrowRight aria-hidden="true" /></External>
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
