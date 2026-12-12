import { useEffect, useRef, useState } from 'react'

export default function AdSenseUnit({
  adSlot,
  adFormat = 'auto',
  adLayout,
  fullWidthResponsive = false,
  style = { display: 'block' },
  className = '',
}) {
  const [mounted, setMounted] = useState(false)
  const insRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || !insRef.current) return
    if (insRef.current.getAttribute('data-adsbygoogle-status')) return

    try {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
    } catch (e) {
      // AdSense 스크립트 미로드 또는 광고 차단기 환경 무시
    }
  }, [mounted])

  if (!mounted) return null

  return (
    <ins
      ref={insRef}
      className={`adsbygoogle ${className}`.trim()}
      style={style}
      data-ad-client="ca-pub-4150138337602380"
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      {...(adLayout ? { 'data-ad-layout': adLayout } : {})}
      {...(fullWidthResponsive ? { 'data-full-width-responsive': 'true' } : {})}
    />
  )
}

