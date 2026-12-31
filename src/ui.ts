// Shared Tailwind classes for patterns used across multiple sections.
export const wrap = 'mx-auto w-[86%] max-w-[1200px] max-[1161px]:w-[89%] max-[741px]:max-w-[530px]'
export const section = wrap + ' border-t border-line py-[clamp(72px,7.4vw,110px)] max-[741px]:py-[58px]'
export const label = 'mb-3 flex gap-2.5 items-center uppercase text-brand font-[750] tracking-[.11em]'
export const eyebrow = label + ' text-[11px] pr-8'
export const tag = 'px-2.5 py-1.5 text-[12px] text-[#48546d] bg-[#f1f5fc] dark:text-[#ccdbf5] dark:bg-[#21314c] rounded-[7px] font-[650]'

const action =
  'flex items-center justify-center font-bold tracking-[-.02em] hover:-translate-y-[3px] [&_svg]:size-[19px] [&_svg]:stroke-[2.1] max-[741px]:[&_svg]:size-[17px]'
const button =
  action +
  ' gap-3 min-h-[54px] px-6 text-[15px] rounded-[13px] max-[1001px]:min-h-[49px] max-[1001px]:gap-2 ' +
  'max-[1001px]:px-[17px] max-[1001px]:text-[14px] max-[821px]:px-3.5 max-[821px]:text-[13px] ' +
  'max-[741px]:px-4 max-[741px]:min-h-12 max-[741px]:text-[14px] max-[371px]:gap-1.5 ' +
  'max-[371px]:px-3 max-[371px]:text-[12px]'
const filled = ' text-white hover:bg-[#1347df] hover:shadow-[0_7px_19px_#215cff38]'
export const primary = button + filled + ' bg-action'
export const secondary =
  button +
  ' border-[1.5px] border-[#ccd4e1] dark:border-line bg-surface hover:text-brand hover:shadow-[0_5px_12px_#12326112]'
export const headerAction =
  action +
  filled +
  ' bg-ink dark:bg-action dark:hover:bg-[#1347df] max-[360px]:px-2 max-[360px]:text-[12px] rounded-[11px] min-h-11 gap-2 px-[19px] text-[14px] max-[1001px]:min-h-[42px] ' +
  'max-[1001px]:px-[17px] max-[821px]:text-[13px] max-[821px]:px-3.5 max-[741px]:min-h-[38px] ' +
  'max-[741px]:gap-1.5'

export const gallery =
  'flex flex-col justify-center bg-[linear-gradient(155deg,#edf4ff,#cedeff)] dark:bg-[linear-gradient(155deg,#21385e,#10192d)] ' +
  'p-[clamp(18px,3vw,40px)] min-[901px]:[dialog_&]:sticky min-[901px]:[dialog_&]:top-0 ' +
  'min-[901px]:[dialog_&]:max-h-[88dvh] max-[901px]:[dialog_&]:pt-[58px]'

export const panel =
  'dark:bg-surface dark:hover:border-brand/60 border border-line rounded-[22px] p-[clamp(22px,2.5vw,36px)] shadow-[0_8px_28px_#12265606] ' +
  'transition duration-250 hover:border-[#c5d7fc] hover:shadow-[0_10px_34px_#1226560d]'
export const panelTitle = 'text-[clamp(21px,1.8vw,26px)] my-2 leading-[1.3]'
export const iconBox = 'grid size-12 shrink-0 place-items-center rounded-2xl'
