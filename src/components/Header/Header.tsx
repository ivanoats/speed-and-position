import { css, cx } from '../../../styled-system/css'
import { button } from '../../../styled-system/recipes'

export interface HeaderProps {
  onSettingsClick?: () => void
  hasGpsSignal?: boolean
}

/**
 * Header component - Sticky navigation with app title and settings
 * Mobile-first design with touch-friendly height
 *
 * @param onSettingsClick - Callback when settings button is clicked
 * @param hasGpsSignal - Whether GPS signal is available
 */
export function Header({ onSettingsClick, hasGpsSignal = false }: HeaderProps) {
  return (
    <header
      className={css({
        bg: 'surface.200',
        color: 'ink',
        padding: '4',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        borderBottom: '1px solid',
        borderBottomColor: 'border',
        boxShadow: 'sm',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      })}
    >
      <h1
        className={css({
          fontSize: 'displayMd',
          lineHeight: 'displayMd',
          fontWeight: '700',
          margin: 0,
        })}
      >
        Speed & Location
      </h1>

      <div className={css({ display: 'flex', alignItems: 'center', gap: '3' })}>
        {hasGpsSignal && (
          <div
            className={css({
              fontSize: 'displaySm',
              lineHeight: 'displaySm',
              display: 'flex',
              alignItems: 'center',
            })}
            title="GPS signal detected"
            aria-label="GPS signal detected"
          >
            📡
          </div>
        )}

        {onSettingsClick && (
          <button
            type="button"
            onClick={onSettingsClick}
            className={cx(
              button({ variant: 'secondary' }),
              css({ touchAction: 'manipulation' })
            )}
            aria-label="Open settings"
          >
            ⚙️
          </button>
        )}
      </div>
    </header>
  )
}
