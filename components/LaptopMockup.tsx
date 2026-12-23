/* eslint-disable @next/next/no-img-element */

type Props = {
  /** Desktop screenshot, 16:10 (e.g. 1440×900). */
  src?: string;
  alt?: string;
  /** Lazy-load everything except the first card or two. */
  eager?: boolean;
  /** Custom screen content (e.g. a stack of screenshots); replaces src/alt. */
  screen?: React.ReactNode;
  /** Class on the laptop body, for 3D transforms driven from outside. */
  bodyClassName?: string;
};

/**
 * A laptop drawn in CSS around a desktop screenshot, on a soft studio backdrop.
 * Scales with its container, so it works in any grid column.
 */
export default function LaptopMockup({ src, alt, eager = false, screen, bodyClassName }: Props) {
  return (
    <div
      style={{
        position: 'relative',
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        background: '#E4E9E5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '7% 4% 9%',
        boxSizing: 'border-box',
      }}
    >
      {/* soft floor shadow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '12%',
          right: '12%',
          bottom: '9%',
          height: '6%',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(18, 38, 36, 0.28) 0%, rgba(18, 38, 36, 0) 100%)',
          filter: 'blur(6px)',
        }}
      />
      <div className={bodyClassName} style={{ position: 'relative', width: '100%' }}>
        {/* lid + bezel */}
        <div
          style={{
            margin: '0 6%',
            padding: '2.4% 2.4% 2.8%',
            background: 'linear-gradient(180deg, #2A2D31 0%, #16181B 100%)',
            borderRadius: '14px 14px 4px 4px',
            boxShadow: '0 0 0 1px #3A3E43 inset, 0 18px 40px -18px rgba(10, 30, 28, 0.55)',
            position: 'relative',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '1%',
              left: '50%',
              width: 5,
              height: 5,
              marginLeft: -2.5,
              borderRadius: '50%',
              background: '#41464C',
            }}
          />
          <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', borderRadius: 3, background: '#0E1012' }}>
            {screen ?? (
            <img
                src={src}
                alt={alt}
                width={1440}
                height={900}
                loading={eager ? 'eager' : 'lazy'}
                fetchPriority={eager ? 'high' : 'auto'}
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            )}
          </div>
        </div>
        {/* base */}
        <div
          aria-hidden="true"
          style={{
            height: 0,
            paddingBottom: '3.2%',
            background: 'linear-gradient(180deg, #E4E7EA 0%, #C3C8CD 55%, #A9AFB5 100%)',
            borderRadius: '2px 2px 14px 14px / 2px 2px 60% 60%',
            boxShadow: '0 1px 0 #F4F6F7 inset, 0 10px 18px -10px rgba(10, 30, 28, 0.45)',
            position: 'relative',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 0,
              left: '42%',
              right: '42%',
              height: '45%',
              background: '#B4BAC0',
              borderRadius: '0 0 8px 8px',
            }}
          />
        </div>
      </div>
    </div>
  );
}
