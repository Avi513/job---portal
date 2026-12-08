import { TextInput, Avatar } from "@mantine/core";
import { IconSearch } from '@tabler/icons-react';

const DreamJob =() => {
    return (
        <div className ="flex items-center px-16 gap-8">
            <div className="flex flex-col w-[48%] shrink-0 gap-2">
                <div className="text-mine-shaft-100 text-6xl leading-tight font-extrabold font-sans [&>span]:text-bright-sun-400">
                    Find Your <span>Dream</span> 
                    <br />
                    <span>Job</span> With Us
                </div>
                <div className="text-lg text-mine-shaft-200">
                    Good life Begins with a Good Company. Start explore thousands of jobs in one palce.
                </div>
                 <div className="flex gap-3 mt-5">
                    <TextInput className="bg-mine-shaft-800 rounded-lg p-2 px-3 text-mine-shaft-100 w-[15rem] [&_input]:!text-mine-shaft-100" variant="unstyled" label="Job title" placeholder="Software Engineer"/>
                    <TextInput className="bg-mine-shaft-800 rounded-lg p-2 px-3 text-mine-shaft-100 w-[15rem] [&_input]:!text-mine-shaft-100" variant="unstyled" label="Job type" placeholder="Full time"/>
                    <div className="flex items-center justify-center h-full w-20 bg-bright-sun-400 text-mine-shaft-100 rounded-lg p-2 hover:bg-brigth-sun-500 cursor-pointer">
                        <IconSearch className="h-[85%] w-[85%]"/>
                    </div>
                </div>
            </div>
            <div className="w-[55%] min-w-0 flex items-center justify-center">
                <div className= "w-full max-w-[52rem] relative">
                    <img src="image.png" alt="boy" className="w-full h-auto"/>
                    <div className="absolute -right-10 w-fit top-[50%] z-10 border-bright-sun-400 border rounded-lg p-2 backdrop-blur-md">
                        <div className="text-center mb-1 text-sm text-mine-shaft-100">10k+ got job</div>
                        <Avatar.Group>
                          <Avatar src="avatar.png" />
                          <Avatar src="avatar1.png" />
                          <Avatar src="avatar2.png" />
                          <Avatar>+10k</Avatar>
                        </Avatar.Group>
                    </div>
                    <div className="absolute left-[35%] w-fit top-[28%] z-10 border-bright-sun-400 border rounded-lg p-2 backdrop-blur-md gap-3 flex flex-col">
                        <div className="flex gap-2 items-center">
                            <div className ="w-12 h-12 p-1 bg-mine-shaft-900 rounded-lg">
                                <img src="google.webp" alt=""/>
                            </div>
                            <div className="text-sm text-mine-shaft-100">
                                <div>Software Engineer</div>
                                <div className="text-mine-shaft-200 text-xs">Delhi</div>
                            </div>
                        </div>
                        <div className="flex gap-2 justify-around text-mine-shaft-200 text-xs">
                                <span>1 Day ago</span>
                                <span>120 Applicants</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default DreamJob;