import HomeAbout from "@/components/modules/about/HoemAbout";
import MySkills from "@/components/modules/skills/MySkills";

import HomeSlider from "@/components/modules/slider/HomeSlider";

export default function HomePage() {
  return (
    <div>
      <HomeSlider />
      <div>
        <HomeAbout />
      </div>
      <div>
        <MySkills />
      </div>
    </div>
  );
}
