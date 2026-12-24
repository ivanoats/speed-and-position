import { Dialog } from '@ark-ui/react'
import { css, cx } from '../../../styled-system/css'
import { card, button } from '../../../styled-system/recipes'
import type { SpeedUnit } from '../../hooks/useSpeedCalculation'

export interface SettingsProps {
  isOpen: boolean
  onClose: () => void
  unit: SpeedUnit
  onUnitChange: (unit: SpeedUnit) => void
}

/**
 * Settings component - Modal dialog for app preferences
 * Mobile-friendly with Ark UI Dialog and Verdant styling
 *
 * @param isOpen - Whether the dialog is open
 * @param onClose - Callback when dialog is closed
 * @param unit - Current speed unit preference
 * @param onUnitChange - Callback when unit preference changes
 */
export function Settings({
  isOpen,
  onClose,
  unit,
  onUnitChange,
}: SettingsProps) {
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(details) => !details.open && onClose()}
    >
      <Dialog.Backdrop
        className={css({
          position: 'fixed',
          inset: '0',
          zIndex: 20,
          bg: 'rgba(0, 0, 0, 0.5)',
        })}
      />
      <Dialog.Positioner
        className={css({
          position: 'fixed',
          inset: '0',
          zIndex: 20,
          display: 'flex',
          padding: '4',
          overflowY: 'auto',
        })}
      >
        <Dialog.Content
          className={cx(
            card(),
            css({
              width: '100%',
              maxWidth: '448px',
              margin: 'auto',
              boxShadow: 'sm',
            })
          )}
        >
          <Dialog.Title
            className={css({
              fontSize: 'displaySm',
              lineHeight: 'displaySm',
              fontWeight: '600',
              marginBottom: '2',
            })}
          >
            Settings
          </Dialog.Title>

          <Dialog.Description
            className={css({
              fontSize: 'bodySm',
              lineHeight: 'bodySm',
              color: 'ink.muted',
              marginBottom: '4',
            })}
          >
            Configure your preferences for the Speed & Location app.
          </Dialog.Description>

          <div className={css({ marginBottom: '6' })}>
            <label
              className={css({
                display: 'block',
                fontSize: 'bodySm',
                lineHeight: 'bodySm',
                fontWeight: '600',
                marginBottom: '2',
              })}
            >
              Speed Unit
            </label>
            <div className={css({ display: 'flex', gap: '3' })}>
              <button
                type="button"
                onClick={() => onUnitChange('mph')}
                className={cx(
                  button({
                    variant: unit === 'mph' ? 'primary' : 'secondary',
                  }),
                  css({
                    flex: 1,
                    touchAction: 'manipulation',
                  })
                )}
              >
                MPH
              </button>
              <button
                type="button"
                onClick={() => onUnitChange('kph')}
                className={cx(
                  button({
                    variant: unit === 'kph' ? 'primary' : 'secondary',
                  }),
                  css({
                    flex: 1,
                    touchAction: 'manipulation',
                  })
                )}
              >
                KPH
              </button>
            </div>
          </div>

          <Dialog.CloseTrigger asChild>
            <button
              type="button"
              className={cx(
                button({ variant: 'primary' }),
                css({
                  width: '100%',
                  touchAction: 'manipulation',
                })
              )}
            >
              Close
            </button>
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
