/* Shared data for the quiz and the careers page */
window.PF = {
  categories: {
    creative: {
      name: 'Creative',
      summary: 'You like making things that look, sound or read in a new way, and you notice details other people miss.',
      study: 'Look at art, design, media, music or literature. A portfolio of small projects matters as much as grades.'
    },
    tech: {
      name: 'Tech and science',
      summary: 'You like working out how things work and solving problems with logic, evidence and patience.',
      study: 'Focus on maths, ICT and the sciences. Build small projects or run experiments to practise.'
    },
    people: {
      name: 'Helping people',
      summary: 'You get energy from supporting, teaching or caring for others, and people tend to trust you.',
      study: 'Biology, social studies, languages and communication help. Volunteering shows you the work first-hand.'
    },
    business: {
      name: 'Business and leadership',
      summary: 'You like plans, deals and getting a group moving towards a goal. You are comfortable taking charge.',
      study: 'Economics, accounting, maths and English help. Try running a small project or selling something.'
    },
    hands: {
      name: 'Hands-on and building',
      summary: 'You like practical work and seeing a finished result you made, fixed or grew yourself.',
      study: 'Technical drawing, practical subjects, maths and science help. Apprenticeships are a strong route.'
    }
  },

  questions: [
    {
      text: 'It is a free Saturday. What sounds best?',
      options: [
        ['Designing a poster or editing a video', 'creative'],
        ['Working out how an app or gadget works', 'tech'],
        ['Helping a friend with a problem', 'people'],
        ['Planning an event or selling something', 'business'],
        ['Fixing, cooking or building something', 'hands']
      ]
    },
    {
      text: 'Which kind of school subject do you enjoy most?',
      options: [
        ['Art, music or literature', 'creative'],
        ['Maths, ICT or science', 'tech'],
        ['Social studies, languages or health', 'people'],
        ['Economics, accounting or business', 'business'],
        ['Practical subjects or technical drawing', 'hands']
      ]
    },
    {
      text: 'In a group project, you usually take the role of:',
      options: [
        ['The one with the ideas and the look', 'creative'],
        ['The one who works out how to make it work', 'tech'],
        ['The one who keeps everyone happy and included', 'people'],
        ['The one who plans, delegates and keeps time', 'business'],
        ['The one who builds the actual thing', 'hands']
      ]
    },
    {
      text: 'Which compliment would you most like to hear?',
      options: [
        ['"That is so original."', 'creative'],
        ['"You figured that out fast."', 'tech'],
        ['"You really helped me."', 'people'],
        ['"You make things happen."', 'business'],
        ['"You do great work."', 'hands']
      ]
    },
    {
      text: 'Where would you like to work one day?',
      options: [
        ['A studio, stage or newsroom', 'creative'],
        ['A lab or an office with great computers', 'tech'],
        ['A clinic, school or community centre', 'people'],
        ['My own company or a busy office', 'business'],
        ['A workshop, site, farm or kitchen', 'hands']
      ]
    },
    {
      text: 'Which problem would you most like to help solve?',
      options: [
        ['Making public spaces and media more inspiring', 'creative'],
        ['Finding cures or smarter technology', 'tech'],
        ['Making sure everyone gets good care and education', 'people'],
        ['Creating jobs and helping businesses grow', 'business'],
        ['Building better homes, roads and food supplies', 'hands']
      ]
    },
    {
      text: 'How do you learn best?',
      options: [
        ['By trying ideas and making drafts', 'creative'],
        ['By reading, testing and experimenting', 'tech'],
        ['By talking things through with others', 'people'],
        ['By setting goals and tracking progress', 'business'],
        ['By doing it myself with my hands', 'hands']
      ]
    },
    {
      text: 'What matters most to you in a future job?',
      options: [
        ['Freedom to express myself', 'creative'],
        ['Solving hard problems', 'tech'],
        ['Making a difference to people', 'people'],
        ['Earning well and growing fast', 'business'],
        ['Seeing real results from my work', 'hands']
      ]
    }
  ],

  careers: [
    { title: 'Graphic designer', cat: 'creative', blurb: 'Creates logos, posters, packaging and social media visuals for brands and events.', subjects: 'Art, ICT, English', study: 'Diploma or degree in design, plus a portfolio' },
    { title: 'Video editor or filmmaker', cat: 'creative', blurb: 'Shoots and edits films, adverts, music videos and online content.', subjects: 'Art, ICT, English', study: 'Media course or self-taught with a showreel' },
    { title: 'Fashion designer', cat: 'creative', blurb: 'Designs clothing and accessories, from sketch and pattern to finished garment.', subjects: 'Art, textiles, business', study: 'Fashion school or apprenticeship' },
    { title: 'Writer or journalist', cat: 'creative', blurb: 'Researches and tells stories through news, blogs, scripts and books.', subjects: 'English, social studies', study: 'Degree in communication, English or journalism' },
    { title: 'Software developer', cat: 'tech', blurb: 'Builds websites, mobile apps and systems that people and businesses rely on.', subjects: 'Maths, ICT, science', study: 'Computer science degree, bootcamp or self-study with projects' },
    { title: 'Data analyst', cat: 'tech', blurb: 'Turns numbers into answers that help organisations make better decisions.', subjects: 'Maths, ICT, economics', study: 'Degree in statistics, maths, IT or economics' },
    { title: 'Cybersecurity analyst', cat: 'tech', blurb: 'Protects systems and data from attacks, scams and leaks.', subjects: 'Maths, ICT', study: 'IT degree plus security certifications' },
    { title: 'Laboratory scientist', cat: 'tech', blurb: 'Runs tests and experiments in health, food, farming or environmental research.', subjects: 'Biology, chemistry, maths', study: 'Degree in a science subject' },
    { title: 'Doctor', cat: 'people', blurb: 'Diagnoses illness, treats patients and helps communities stay healthy.', subjects: 'Biology, chemistry, physics, maths', study: 'Medical school followed by supervised training' },
    { title: 'Nurse or midwife', cat: 'people', blurb: 'Cares for patients and families in hospitals, clinics and communities.', subjects: 'Biology, chemistry, English', study: 'Nursing school or degree, then licensing' },
    { title: 'Teacher', cat: 'people', blurb: 'Helps children and teenagers learn, grow in confidence and reach their goals.', subjects: 'Your chosen subject plus English', study: 'Teacher training or education degree' },
    { title: 'Counsellor or psychologist', cat: 'people', blurb: 'Listens and supports people through stress, loss, school and life choices.', subjects: 'Social studies, biology, English', study: 'Degree in psychology or counselling' },
    { title: 'Entrepreneur', cat: 'business', blurb: 'Starts a business, finds customers, hires people and takes the risks and rewards.', subjects: 'Business, economics, maths', study: 'No set path. Business courses and mentors help' },
    { title: 'Accountant', cat: 'business', blurb: 'Keeps money records accurate, handles taxes and advises on financial decisions.', subjects: 'Maths, accounting, economics', study: 'Accounting degree and professional exams' },
    { title: 'Marketing manager', cat: 'business', blurb: 'Plans how products and services reach and win over customers.', subjects: 'Business, English, ICT', study: 'Degree in marketing, business or communication' },
    { title: 'Lawyer', cat: 'business', blurb: 'Advises people and organisations on the law and represents them in disputes.', subjects: 'English, government, history', study: 'Law degree and professional bar training' },
    { title: 'Civil engineer', cat: 'hands', blurb: 'Plans and oversees roads, bridges, buildings and water systems.', subjects: 'Maths, physics, technical drawing', study: 'Engineering degree' },
    { title: 'Electrician', cat: 'hands', blurb: 'Installs and repairs wiring, lighting and power in homes, shops and factories.', subjects: 'Maths, physics, technical subjects', study: 'Technical school or apprenticeship and licence' },
    { title: 'Chef', cat: 'hands', blurb: 'Creates and cooks meals in restaurants, hotels or your own food business.', subjects: 'Home economics, business', study: 'Culinary school or kitchen apprenticeship' },
    { title: 'Agricultural technologist', cat: 'hands', blurb: 'Improves how crops and livestock are grown, stored and sold.', subjects: 'Agriculture, biology, chemistry', study: 'Agriculture diploma or degree' }
  ]
};
