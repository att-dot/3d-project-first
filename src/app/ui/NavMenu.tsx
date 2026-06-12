import Link from "next/link";

export default function NavMenu() {
  return (
    <nav className="w-full h-16 bg-[#FFFFFF85] border border-[#5BB8D410] flex justify-between items-center text-[#1A6E8E] text-[18px] font-bold leading-7 p-[0px_48px]">
      <span className="font-Montserrat"><span className="font-extrabold">3</span>D ПЕЧАТЬ</span>
      <div className="flex h-full gap-9 items-center">
        <Link
          href={"/#"}
          className=" text-[#1A6E8E] text-[14px] font-medium leading-5 "
        >О компании</Link>
        <Link
          href={"/#"}
          className="text-[#1A6E8E] text-[14px] font-medium leading-5"
        >Портфолио</Link>
        <Link
          href={"/#"}
          className="text-[#1A6E8E] text-[14px] font-medium leading-5"
        >Заказать</Link>
        <Link
          href={"/#"}
          className="text-[#1A6E8E] text-[14px] font-medium leading-5"
        >Связаться</Link>
      </div>
    </nav>
  );
}
