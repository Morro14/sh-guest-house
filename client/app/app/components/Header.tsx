import LangSelect from "./LangSelect";
import BurgerMenu from "./BurgerMenu";
import { useRef } from "react";

export default function Header() {
  const dialogRef = useRef<null | HTMLDialogElement>(null);
  return (
    <header
      className={`flex items-center justify-end w-full text-text-main h-13 pr-4`}
    >
      <div className="flex items-center text-sm font-sans gap-4 lg:w-1/3 w-1/2 justify-end">
        <div className="flex justify-center">
          <LangSelect></LangSelect>
        </div>
        <div className="lg:hidden block ">
          <BurgerMenu dialogRef={dialogRef}></BurgerMenu>
        </div>
      </div>
    </header>
  );
}
