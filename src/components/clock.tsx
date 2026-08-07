"use client";
import {ToggleTheme} from "./toggleTheme";

export function Clock() {
   const currentHour = new Date().getHours(); 
console.log(currentHour);

function curentTime (result: number) {
if (result >= 18 || result <= 6) {
    return "dark";
}
return "light";}
const autoTheme = curentTime(currentHour);
console.log(autoTheme);
return (
    <div className="clock">
      <p>Current Date: {currentHour}</p>
      <ToggleTheme/>
    </div>
  );
}
