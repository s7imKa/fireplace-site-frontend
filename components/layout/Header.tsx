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
 * (Hero головної), хедер лишається прозорим, доки наступна секція не дійде до його нижнього краю.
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

/** Сторінки з темним Hero під прозорим хедером */
const OVERLAY_ROUTES = ['/', '/montazh']

const ease = [0.22, 0.61, 0.36, 1] as const

/** Поява при першому завантаженні: вся панель разом виїжджає згори */
const headerEntrance = {
  initial: { y: '-100%', opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.7, ease },
}

export function Header() {
  const pathname = usePathname() ?? '/'
  const overlay = OVERLAY_ROUTES.includes(pathname)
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

  // Прозорий хедер лише над Hero, доки не прокрутили
  const transparent = overlay && !scrolled && !menuOpen
  const light = transparent // світлий текст
  // Після скролу темний хедер стискається у плаваючу капсулу (крім відкритого мобільного меню)
  const pill = overlay && scrolled && !menuOpen

  const isActive = (href: string) =>
    !href.includes('#') && (pathname === href || pathname.startsWith(href + '/'))

  return (
    <MotionConfig reducedMotion='user'>
      <motion.header
        {...headerEntrance}
        className={cn(
          'fixed inset-x-0 top-0 z-40',
          // Темний хедер (над Hero та після скролу на / і /montazh): focus-контур Accent Orange, а не Graphite
          overlay && '[--focus-color:var(--color-accent)]',
          !overlay && 'border-b border-border bg-white/90 backdrop-blur-md',
        )}>
        {/*
          Темний хедер: два шари фону, що плавно міняються прозорістю (градієнт не анімується,
          тож пряме перемикання класів давало «спалах»). Після скролу суцільна панель
          перетворюється на плаваючу капсулу, а під нею спалахує тонкий помаранчевий відблиск.
        */}
        {overlay && (
          <>
            <div
              aria-hidden='true'
              className={cn(
                'pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/40 to-transparent transition-opacity duration-200',
                transparent ? 'opacity-100' : 'opacity-0',
              )}
            />
            <div
              aria-hidden='true'
              className={cn(
                'pointer-events-none absolute -z-10 overflow-hidden border border-transparent bg-graphite/90 backdrop-blur-md',
                'transition-[top,bottom,left,right,border-radius,opacity,box-shadow,border-color] duration-300 ease-out motion-reduce:transition-opacity',
                transparent && 'inset-0 rounded-none opacity-0',
                // Капсула стискається всередині рядка хедера, сам контент не зсувається
                pill &&
                  'inset-x-[max(0.5rem,calc((100%_-_1360px)/2_+_1rem))] inset-y-2 rounded-2xl border-white/10 opacity-100 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)]',
                !transparent && !pill && 'inset-0 rounded-none border-b-white/5 opacity-100',
              )}>
              <span
                className={cn(
                  'absolute inset-x-[15%] bottom-0 h-px bg-linear-to-r from-transparent via-accent/80 to-transparent transition-[scale,opacity] duration-500 ease-out',
                  pill ? 'scale-x-100 opacity-100 delay-150' : 'scale-x-0 opacity-0',
                )}
              />
            </div>
          </>
        )}
        <div className='container-x flex h-16 items-center gap-6 lg:h-19'>
          <Logo light={light || overlay} />

          <nav aria-label='Головна навігація' className='ml-6 hidden lg:block xl:ml-10'>
            <ul className='flex items-center gap-7 xl:gap-8'>
              {mainNav.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'relative py-2 font-display text-[13.5px] font-medium transition-colors',
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100',
                      overlay
                        ? 'text-white/85 hover:text-white'
                        : 'text-text-primary/75 hover:text-text-primary',
                      isActive(item.href) &&
                        (overlay
                          ? 'text-white after:scale-x-100'
                          : 'text-text-primary after:scale-x-100'),
                    )}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='ml-auto flex items-center gap-1 sm:gap-2'>
            <a
              href={site.phoneHref}
              className={cn(
                'mr-3 hidden text-right xl:block',
                overlay ? 'text-white' : 'text-text-primary',
              )}>
              <span className='block font-display text-[15px] leading-tight font-semibold'>
                {site.phone}
              </span>
              <span
                className={cn(
                  'block text-xs leading-tight lowercase',
                  overlay ? 'text-white/65' : 'text-text-secondary',
                )}>
                {site.hours}
              </span>
            </a>
            <a
              href={site.phoneHref}
              aria-label={`Зателефонувати: ${site.phone}`}
              className={cn(
                'hidden size-10 place-items-center rounded-md transition-colors lg:grid xl:hidden',
                overlay ? 'text-white hover:bg-white/10' : 'text-text-primary hover:bg-warm-bg',
              )}>
              <Icon name='phone' size={22} />
            </a>
            <IconBtn label='Пошук' dark={!overlay} onClick={() => setSearchOpen(true)}>
              <Icon name='search' size={22} />
            </IconBtn>
            <IconBtn label={`Кошик, товарів: ${cart.count}`} dark={!overlay} onClick={cart.open}>
              <Icon name='cart' size={22} />
              {cart.count > 0 && (
                <span className='absolute top-1 right-0.5 grid min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10.5px] leading-[18px] font-bold text-white'>
                  {cart.count}
                </span>
              )}
            </IconBtn>
            <div className='ml-2 hidden md:block'>
              <ButtonLink href='/montazh#order' size='sm'>
                Замовити монтаж
              </ButtonLink>
            </div>
            <IconBtn
              label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              dark={!overlay}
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
          'fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-graphite transition-[opacity,visibility] duration-300 lg:hidden',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}>
        <div className='container-x flex min-h-full flex-col py-8'>
          <ul className='divide-y divide-white/10 border-y border-white/10'>
            {mainNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className='flex items-center justify-between py-4 font-display text-xl font-semibold text-white'
                  style={{ transitionDelay: `${i * 30}ms` }}>
                  {item.label}
                  <Icon name='chevronRight' size={20} className='text-text-secondary-dark' />
                </Link>
              </li>
            ))}
          </ul>
          {/* CTA-посилання на тій самій сторінці (#order) не змінюють pathname — закриваємо меню за кліком */}
          <div
            className='mt-8 space-y-3'
            onClick={e => (e.target as HTMLElement).closest('a') && setMenuOpen(false)}>
            <ButtonLink href='/catalog' size='lg' className='w-full' arrow>
              Перейти до каталогу
            </ButtonLink>
            <ButtonLink href='/montazh#order' variant='outlineLight' size='lg' className='w-full'>
              Замовити монтаж
            </ButtonLink>
          </div>
          <div className='mt-auto space-y-2 pt-10 text-sm text-text-secondary-dark'>
            <a
              href={site.phoneHref}
              className='block font-display text-lg font-semibold text-white'>
              {site.phone}
            </a>
            <p>{site.hours}</p>
            <p>{site.email}</p>
          </div>
        </div>
      </div>

      {/* Відступ під фіксований хедер для сторінок без Hero */}
      {!overlay && <div aria-hidden='true' className='h-16 lg:h-[76px]' />}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />
    </MotionConfig>
  )
}

function IconBtn({
  children,
  label,
  dark,
  className,
  ...rest
}: { label: string; dark?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type='button'
      aria-label={label}
      className={cn(
        'relative grid size-11 place-items-center rounded-md transition-colors',
        dark ? 'text-text-primary hover:bg-warm-bg' : 'text-white hover:bg-white/10',
        className,
      )}
      {...rest}>
      {children}
    </button>
  )
}
