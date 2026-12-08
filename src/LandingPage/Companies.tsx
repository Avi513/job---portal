import Marquee from "react-fast-marquee";
import { companies } from "../Data/Data.js";
const Companies = () => {
    return <div className="mt-20">
        <div className="text-4xl text-center pd-5 font-semibold text-mine-shaft-100">Trusted By <span className="text-bright-sun-400">1000+ </span>Companies</div>
        <Marquee>
            {
                companies.map((company, index)=><div key={index}>
                    <img src={`/Companies/${company}.png`} alt= {company}/>
                </div>)
            }
        </Marquee>
    </div>
}
export default Companies;