import { ImageResponse } from 'next/og';
import { absoluteUrl, site } from './site';

export const socialImageSize = {
  width: 1200,
  height: 630,
};

export const socialImageAlt = site.ogImageAlt;

const steps = [
  {
    label: 'Candidate',
    stage: 'Search',
    body: 'Describe the role you want in plain language.',
  },
  {
    label: 'CoffeeRMS',
    stage: 'Match',
    body: 'Turn that intent into a structured application flow.',
  },
  {
    label: 'CoffeeRMS',
    stage: 'Screen',
    body: 'Trigger screening and qualification automatically.',
  },
  {
    label: 'Recruiter',
    stage: 'Review',
    body: 'Move faster with structured evidence and next steps.',
  },
] as const;

export function createSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background:
            'radial-gradient(circle at top left, rgba(221,141,91,0.30), transparent 34%), linear-gradient(135deg, #f7efe6 0%, #f0e3d6 48%, #e7d6c4 100%)',
          color: '#271813',
          fontFamily: 'Inter, Arial, sans-serif',
          padding: '48px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '0',
            background:
              'linear-gradient(90deg, rgba(247,239,230,0.96) 0%, rgba(247,239,230,0.92) 48%, rgba(247,239,230,0.70) 70%, rgba(247,239,230,0.18) 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            right: '100px',
            top: '120px',
            width: '260px',
            height: '260px',
            borderRadius: '999px',
            background: 'rgba(176, 102, 58, 0.16)',
            filter: 'blur(36px)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            gap: '32px',
          }}
        >
          <div
            style={{
              width: '58%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '999px',
                    background: '#b0663a',
                  }}
                />
                <div
                  style={{
                    fontSize: '42px',
                    fontWeight: 700,
                    letterSpacing: '-0.05em',
                  }}
                >
                  CoffeeRMS
                </div>
              </div>

              <div
                style={{
                  fontSize: '76px',
                  lineHeight: 0.9,
                  letterSpacing: '-0.07em',
                  fontWeight: 700,
                  maxWidth: '620px',
                }}
              >
                Turn ChatGPT into your hiring channel.
              </div>

              <div
                style={{
                  fontSize: '28px',
                  lineHeight: 1.35,
                  color: '#6f5a50',
                  maxWidth: '620px',
                }}
              >
                CoffeeRMS captures intent inside the conversation itself, turning a simple exchange into discovery, application, screening, and hiring momentum.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '17px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.22em',
                  color: '#8a7367',
                }}
              >
                <span>coffeerms.com</span>
                <span>•</span>
                <span>Conversational hiring system</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '19px',
                  color: '#8a7367',
                }}
              >
                <span>Preview</span>
                <span>{absoluteUrl('/')}</span>
              </div>
            </div>
          </div>

          <div
            style={{
              width: '34%',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              paddingLeft: '28px',
              borderLeft: '1px solid rgba(77, 55, 44, 0.16)',
            }}
          >
            {steps.map((step, index) => (
              <div
                key={`${step.label}-${step.stage}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  paddingBottom: index === steps.length - 1 ? '0' : '14px',
                  borderBottom:
                    index === steps.length - 1 ? 'none' : '1px solid rgba(77, 55, 44, 0.14)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <div
                    style={{
                      fontSize: '14px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.22em',
                      color: '#8a7367',
                    }}
                  >
                    {step.label}
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.22em',
                      color: '#b0663a',
                    }}
                  >
                    {step.stage}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: '26px',
                    lineHeight: 1.05,
                    letterSpacing: '-0.04em',
                    fontWeight: 700,
                  }}
                >
                  {step.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    socialImageSize,
  );
}
