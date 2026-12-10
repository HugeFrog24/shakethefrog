import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { appConfig } from '../../config/app'

export async function GET() {
  const frogSvg = await readFile(
    join(process.cwd(), 'public', appConfig.assets.favicon.slice(1)),
  )
  const frogDataUrl = `data:image/svg+xml;base64,${frogSvg.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: appConfig.assets.ogImage.bgColor,
          fontSize: 72,
          fontWeight: 600,
        }}
      >
        <img
          src={frogDataUrl}
          alt={appConfig.name}
          width={300}
          height={300}
          style={{ margin: '0 0 40px' }}
        />
        <div
          style={{
            marginBottom: 30,
            color: appConfig.assets.ogImage.textColor,
          }}
        >
          {appConfig.name}
        </div>
        <div 
          style={{ 
            fontSize: 36,
            fontWeight: 400,
            color: appConfig.assets.ogImage.textColor,
            textAlign: 'center',
            maxWidth: '80%',
            lineHeight: 1.4,
          }}
        >
          {appConfig.description}
        </div>
      </div>
    ),
    {
      width: appConfig.assets.ogImage.width,
      height: appConfig.assets.ogImage.height,
    },
  )
}
