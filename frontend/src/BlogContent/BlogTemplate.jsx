import imageFile from "../../assets/Images/yourImage.jpg";

const blogTemplate = {
  // SEO Metadata (REQUIRED)
  metaTitle: 'Your Blog Title | Ganaa Rehabilitation',
  metaDescription: 'Your meta description here (150-160 characters)',
  metaKeywords: 'keyword1, keyword2, keyword3, keyword4',
  author: 'Author Name',
  
  // Blog Content Structure
  content: [
    {
      type: 'paragraph',
      text: 'Your opening paragraph here...'
    },
    {
      type: 'heading',
      text: 'First Main Section'
    },
    {
      type: 'paragraph',
      text: 'Content for first section...'
    },
    {
      type: 'list',
      items: [
        {
          title: 'Point 1 Title', // Optional
          text: 'Point 1 description'
        },
        {
          title: 'Point 2 Title',
          text: 'Point 2 description'
        },
        {
          text: 'Simple bullet point without title'
        }
      ]
    },
    {
      type: 'heading',
      text: 'Second Main Section'
    },
    {
      type: 'paragraph',
      text: 'More content...'
    },
    {
      type: 'quote',
      text: 'A powerful quote or highlight text'
    },
    {
      type: 'heading',
      text: 'Final Section'
    },
    {
      type: 'paragraph',
      text: 'Closing paragraph...'
    }
  ]
};

export default blogTemplate;
