'use client'

import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useCart } from '@/lib/cart'
import { cn } from '@/lib/format'
import { mainNav, site } from '@/lib/site'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MotionConfig, motion } from 'motion/react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { CartDrawer } from './CartDrawer'
import { Logo } from './Logo'
import { SearchOverlay } from './SearchOverlay'
import { ThemeToggle } from './ThemeToggle'

const subscribeScroll = (cb: () => void) => {
  window.addEventListener('scroll', cb, { passive: true })
  window.addEventListener('resize', cb)
  return () => {
    window.removeEventListener('scroll', cb)
    window.removeEventListener('resize', cb)
  }
}

/**
 * Межа, після якої хедер стає суцільним. Якщо на сторінці є блок з data-header-solid-after
 * (Hero), хедер лишається прозорим, доки наступна секція не дійде до його нижнього краю.
 * Інакше — після 24px скролу.
 */
const solidThreshold = () => {
  const hero = document.querySelector<HTMLElement>('[data-header-solid-after]')
  if (!hero) return 24
  const headerHeight = document.querySelector('header')?.offsetHeight ?? 0
  // Hero може бути sticky, тож рахуємо від верху наступної секції (вона завжди в потоці)
  const next = hero.nextElementSibling
  const end = next
    ? next.getBoundingClientRect().top + window.scrollY
    : hero.getBoundingClientRect().bottom + window.scrollY
  return Math.max(end - headerHeight, 24)
}

const useScrolled = () =>
  useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > solidThreshold(),
    () => false,
  )

const ease = [0.22, 0.61, 0.36, 1] as const

/** Поява при першому завантаженні: вся панель разом виїжджає згори */
const headerEntrance = {
  initial: { y: '-100%', opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.7, ease },
}

export function Header() {
  const pathname = usePathname() ?? '/'
  const scrolled = useScrolled()
  // Меню відкрите лише на маршруті, де його відкрили: перехід на інший маршрут закриває його
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const menuOpen = menuPath === pathname
  const setMenuOpen = (open: boolean) => setMenuPath(open ? pathname : null)
  const [searchOpen, setSearchOpen] = useState(false)
  const cart = useCart()

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Прозорий хедер, доки не прокрутили
  const solid = scrolled || menuOpen

  const isActive = (href: string) =>
    !href.includes('#') && (pathname === href || pathname.startsWith(href + '/'))

  return (
    <MotionConfig reducedMotion='user'>
      <motion.header
        {...headerEntrance}
        // Прозорий хедер над фото лишається світлим по темному в обох темах (див. globals.css)
        data-over-hero={solid ? undefined : ''}
        className='fixed inset-x-0 top-0 z-40 text-bright'>
        {/* Шари фону лише плавно міняють прозорість; під суцільним хедером проступає теплий відблиск */}
        <div
          aria-hidden='true'
          className={cn(
            'pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-night/45 to-transparent transition-opacity duration-500 ease-out',
            solid ? 'opacity-0' : 'opacity-100',
          )}
        />
        <div
          aria-hidden='true'
          className={cn(
            'pointer-events-none absolute inset-0 -z-10 border-b border-line bg-(--page) transition-opacity duration-300 ease-out',
            solid ? 'opacity-100' : 'opacity-0',
          )}>
          <span
            className={cn(
              'absolute inset-x-[15%] -bottom-px h-px bg-linear-to-r from-transparent via-accent/70 to-transparent transition-[scale,opacity] duration-700 ease-out',
              solid ? 'scale-x-100 opacity-100 delay-200' : 'scale-x-0 opacity-0',
            )}
          />
        </div>
        <div
          className={cn(
            'wrap flex h-16 items-center gap-[clamp(16px,3vw,48px)] transition-[height] duration-300',
            solid ? 'lg:h-[70px]' : 'lg:h-21',
          )}>
          <Logo />

          <nav aria-label='Головна навігація' className='hidden lg:block'>
            <ul className='flex gap-[clamp(16px,1.8vw,40px)] text-[15px] whitespace-nowrap'>
              {mainNav.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'relative block py-2.5',
                      'after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100',
                      isActive(item.href) ? 'after:scale-x-100' : 'after:scale-x-0',
                    )}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='ml-auto flex items-center gap-0.5 sm:gap-1.5'>
            <a
              href={site.phoneHref}
              aria-label={`Зателефонувати: ${site.phone}`}
              title={`${site.phone} · ${site.hours}`}
              className={cn(toolClass, 'max-[374px]:hidden')}>
              <Icon name='phone' size={20} />
            </a>
            <IconBtn label='Пошук' onClick={() => setSearchOpen(true)}>
              <Icon name='search' size={20} />
            </IconBtn>
            <ThemeToggle className={cn(toolClass, 'max-sm:hidden')} />
            <IconBtn label={`Кошик, товарів: ${cart.count}`} onClick={cart.open}>
              <Icon name='cart' size={20} />
              {cart.count > 0 && (
                <span className='absolute top-px right-0 min-w-[19px] rounded-full bg-bright px-[5px] text-center text-xs leading-[19px] font-semibold text-on-bright'>
                  {cart.count}
                </span>
              )}
            </IconBtn>
            <div className='ml-2 hidden md:block lg:hidden xl:block'>
              <ButtonLink href='/montazh#order' size='sm'>
                Замовити монтаж
              </ButtonLink>
            </div>
            <IconBtn
              label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              className='lg:hidden'
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls='mobile-menu'>
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            </IconBtn>
          </div>
        </div>
      </motion.header>

      {/* Мобільне меню (поза header: backdrop-filter ламає position: fixed) */}
      <div
        id='mobile-menu'
        className={cn(
          'fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-night transition-[opacity,visibility] duration-300 lg:hidden',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}>
        <div className='wrap flex min-h-full flex-col py-8'>
          <ul className='divide-y divide-line border-b border-line'>
            {mainNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className='flex items-center justify-between py-3.5 text-[26px] font-light text-bright'
                  style={{ transitionDelay: `${i * 30}ms` }}>
                  {item.label}
                  <Icon name='chevronRight' size={20} className='text-muted' />
                </Link>
              </li>
            ))}
          </ul>
          {/* CTA-посилання на тій самій сторінці (#order) не змінюють pathname — закриваємо меню за кліком */}
          <div
            className='mt-8 space-y-3'
            onClick={e => (e.target as HTMLElement).closest('a') && setMenuOpen(false)}>
            <ButtonLink href='/catalog' className='w-full' arrow>
              Перейти до каталогу
            </ButtonLink>
            <ButtonLink href='/montazh#order' variant='outline' className='w-full'>
              Замовити монтаж
            </ButtonLink>
          </div>
          <ThemeToggle
            withLabel
            className='mt-6 inline-flex min-h-11 items-center gap-3 self-start text-[15px] sm:hidden'
          />
          <div className='mt-auto space-y-2 pt-10 text-sm text-muted'>
            <a
              href={site.phoneHref}
              className='block text-lg font-semibold text-bright'>
              {site.phone}
            </a>
            <p>{site.hours}</p>
            <p>{site.email}</p>
          </div>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />
    </MotionConfig>
  )
}

const toolClass =
  'relative grid size-11 shrink-0 place-items-center rounded-control transition-colors hover:bg-bright/10'

function IconBtn({
  children,
  label,
  className,
  ...rest
}: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type='button' aria-label={label} className={cn(toolClass, className)} {...rest}>
      {children}
    </button>
  )
}
