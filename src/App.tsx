import { css, cx } from '../styled-system/css'
import { container } from '../styled-system/patterns'
import { card } from '../styled-system/recipes'
import { useState, memo } from 'react'
import { useGeolocation } from './hooks/useGeolocation'
import {
  useSpeedCalculation,
  type SpeedUnit,
} from './hooks/useSpeedCalculation'
import { useServiceWorker } from './hooks/useServiceWorker'
import { Header } from './components/Header'
import { SpeedDisplay } from './components/SpeedDisplay'
import { LocationInfo } from './components/LocationInfo'
import { Map } from './components/Map'
import { Footer } from './components/Footer'
import { Settings } from './components/Settings'
import { LocationPermissionPrompt } from './components/LocationPermissionPrompt'

// Memoized components to prevent unnecessary re-renders
const MemoizedSpeedDisplay = memo(SpeedDisplay)
const MemoizedLocationInfo = memo(LocationInfo)
const MemoizedMap = memo(Map)
const MemoizedFooter = memo(Footer)
const MemoizedSettings = memo(Settings)
const MemoizedLocationPermissionPrompt = memo(LocationPermissionPrompt)

/**
 * Main App Component for Speed and Position
 * Mobile-first redesign using component architecture
 * Phase 4: Enhanced with PWA support, touch gestures, and performance optimizations
 * Updated to request location permission with context (Lighthouse best practice)
 */
function App() {
  const [locationPermissionGranted, setLocationPermissionGranted] =
    useState(false)
  const { position, loading, error } = useGeolocation(locationPermissionGranted)
  const [unit, setUnit] = useState<SpeedUnit>('mph')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const speed = useSpeedCalculation(position?.speed ?? null, unit)

  // Register service worker for PWA support
  useServiceWorker()

  const handleRequestPermission = () => {
    setLocationPermissionGranted(true)
  }

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'mph' ? 'kph' : 'mph'))
  }

  const handleUnitChange = (newUnit: SpeedUnit) => {
    setUnit(newUnit)
  }

  return (
    <div
      className={css({
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bg: 'surface.100',
      })}
    >
      <Header
        onSettingsClick={() => setIsSettingsOpen(true)}
        hasGpsSignal={!!position && !loading}
      />

      <main className={css({ flex: 1, paddingBlock: '4' })}>
        <div className={container()}>
          {!locationPermissionGranted ? (
            <MemoizedLocationPermissionPrompt
              onRequestPermission={handleRequestPermission}
            />
          ) : (
            <>
              {error && (
                <div
                  className={css({
                    bg: 'surface.200',
                    border: '2px solid',
                    borderColor: 'critical',
                    color: 'critical',
                    padding: '4',
                    borderRadius: 'md',
                    marginBottom: '4',
                  })}
                  role="alert"
                >
                  Error: {error}
                </div>
              )}

              {loading && !position && (
                <div className={cx(card(), css({ marginBottom: '4' }))}>
                  <div
                    className={css({ textAlign: 'center' })}
                    role="status"
                    aria-label="Requesting location access"
                    aria-live="polite"
                  >
                    <div
                      className={css({
                        fontSize: 'displaySm',
                        lineHeight: 'displaySm',
                        marginBottom: '2',
                      })}
                    >
                      <span aria-hidden="true">📍</span> Requesting location
                      access...
                    </div>
                    <div
                      className={css({
                        fontSize: 'bodySm',
                        lineHeight: 'bodySm',
                        color: 'ink.muted',
                      })}
                    >
                      Please allow location access in your browser to see your
                      position
                    </div>
                  </div>
                </div>
              )}

              {position ? (
                <>
                  <MemoizedSpeedDisplay
                    speed={speed}
                    unit={unit}
                    onToggleUnit={toggleUnit}
                  />
                  <MemoizedLocationInfo position={position} />
                  <MemoizedMap position={position} />
                </>
              ) : (
                <>
                  <div className={cx(card(), css({ marginBottom: '4' }))}>
                    <div className={css({ textAlign: 'center' })}>
                      <div
                        className={css({
                          fontSize: { base: '3rem', md: '3.75rem' },
                          lineHeight: '1',
                          fontWeight: '700',
                          color: 'ink.muted',
                          marginBottom: '2',
                        })}
                      >
                        --{' '}
                        <span
                          className={css({
                            fontSize: 'displayLg',
                            lineHeight: 'displayLg',
                          })}
                        >
                          {unit}
                        </span>
                      </div>
                      <div
                        className={css({
                          fontSize: 'bodySm',
                          lineHeight: 'bodySm',
                          color: 'ink.muted',
                        })}
                      >
                        Waiting for GPS signal...
                      </div>
                    </div>
                  </div>
                  <MemoizedMap position={null} />
                </>
              )}
            </>
          )}
        </div>
      </main>

      <MemoizedFooter />

      <MemoizedSettings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        unit={unit}
        onUnitChange={handleUnitChange}
      />
    </div>
  )
}

export default App
