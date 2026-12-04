import { IconFileCv , IconAlignRightJustified , IconSettings} from '@tabler/icons-react';
import { Avatar , Indicator} from '@mantine/core';
import NavLinks from './NavLinks';
const Header =() => {
    return <div className = "w-full bg-mine-shaft-950 px-6 text-white h-20 flex justify-between items-center">
        <div className ="flex gap-2 ">
            <IconFileCv className="h-10 w-10" stroke={1.50}/>
            <div className ="text-3xl items-center text-bright-sun-400 font-semibold">
                JobSearch
            </div>
        </div>
        {NavLinks()}
        <div className ="flex gap-3 ">
            
            <div className ="flex items-center gap-2">
                <div>Avi Kaushik</div>
            <Avatar src="public/avatar-8.png" alt="it's me" />
            </div>
            <div className= "bg-mine-shaft-900 p-2 rounded-full">
            <IconSettings stroke={1.5}/>
            </div>
            <div className= "bg-mine-shaft-900 p-2 rounded-full">
                 <Indicator color="brightSun.4" offset={6} size={8} processing>
            <IconAlignRightJustified stroke={1.5}/>
            </Indicator>
            </div>
            </div> 
        </div>
} 
export default Header;