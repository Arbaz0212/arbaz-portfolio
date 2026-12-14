import { useLenis } from '../components/SmoothScroll'

export function useScrollTo() {
  const lenis = useLenis()

  return (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    if (lenis) {
      lenis.scrollTo(element, { duration: 1.4, offset: -8 })
    } else {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
