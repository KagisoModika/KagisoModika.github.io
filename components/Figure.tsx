import { asset, type Img } from '@/lib/content';

export default function Figure({ img, priority }: { img: Img; priority?: boolean }) {
  return (
    <figure className={`fig fig-${img.layout || 'full'}`}>
      <img src={asset(img.src)} alt={img.alt} width={img.w} height={img.h} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{img.caption}</figcaption>
    </figure>
  );
}
