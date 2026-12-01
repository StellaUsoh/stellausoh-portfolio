import { Container } from './Container'
import ThemeToggle from './ThemeToggle'
import CursorToggle from './CursorToggle'
import { Greeting } from './Greeting'

export function Header() {
  return (
    <>
      <header className="pointer-events-none relative z-50 flex flex-none flex-col">
        <div className="top-0 z-10 h-16 pt-6">
          <Container className="w-full">
            <div className="flex justify-between items-center">
              <div className="pointer-events-auto">
                <Greeting />
              </div>
              <div className="pointer-events-auto -mt-6 flex items-start gap-2 self-start">
                <CursorToggle />
                <ThemeToggle />
              </div>
            </div>
          </Container>
        </div>
      </header>
    </>
  )
}
