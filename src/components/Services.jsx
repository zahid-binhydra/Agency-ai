import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"

const Services = () => {

const servicesData = [
    {
        title : 'Advertising',
        description : 'We create compelling ad campaigns that capture attention and drive results across various platforms.',
        icon : assets.ads_icon
    },
    {
        title : 'Content marketing',
        description : 'We craft engaging content that resonates with your audience and drives meaningful interactions.',
        icon : assets.marketing_icon
    },
    {
        title : 'content writing',
        description : 'we help you create a marketing strategy that aligns with your business goals and target audience.',
        icon : assets.content_icon
    },
    {
        title : 'Social Media ',
        description :'we help you build a strong social media presence that connects with your audience and grows your brand.',
        icon : assets.social_icon
    },
]

  return (
    <motion.div
    initial='hidden'
    whileInView='visible'
    viewport={{once: true}}
    transition={{staggerChildren: 0.2}}
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
      
<img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

<Title title='How can we help?' description='From strategy to execution, we craft digital solutions that move your business forward.'/>

<div className='flex flex-col md:grid grid-cols-2'>
    {servicesData.map((service, index) =>(
        <ServiceCard key={index} service={service} index={index}/>
    ))}
</div>

    </motion.div>
  )
}

export default Services
