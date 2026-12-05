import { adsterraUnits, parseAdsterraSnippet, type AdsterraFormat } from '@/lib/adsterra'

interface AdsterraSlotProps {
  format: AdsterraFormat
  className?: string
}

/**
 * Clears the shared Adsterra configuration global.
 *
 * The classic banner loader reads a global `atOptions` object that the inline script right
 * before it assigns. The global is shared by every unit on the page, so the loaders run as
 * blocking scripts in snippet order: an inline configuration is immediately followed by
 * its own loader, which therefore always reads its own configuration and never the one of
 * a later unit.
 *
 * The clear script runs right after that loader. It leaves the global empty once the
 * document has been parsed, so the native banner loader, which is deferred and therefore
 * runs after parsing, cannot pick up the configuration of a classic unit and render the
 * wrong format.
 */
const CLEAR_SHARED_CONFIG = 'window.atOptions = undefined;'

/**
 * Renders an advertising placement.
 *
 * A placement resolves to one or more ad units. When a placement holds two units they are
 * treated as a desktop and a mobile variant and only one of them is shown, based on the
 * viewport width.
 *
 * The unit snippet comes from config/adsterra.json. Script tags are split out of the
 * snippet, because scripts inserted through innerHTML never execute, and the remaining
 * markup is rendered in place so the ad container already exists in the exported HTML.
 *
 * A classic banner loader reads the global `atOptions` that its own inline script
 * assigned, so it cannot be deferred, otherwise it would read the configuration of a
 * different unit. A native banner loader has no configuration of its own and is deferred,
 * so the container it renders into is already parsed when it runs.
 */
export function AdsterraSlot({ format, className = '' }: AdsterraSlotProps) {
  const units = adsterraUnits(format)
  if (!units.length) return null

  return (
    <>
      {units.map((unit, index) => {
        const { markup, scripts, size, hasInlineConfig } = parseAdsterraSnippet(unit.snippet)
        const variantClass = units.length > 1 ? ` adsterra-slot--variant-${index}` : ''

        const renderedScripts = scripts

        return (
          <aside
            key={unit.key}
            className={`adsterra-slot adsterra-slot--${unit.key}${variantClass}${className ? ` ${className}` : ''}`}
            aria-label={unit.label}
          >
            <span className="adsterra-slot__label">{unit.label}</span>
            <div
              className="adsterra-slot__body"
              style={
                size
                  ? { minHeight: size.height, maxWidth: size.width, marginInline: 'auto' }
                  : undefined
              }
            >
              <div
                className="adsterra-slot__markup"
                dangerouslySetInnerHTML={{ __html: markup }}
              />
              {renderedScripts.map((script, scriptIndex) =>
                script.kind === 'inline' ? (
                  <script
                    key={`inline-${scriptIndex}`}
                    dangerouslySetInnerHTML={{ __html: script.content || '' }}
                  />
                ) : (
                  <script
                    key={`external-${script.src}`}
                    src={script.src}
                    {...script.attributes}
                    defer={!hasInlineConfig}
                  />
                ),
              )}
              {hasInlineConfig && (
                <script dangerouslySetInnerHTML={{ __html: CLEAR_SHARED_CONFIG }} />
              )}
            </div>
          </aside>
        )
      })}
    </>
  )
}
