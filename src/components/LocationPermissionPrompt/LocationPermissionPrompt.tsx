import { css, cx } from '../../../styled-system/css'
import { stack } from '../../../styled-system/patterns'
import { card, button } from '../../../styled-system/recipes'

interface LocationPermissionPromptProps {
  onRequestPermission: () => void
}

/**
 * Component that explains the app's purpose and requests location permission
 * Addresses user trust issues by providing context before requesting location
 */
export function LocationPermissionPrompt({
  onRequestPermission,
}: LocationPermissionPromptProps) {
  return (
    <div
      className={cx(
        card(),
        css({
          maxWidth: '500px',
          margin: '0 auto',
        })
      )}
    >
      <div className={css({ textAlign: 'center' })}>
        <div
          className={css({
            fontSize: 'displayLg',
            lineHeight: 'displayLg',
            marginBottom: '4',
          })}
          aria-hidden="true"
        >
          📍🚗
        </div>

        <h2
          className={css({
            fontSize: 'displayMd',
            lineHeight: 'displayMd',
            fontWeight: '600',
            marginBottom: '4',
          })}
        >
          Welcome to Speed & Position
        </h2>
      </div>

      <div className={css({ textAlign: 'center' })}>
        <p
          className={css({
            fontSize: 'displaySm',
            lineHeight: 'displaySm',
            marginBottom: '4',
          })}
        >
          This mapping app shows you how fast you're going and where you are in
          real-time.
        </p>

        <p
          className={css({
            color: 'ink.muted',
            marginBottom: '6',
          })}
        >
          To provide this functionality, we need access to your device's
          location. Your location data stays on your device and is not shared
          with anyone.
        </p>
      </div>

      <div className={stack({ gap: '3' })}>
        <button
          onClick={onRequestPermission}
          className={cx(
            button({ variant: 'primary' }),
            css({
              width: '100%',
            })
          )}
        >
          Enable Location Access
        </button>

        <p
          className={css({
            fontSize: 'bodySm',
            lineHeight: 'bodySm',
            color: 'ink.muted',
            textAlign: 'center',
          })}
        >
          You'll be prompted by your browser to allow location access
        </p>
      </div>
    </div>
  )
}
