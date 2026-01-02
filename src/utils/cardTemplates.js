/**
 * Predefined Adaptive Card templates
 */

export const defaultCardTemplate = {
  bannerImageUrl: 'https://content.ciscodcloud.com/us/en/newsletter/webex/_jcr_content/root/container/image.coreimg.png/1764002000551/new-demo-ann-400x100.png',
  headline: 'Welcome to Adaptive Cards',
  introduction: 'This is a sample card to help you get started. Edit the fields below to customize your card.',
  solutionDemos: [
    { name: 'Interactive Demo', link: 'https://dcloud2.cisco.com/content/demo/sample-demo' }
  ],
  essentialDemos: [
    { name: 'Getting Started Guide', link: 'https://dcloud2.cisco.com/content/demo/getting-started' }
  ]
};

export const blankTemplate = {
  bannerImageUrl: '',
  headline: '',
  introduction: '',
  solutionDemos: [{ name: '', link: '' }],
  essentialDemos: [{ name: '', link: '' }]
};

export const announcementTemplate = {
  bannerImageUrl: 'https://content.ciscodcloud.com/us/en/newsletter/webex/_jcr_content/root/container/image.coreimg.png/1764002000551/new-demo-ann-400x100.png',
  headline: 'Important Announcement',
  introduction: 'We have some exciting news to share with you.',
  solutionDemos: [
    { name: 'Learn More', link: 'https://dcloud2.cisco.com/content/demo/learn-more' }
  ],
  essentialDemos: [
    { name: 'FAQ', link: 'https://dcloud2.cisco.com/content/demo/faq' }
  ]
};

export const templates = {
  default: defaultCardTemplate,
  blank: blankTemplate,
  announcement: announcementTemplate
};

export const getTemplate = (name = 'blank') => {
  return templates[name] || blankTemplate;
};

