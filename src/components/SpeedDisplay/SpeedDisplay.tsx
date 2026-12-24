import { css, cx } from '../../../styled-system/css'
import { card, button } from '../../../styled-system/recipes'

export type SpeedUnit = 'mph' | 'kph'

export interface SpeedDisplayProps {
  speed: number
  unit?: SpeedUnit
  onToggleUnit?: () => void
}

/**
 * SpeedDisplay component - Large, prominent speed readout
 * Mobile-first design with responsive typography and unit toggle
 */
export function SpeedDisplay({
  speed,
  unit = 'mph',
  onToggleUnit,
}: SpeedDisplayProps) {
  return (
    <div className={cx(card(), css({ marginBottom: '4' }))}>
      <div className={css({ textAlign: 'center' })}>
        <div
          className={css({
            fontSize: { base: '3rem', md: '3.75rem' },
            lineHeight: '1',
            fontWeight: '700',
            color: 'accent',
            marginBottom: '2',
          })}
        >
          {speed.toFixed(1)}{' '}
          <span
            className={css({
              fontSize: 'displayLg',
              lineHeight: 'displayLg',
              color: 'ink.muted',
            })}
          >
            {unit}
          </span>
        </div>
        {onToggleUnit && (
          <button
            onClick={onToggleUnit}
            className={button({ variant: 'secondary' })}
          >
            Switch to {unit === 'mph' ? 'KPH' : 'MPH'}
          </button>
        )}
      </div>
    </div>
  )
}
