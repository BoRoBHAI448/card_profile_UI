import Arrow from "./Arrow"
import HeroText from "./HeroText"

const LeftContain = () => {
  return (
    <div className = "h-full flex flex-col justify-between w-1/3 ">
       <HeroText/>
      <Arrow/>
    </div>
  )
}

export { LeftContain }
