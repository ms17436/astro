type CalComEmbedProps = {
  serviceLabel: string;
};

export function CalComEmbed({ serviceLabel }: CalComEmbedProps) {
  const embedUrl = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL;

  if (!embedUrl) {
    return (
      <div className="rounded-3xl border border-dashed border-amber-300/40 bg-amber-300/10 p-6 text-sm text-amber-100">
        Add `NEXT_PUBLIC_CALCOM_EMBED_URL` in your environment to show live appointment slots here.
      </div>
    );
  }

  const src = `${embedUrl}?overlayCalendar=true&theme=dark&service=${encodeURIComponent(serviceLabel)}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <iframe
        title="Live appointment booking"
        src={src}
        className="h-[700px] w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
