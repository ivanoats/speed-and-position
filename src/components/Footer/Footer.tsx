import { css } from '../../../styled-system/css'

/**
 * Footer component - Attribution and links
 * Mobile-first design with centered content
 */
export function Footer() {
  return (
    <footer
      className={css({
        bg: 'surface.200',
        padding: '4',
        textAlign: 'center',
        marginTop: 'auto',
        borderTop: '1px solid',
        borderTopColor: 'border',
      })}
    >
      <div
        className={css({
          fontSize: 'bodySm',
          lineHeight: 'bodySm',
          color: 'ink.muted',
        })}
      >
        Made with ♥ by <a href="https://www.ivanstorck.com">Ivan Storck</a>
      </div>
    </footer>
  )
}
