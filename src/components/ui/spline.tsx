'use client'

import { Suspense, lazy } from 'react'
import type { Application } from '@splinetool/runtime'
import { SplineBoundary } from './spline-boundary'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  onLoad?: (spline: Application) => void
}

export function SplineScene({ scene, className, onLoad }: SplineSceneProps) {
  return (
    <SplineBoundary>
      <Suspense 
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-[#00D9FF] border-t-transparent rounded-full animate-spin"></div>
          </div>
        }
      >
        <Spline
          scene={scene}
          className={className}
          onLoad={onLoad}
          // Served from public/spline: the default (unpkg.com) is blocked by our
          // Content-Security-Policy. Must match the @splinetool/runtime version.
          wasmPath="/spline"
        />
      </Suspense>
    </SplineBoundary>
  )
}


