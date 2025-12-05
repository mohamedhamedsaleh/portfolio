// src/data/projects.js

export const getProjects = (language) => [
  {
    id: 1,
    title: language === 'ar' ? 'المشروع الأول' : 'Project One',
    description: language === 'ar' 
      ? 'وصف تفصيلي للمشروع الأول'
      : 'A detailed description of the first project goes here',
    tech: ['React', 'TypeScript', 'Tailwind'],
    videoId: 'xxxxxxxxxxx',  // 🔴 غيره بـ YouTube Video ID
    screenshot: '/screenshots/project1.png'
  },
  {
    id: 2,
    title: language === 'ar' ? 'المشروع الثاني' : 'Project Two',
    description: language === 'ar' 
      ? 'وصف المشروع الثاني'
      : 'Description for the second project',
    tech: ['React', 'Vite'],
    videoId: 'xxxxxxxxxxx',  // 🔴 غيره بـ YouTube Video ID
    screenshot: '/screenshots/project2.png'
  },
  {
    id: 3,
    title: language === 'ar' ? 'المشروع الثالث' : 'Project Three',
    description: language === 'ar' 
      ? 'وصف المشروع الثالث'
      : 'Description for the third project',
    tech: ['Next.js', 'CSS'],
    videoId: 'xxxxxxxxxxx',  // 🔴 غيره بـ YouTube Video ID
    screenshot: '/screenshots/project3.png'
  },
  {
    id: 4,
    title: language === 'ar' ? 'المشروع الرابع' : 'Project Four',
    description: language === 'ar' 
      ? 'وصف المشروع الرابع'
      : 'Description for the fourth project',
    tech: ['HTML', 'CSS', 'JavaScript'],
    videoId: 'xxxxxxxxxxx',  // 🔴 غيره بـ YouTube Video ID
    screenshot: '/screenshots/project4.png'
  }
]