import img1 from '../assets/img1.png'
import badgeImg from '../assets/badge.svg'
import circularText from '../assets/circulartext.png'

export const MainPage = () => {
  return (
    <main className="min-h-screen bg-[#111111] px-4 py-6 sm:px-6 lg:px-10">
      <section className="mx-auto w-full max-w-[1200px]">
        <p className="mb-4 text-sm text-gray-400">Headers</p>

        <div className="bg-[#f5f5f3]">
          <header className="flex items-center justify-between border border-[#1d5bc8]">
            <div className="flex min-w-0 flex-1 items-center">
              <div className="flex h-12 w-12 items-center justify-center border-r border-[#1d5bc8] text-[#1d5bc8]">
                <img src={badgeImg} alt="Badge" className="h-6 w-6" />
              </div>

              <nav className="hidden items-center gap-8 px-5 text-[12px] font-medium text-[#1d5bc8] md:flex">
                <a href="#">Home</a>
                <a href="#">Shop</a>
                <a href="#">Product</a>
                <a href="#">Pages</a>
              </nav>
            </div>

            <button className="flex h-12 w-12 items-center justify-center border-l border-[#1d5bc8] text-[#1d5bc8]">
              <div className="flex flex-col gap-1">
                <span className="block h-[2px] w-4 bg-[#1d5bc8]" />
                <span className="block h-[2px] w-4 bg-[#1d5bc8]" />
              </div>
            </button>
          </header>

          <div className="flex flex-col gap-8 px-6 py-8 md:px-8 lg:px-10 items-center lg:gap-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <h1 className="max-w-[700px] text-[52px] font-bold leading-[0.95] tracking-[-0.04em] text-[#1354bf] sm:text-[72px] md:text-[92px] lg:text-[110px]">
                  Say Knits.
                </h1>

                <p className="mt-4 max-w-[620px] text-base font-semibold leading-snug text-[#1354bf] sm:text-lg">
                  All good things starts with a homepage. Get inspired without
                  breaking your wallet with premium templates.
                </p>
              </div>

              <div className="flex justify-start lg:justify-center">
                <img src={circularText} alt="Circular Text" className="" />
              </div>
            </div>

            <div className="flex">
              <img src={img1} alt="Image" className="" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
