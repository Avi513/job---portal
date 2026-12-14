import { Carousel } from "@mantine/carousel";
import { jobCategory } from "../Data/Data";
const JobCategory =() => {
    return<div className="mt-20 pb-5">
        <div className="text-4xl text-center font-semibold mb-3 text-mine-shaft-100">Browse<span className= "text-bright-sun-400">Job</span>
        Category</div>
        <div className="text-lg mx-auto text-mine-shaft-300 text-center w-1/2">Explore diverse job opportunities tailored to your skills. Start your carrer journey
         today!</div>
         <Carousel
      withIndicators
      slideSize={{ base: '100%', sm: '50%', md: '33.333333%' }}
      slideGap={{ base: 0, sm: 'md' }}
      emblaOptions={{ loop: true, align: 'start' }}
    >
      {
      jobCategory.map((category, index)=> (
      <Carousel.Slide key={index}>
        <div className="flex flex-col items-center w-full">
            <div className="p-2 bg-bright-sun-300 rounded-full">
                <img className="h-8 w-8" src={category.image} alt={category.name}/>
            </div>
            <div className = "text-mine-shaft-200 text-xl font-semibold">{category.name}</div>
            <div className = "text-small text-center text-mine-shaft-300">{category.desc}</div>
            <div className = "text-lg text-mine-shaft-300">{category.jobs}+ new jobs posted</div>
         </div>
      </Carousel.Slide>))
       
      }
    </Carousel>
          
    </div>
}
export default JobCategory;