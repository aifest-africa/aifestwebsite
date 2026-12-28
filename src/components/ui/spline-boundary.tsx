'use client'

import { useEffect } from 'react'
import { catchError, type ErrorInfo } from 'next/error'

// The 3D scene comes from prod.spline.design, and the Spline component throws
// when it can't be downloaded. Without this, that takes the whole page down.
function StillRobot(_props: object, { error }: ErrorInfo) {
  useEffect(() => {
    console.warn('3D robot unavailable, showing a still image instead:', error)
  }, [error])

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/robot-fallback.webp" alt="" className="h-full w-full object-cover object-bottom" />
  )
}

export const SplineBoundary = catchError(StillRobot)
