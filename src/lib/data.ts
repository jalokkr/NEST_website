export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  imageId: string;
  summary: string;
  content: string[]; // Array of paragraphs
}

export const newsData: NewsArticle[] = [
  {
    slug: 'ai-breakthrough-in-healthcare-transforms-diagnostics-in-north-east',
    title: 'AI Breakthrough in Healthcare Transforms Diagnostics in North East',
    date: '2024-05-10',
    category: 'AI & Semiconductor',
    imageId: 'news-ai-healthcare',
    summary: 'A startup incubated at NESTech Hub has developed a revolutionary AI-powered diagnostic tool that is set to improve healthcare outcomes across the region.',
    content: [
      'A groundbreaking development in medical technology has emerged from the North Eastern Science and Technology Cluster, as local startup "HealthAI" unveils its new artificial intelligence platform. This platform, named "DeepDiagnose," promises to significantly enhance the speed and accuracy of medical diagnostics for a range of diseases prevalent in the region.',
      'Developed over two years with support from NESTech Hub\'s AI & Semiconductor division, DeepDiagnose utilizes advanced machine learning algorithms to analyze medical images such as X-rays and MRIs with remarkable precision. Early trials have shown a 40% improvement in diagnostic accuracy compared to traditional methods.',
      'Dr. Anjali Sharma, CEO of HealthAI, stated, "Our mission is to make advanced healthcare accessible to everyone in the North East. With DeepDiagnose, we can empower rural clinics with diagnostic capabilities that were previously only available in major urban hospitals. This is a game-changer for public health." The startup is now in talks with state governments to deploy the technology in district hospitals.'
    ],
  },
  {
    slug: 'eco-friendly-bamboo-alternatives-to-single-use-plastics-gain-traction',
    title: 'Eco-Friendly Bamboo Alternatives to Single-Use Plastics Gain Traction',
    date: '2024-04-22',
    category: 'Bamboo Development',
    imageId: 'news-bamboo-eco',
    summary: 'Leveraging the region\'s rich bamboo resources, a local enterprise is creating sustainable alternatives to plastic cutlery and packaging, drawing national attention.',
    content: [
      'In a significant push towards sustainability, "BambooCraft," a NESTech-supported enterprise, has successfully launched a line of biodegradable products made entirely from bamboo. These products, ranging from cutlery and straws to food packaging, are designed to combat the environmental menace of single-use plastics.',
      'The initiative not only addresses a critical environmental issue but also creates valuable economic opportunities for local communities. By sourcing bamboo from local farmers and employing artisans from the region, BambooCraft is building a circular economy that benefits both people and the planet.',
      'Company founder, Mr. Rakesh Verma, commented, "The North East is a treasure trove of bamboo. Our goal is to transform this natural resource into high-value, eco-friendly products. The support from NESTech Hub in terms of skill development and market access has been invaluable." The products are now available in several major retail chains across India.'
    ],
  },
  {
    slug: 'grassroots-innovator-develops-low-cost-solar-water-purifier',
    title: 'Grassroots Innovator Develops Low-Cost Solar Water Purifier',
    date: '2024-03-15',
    category: 'Grassroots Innovation',
    imageId: 'news-grassroots-solar',
    summary: 'A local innovator from a remote village has designed an affordable and efficient solar-powered water purification system, with potential for widespread impact.',
    content: [
      'Sunita Devi, a grassroots innovator from a small village in Manipur, has developed a revolutionary low-cost water purifier that runs entirely on solar power. Her invention, which uses a combination of UV filtration and natural materials, has the potential to provide clean drinking water to thousands of households without access to electricity.',
      'Recognizing the brilliance of her innovation, NESTech Hub\'s Grassroots Technology Innovation program provided Sunita with technical mentorship and funding to refine her prototype. The device is now ready for mass production, with each unit costing less than ₹1000.',
      '"I saw the children in my village suffering from water-borne diseases and knew I had to do something," said Sunita. "This purifier is simple, effective, and uses the power of the sun, which we have in abundance. I am grateful to NESTech Hub for believing in my idea and helping me bring it to life."'
    ],
  },
  {
    slug: 'new-facility-for-biodegradable-plastic-research-opens-at-nestech',
    title: 'New Facility for Biodegradable Plastic Research Opens at NESTech',
    date: '2024-02-28',
    category: 'Waste Management',
    imageId: 'news-waste-management',
    summary: 'NESTech Hub has inaugurated a state-of-the-art research facility dedicated to developing novel biodegradable plastics and advanced solid waste management solutions.',
    content: [
      'In a major boost to environmental research, the North Eastern Science and Technology Cluster today inaugurated its new Center for Sustainable Materials. This state-of-the-art facility will be at the forefront of research into biodegradable plastics and innovative solid waste management techniques.',
      'The center will bring together scientists, engineers, and entrepreneurs to collaborate on solutions that can tackle the growing problem of plastic pollution. Key research areas include developing bioplastics from agricultural waste and creating AI-driven systems for optimizing waste collection and recycling.',
      'Speaking at the inauguration, the Director of NESTech Hub said, "This center represents our commitment to finding scientific solutions for the most pressing environmental challenges. We aim to make the North East a leader in the circular economy, and this facility is a crucial step in that direction."'
    ],
  },
  {
    slug: 'nestech-announces-partnership-to-build-semiconductor-talent',
    title: 'NESTech Announces Partnership to Build Semiconductor Talent',
    date: '2024-01-20',
    category: 'AI & Semiconductor',
    imageId: 'news-semiconductor-fab',
    summary: 'To support India\'s growing semiconductor ambitions, NESTech Hub has partnered with leading universities to launch a specialized training program for chip design and fabrication.',
    content: [
      'The North Eastern Science and Technology Cluster (NESTech Hub) has signed a Memorandum of Understanding (MoU) with several top engineering universities to create a skilled workforce for the semiconductor industry. This partnership will establish a specialized curriculum and hands-on training program in microchip design, fabrication, and testing.',
      'The program aims to train over 500 engineers in the next three years, positioning the North East as a key contributor to India\'s semiconductor mission. Students will have access to advanced labs and simulation tools, along with internships at leading tech companies.',
      '"A skilled talent pool is the bedrock of a thriving semiconductor ecosystem," said the head of NESTech\'s AI & Semiconductor division. "This partnership will ensure that our youth are equipped with the right skills to participate in this high-tech industry, driving innovation and creating high-value jobs within the region."'
    ],
  },
];
